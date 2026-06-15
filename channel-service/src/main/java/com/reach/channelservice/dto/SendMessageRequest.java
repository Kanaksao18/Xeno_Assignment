package com.reach.channelservice.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;


@Data
@AllArgsConstructor
@NoArgsConstructor
public class SendMessageRequest {

    @NotNull
    private Long communicationId;
    @NotNull
    private Long campaignId;
    @NotNull
    private Long customerId;
    @NotBlank
    private String channel;
    @NotBlank
    private String message;

}
