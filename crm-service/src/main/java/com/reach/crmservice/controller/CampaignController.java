package com.reach.crmservice.controller;

import com.reach.crmservice.dto.ApiResponse;
import com.reach.crmservice.dto.CampaignGenerationRequest;
import com.reach.crmservice.dto.CampaignGenerationResponse;
import com.reach.crmservice.dto.CreateCampaignRequest;
import com.reach.crmservice.dto.SendCampaignRequest;
import com.reach.crmservice.entity.Campaign;
import com.reach.crmservice.service.CampaignService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/campaigns")
@RequiredArgsConstructor
public class CampaignController {

    private final CampaignService campaignService;

    @GetMapping
    public ApiResponse<List<Campaign>> getCampaigns() {
        return ApiResponse.ok("Campaigns fetched", campaignService.list());
    }

    @GetMapping("/recent")
    public ApiResponse<List<Campaign>> getRecentCampaigns() {
        return ApiResponse.ok("Recent campaigns fetched", campaignService.recent());
    }

    @PostMapping("/create")
    public ApiResponse<Campaign> createCampaign(
            @Valid @RequestBody CreateCampaignRequest request) {

        return ApiResponse.ok("Campaign created", campaignService.create(request));
    }

    @PostMapping("/generate")
    public ApiResponse<CampaignGenerationResponse> generateCampaign(
            @Valid @RequestBody CampaignGenerationRequest request) {
        return ApiResponse.ok("Campaign generated", campaignService.generate(request.getGoal()));
    }

    @PostMapping("/{campaignId}/send")
    public ApiResponse<Integer> sendCampaign(
            @PathVariable Long campaignId,
            @RequestBody(required = false) SendCampaignRequest request) {
        return ApiResponse.ok("Campaign sent", campaignService.send(campaignId, request));
    }
}
