package com.reach.crmservice.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CampaignGenerationRequest {
    @NotBlank
    private String goal;
}
