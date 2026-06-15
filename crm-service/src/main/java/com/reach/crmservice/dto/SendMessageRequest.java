package com.reach.crmservice.dto;

import lombok.Data;

@Data
public class SendMessageRequest {
    private Long communicationId;
    private Long campaignId;
    private Long customerId;
    private String channel;
    private String message;
}
