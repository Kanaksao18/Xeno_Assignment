package com.reach.channelservice.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class ReceiptRequest{
    private Long communicationId;
    private Long campaignId;
    private Long customerId;
    private String status;
}
