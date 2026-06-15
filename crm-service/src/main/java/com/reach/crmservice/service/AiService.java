package com.reach.crmservice.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.reach.crmservice.dto.AnalyticsInsightsResponse;
import com.reach.crmservice.dto.AnalyticsResponse;
import com.reach.crmservice.dto.CampaignGenerationResponse;
import com.reach.crmservice.dto.SegmentGenerationResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
@RequiredArgsConstructor
public class AiService {

    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;

    @Value("${openai.api.key:}")
    private String openAiApiKey;

    @Value("${openai.model:gpt-4o-mini}")
    private String model;

    public CampaignGenerationResponse generateCampaign(String goal, long audienceSize) {
        String prompt = """
                Return only JSON for a CRM campaign with keys:
                segmentName, audienceSize, channel, message, reasoning.
                Marketing goal: %s
                Estimated audience size: %d
                """.formatted(goal, audienceSize);

        CampaignGenerationResponse fallback = CampaignGenerationResponse.builder()
                .segmentName(buildSegmentName(goal))
                .audienceSize(String.valueOf(audienceSize))
                .channel(goal.toLowerCase().contains("inactive") ? "WhatsApp" : "Email")
                .message("We miss you. Here is a personalized offer waiting for your next order.")
                .reasoning("Built from customer recency and spend signals. Configure OPENAI_API_KEY for live AI copy.")
                .build();

        return complete(prompt, CampaignGenerationResponse.class, fallback);
    }

    public SegmentGenerationResponse generateSegment(String prompt) {
        SegmentGenerationResponse fallback = SegmentGenerationResponse.builder()
                .segmentName(buildSegmentName(prompt))
                .minSpend(extractDouble(prompt, "(?:spent|spend|more than|above)\\s*(?:rs\\.?|inr|₹)?\\s*(\\d+(?:\\.\\d+)?)", 0D))
                .inactiveDays(extractInt(prompt, "(?:inactive|ordered|order|days)\\D*(\\d+)", 0))
                .city(extractCity(prompt))
                .reasoning("Parsed spend, inactivity, and city filters from the natural language segment.")
                .build();

        String aiPrompt = """
                Return only JSON with keys:
                segmentName, minSpend, inactiveDays, city, reasoning.
                Natural language segment: %s
                """.formatted(prompt);

        return complete(aiPrompt, SegmentGenerationResponse.class, fallback);
    }

    public AnalyticsInsightsResponse generateInsights(AnalyticsResponse metrics) {
        String bestChannel = metrics.getClicked() >= metrics.getOpened() / 2 ? "WhatsApp" : "Email";
        String suggested = metrics.getFailed() > metrics.getDelivered()
                ? "Retry failed users with SMS fallback"
                : metrics.getConverted() > 0
                ? "Scale the winning audience with a lookalike repeat-purchase offer"
                : "Create a win-back campaign for inactive high-value customers";

        return new AnalyticsInsightsResponse(
                List.of(
                        "Improve the message CTA for users who opened but did not click.",
                        "Retarget delivered users within 48 hours while campaign recall is high.",
                        "Use smaller AI-generated variants to compare copy by channel."
                ),
                bestChannel,
                suggested
        );
    }

    private <T> T complete(String prompt, Class<T> type, T fallback) {
        if (openAiApiKey == null || openAiApiKey.isBlank()) {
            return fallback;
        }

        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.setBearerAuth(openAiApiKey);

            Map<String, Object> body = Map.of(
                    "model", model,
                    "response_format", Map.of("type", "json_object"),
                    "messages", List.of(
                            Map.of("role", "system", "content", "You are ReachAI, an expert lifecycle marketing strategist."),
                            Map.of("role", "user", "content", prompt)
                    )
            );

            String response = restTemplate.postForObject(
                    "https://api.openai.com/v1/chat/completions",
                    new HttpEntity<>(body, headers),
                    String.class
            );
            JsonNode root = objectMapper.readTree(response);
            String content = root.path("choices").get(0).path("message").path("content").asText();
            return objectMapper.readValue(content, type);
        } catch (Exception ignored) {
            return fallback;
        }
    }

    private String buildSegmentName(String text) {
        String normalized = text == null || text.isBlank() ? "AI Generated Segment" : text.trim();
        return normalized.length() > 48 ? normalized.substring(0, 48).trim() : normalized;
    }

    private Double extractDouble(String text, String regex, Double fallback) {
        Matcher matcher = Pattern.compile(regex, Pattern.CASE_INSENSITIVE).matcher(text);
        return matcher.find() ? Double.parseDouble(matcher.group(1)) : fallback;
    }

    private Integer extractInt(String text, String regex, Integer fallback) {
        Matcher matcher = Pattern.compile(regex, Pattern.CASE_INSENSITIVE).matcher(text);
        return matcher.find() ? Integer.parseInt(matcher.group(1)) : fallback;
    }

    private String extractCity(String text) {
        Matcher matcher = Pattern.compile("(?:city|in|from)\\s+([A-Za-z ]{2,30})", Pattern.CASE_INSENSITIVE).matcher(text);
        return matcher.find() ? matcher.group(1).trim() : "";
    }
}
