package com.reach.crmservice.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AnalyticsResponse {
    private long sent;

    private long delivered;

    private long opened;

    private long read;

    private long clicked;

    private long converted;

    private long failed;
}
