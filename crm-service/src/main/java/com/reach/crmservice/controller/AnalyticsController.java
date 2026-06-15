package com.reach.crmservice.controller;

import com.reach.crmservice.dto.AnalyticsInsightsResponse;
import com.reach.crmservice.dto.AnalyticsResponse;
import com.reach.crmservice.dto.ApiResponse;
import com.reach.crmservice.service.AnalyticsService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/analytics")
@RequiredArgsConstructor
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @GetMapping
    public ApiResponse<AnalyticsResponse> getAnalytics() {
        return ApiResponse.ok("Analytics fetched", analyticsService.getAnalytics());
    }

    @GetMapping("/insights")
    public ApiResponse<AnalyticsInsightsResponse> getInsights() {
        return ApiResponse.ok("Insights generated", analyticsService.getInsights());
    }
}
