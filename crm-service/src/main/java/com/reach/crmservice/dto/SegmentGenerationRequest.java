package com.reach.crmservice.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class SegmentGenerationRequest {
    @NotBlank
    private String prompt;
}
