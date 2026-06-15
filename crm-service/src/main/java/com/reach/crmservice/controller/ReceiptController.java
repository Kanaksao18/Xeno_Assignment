package com.reach.crmservice.controller;


import com.reach.crmservice.dto.ReceiptRequest;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
//
//@RestController
//@RequestMapping("/receipts")
//public class ReceiptController {
//
//    private final AnalyticsService analyticsService;
//
//    public ReceiptController(AnalyticsService analyticsService) {
//        this.analyticsService = analyticsService;
//    }
//
//    @PostMapping
//    public ApiResponse<CommunicationEvent> receiveReceipt(
//            @Valid @RequestBody ReceiptRequest request) {
//        return ApiResponse.ok("Receipt received", analyticsService.recordReceipt(request));
//    }
//}

@RestController
@RequestMapping("/receipts")
public class ReceiptController {

    @PostMapping
    public String receiveReceipt(
            @RequestBody ReceiptRequest request) {

        System.out.println(
                "Campaign ID: "
                        + request.getCampaignId());

        System.out.println(
                "Customer ID: "
                        + request.getCustomerId());

        System.out.println(
                "Status: "
                        + request.getStatus());

        return "Receipt Received";
    }
}