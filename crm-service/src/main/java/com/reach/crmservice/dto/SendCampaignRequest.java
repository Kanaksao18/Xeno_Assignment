package com.reach.crmservice.dto;

import lombok.Data;

@Data
public class SendCampaignRequest {
    private Double minSpend;
    private Integer inactiveDays;
    private String city;
}
