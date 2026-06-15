package com.reach.crmservice.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ReceiptRequest{
    private Long communicationId;
    private Long campaignId;
    private Long customerId;
    private String status;
}
