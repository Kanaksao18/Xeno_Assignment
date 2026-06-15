package com.reach.crmservice.service;

import com.reach.crmservice.dto.CampaignGenerationResponse;
import com.reach.crmservice.dto.CreateCampaignRequest;
import com.reach.crmservice.dto.SendCampaignRequest;
import com.reach.crmservice.dto.SendMessageRequest;
import com.reach.crmservice.entity.Campaign;
import com.reach.crmservice.entity.Communication;
import com.reach.crmservice.entity.Customer;
import com.reach.crmservice.exception.ResourceNotFoundException;
import com.reach.crmservice.repository.CampaignRepository;
import com.reach.crmservice.repository.CommunicationRepository;
import com.reach.crmservice.repository.CustomerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CampaignService {

    private final RestTemplate restTemplate;
    private final CampaignRepository campaignRepository;
    private final CustomerRepository customerRepository;
    private final CommunicationRepository communicationRepository;
    private final AiService aiService;

    @Value("${channel.service.url:http://localhost:8081}")
    private String channelServiceUrl;

    public Campaign create(CreateCampaignRequest request) {
        Campaign campaign = new Campaign();
        campaign.setName(request.getName());
        campaign.setChannel(request.getChannel());
        campaign.setMessage(request.getMessage());
        campaign.setStatus("DRAFT");
        campaign.setCreatedAt(LocalDateTime.now());
        return campaignRepository.save(campaign);
    }

    public List<Campaign> list() {
        return campaignRepository.findAll();
    }

    public List<Campaign> recent() {
        return campaignRepository.findTop5ByOrderByCreatedAtDesc();
    }

    public CampaignGenerationResponse generate(String goal) {
        return aiService.generateCampaign(goal, customerRepository.count());
    }

    public int send(Long campaignId, SendCampaignRequest audience) {
        Campaign campaign = campaignRepository.findById(campaignId)
                .orElseThrow(() -> new ResourceNotFoundException("Campaign not found: " + campaignId));

        List<Customer> customers = customerRepository.findAll().stream()
                .filter(customer -> matchesAudience(customer, audience))
                .toList();
        for (Customer customer : customers) {
            Communication communication = new Communication();
            communication.setCampaignId(campaignId);
            communication.setCustomerId(customer.getId());
            communication.setStatus("SENT");
            communication.setChannel(campaign.getChannel());
            communication.setCreatedAt(LocalDateTime.now());
            Communication saved = communicationRepository.save(communication);

            SendMessageRequest request = new SendMessageRequest();
            request.setCommunicationId(saved.getId());
            request.setCampaignId(campaignId);
            request.setCustomerId(customer.getId());
            request.setChannel(campaign.getChannel());
            request.setMessage(personalize(campaign.getMessage(), customer));

            restTemplate.postForObject(channelServiceUrl + "/channel/send", request, String.class);
        }

        campaign.setStatus("SENT");
        campaignRepository.save(campaign);
        return customers.size();
    }

    private boolean matchesAudience(Customer customer, SendCampaignRequest audience) {
        if (audience == null) {
            return true;
        }
        boolean spendMatches = audience.getMinSpend() == null
                || audience.getMinSpend() <= 0
                || (customer.getTotalSpent() != null && customer.getTotalSpent() >= audience.getMinSpend());
        boolean cityMatches = audience.getCity() == null
                || audience.getCity().isBlank()
                || (customer.getCity() != null && customer.getCity().equalsIgnoreCase(audience.getCity()));
        boolean inactiveMatches = audience.getInactiveDays() == null
                || audience.getInactiveDays() <= 0
                || customer.getLastOrderDate() == null
                || customer.getLastOrderDate().isBefore(LocalDate.now().minusDays(audience.getInactiveDays()));
        return spendMatches && cityMatches && inactiveMatches;
    }

    private String personalize(String message, Customer customer) {
        String safeMessage = message == null ? "" : message;
        return safeMessage
                .replace("{{name}}", customer.getName() == null ? "there" : customer.getName())
                .replace("{{city}}", customer.getCity() == null ? "your city" : customer.getCity());
    }
}
