package com.reach.crmservice.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class CampaignGenerationResponse {
    private String segmentName;
    private String audienceSize;
    private String channel;
    private String message;
    private String reasoning;
}
