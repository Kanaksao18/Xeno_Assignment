package com.reach.crmservice.dto;

import java.util.List;

public record AnalyticsInsightsResponse(
        List<String> recommendations,
        String bestPerformingChannel,
        String suggestedNextCampaign
) {
}
