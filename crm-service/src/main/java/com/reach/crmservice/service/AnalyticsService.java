package com.reach.crmservice.service;

import com.reach.crmservice.dto.AnalyticsInsightsResponse;
import com.reach.crmservice.dto.AnalyticsResponse;
import com.reach.crmservice.dto.ReceiptRequest;
import com.reach.crmservice.entity.Communication;
import com.reach.crmservice.entity.CommunicationEvent;
import com.reach.crmservice.exception.ResourceNotFoundException;
import com.reach.crmservice.repository.CommunicationEventRepository;
import com.reach.crmservice.repository.CommunicationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class AnalyticsService {

    private final CommunicationRepository communicationRepository;
    private final CommunicationEventRepository communicationEventRepository;
    private final AiService aiService;

    public AnalyticsResponse getAnalytics() {
        return new AnalyticsResponse(
                communicationRepository.countByStatus("SENT"),
                communicationEventRepository.countDistinctCommunicationIdByEventType("DELIVERED"),
                communicationEventRepository.countDistinctCommunicationIdByEventType("OPENED"),
                communicationEventRepository.countDistinctCommunicationIdByEventType("READ"),
                communicationEventRepository.countDistinctCommunicationIdByEventType("CLICKED"),
                communicationEventRepository.countDistinctCommunicationIdByEventType("CONVERTED"),
                communicationEventRepository.countDistinctCommunicationIdByEventType("FAILED")
        );
    }

    public AnalyticsInsightsResponse getInsights() {
        return aiService.generateInsights(getAnalytics());
    }

    public CommunicationEvent recordReceipt(ReceiptRequest request) {
        Communication communication = communicationRepository.findById(request.getCommunicationId())
                .orElseThrow(() -> new ResourceNotFoundException("Communication not found: " + request.getCommunicationId()));

        communication.setStatus(request.getStatus());
        communicationRepository.save(communication);

        CommunicationEvent event = new CommunicationEvent();
        event.setCommunicationId(request.getCommunicationId());
        event.setEventType(request.getStatus());
        event.setEventTime(LocalDateTime.now());
        return communicationEventRepository.save(event);
    }
}
