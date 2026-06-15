package com.reach.channelservice.service;

import com.reach.channelservice.dto.ReceiptRequest;
import com.reach.channelservice.dto.SendMessageRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Random;

@Service
@RequiredArgsConstructor
public class CallbackService {

    private final RestTemplate restTemplate;
    private final Random random = new Random();

    @Value("${crm.receipts.url:http://localhost:8082/receipts}")
    private String receiptsUrl;

    @Async
    public void simulate(
            SendMessageRequest request) {

        try {

            Thread.sleep(3000);

            String[] statuses = {
                    "DELIVERED",
                    "OPENED",
                    "READ",
                    "CLICKED",
                    "CONVERTED",
                    "FAILED"
            };

            String status =
                    statuses[random.nextInt(statuses.length)];

            ReceiptRequest receipt =
                    new ReceiptRequest();

            receipt.setCommunicationId(
                    request.getCommunicationId());

            receipt.setCampaignId(
                    request.getCampaignId());

            receipt.setCustomerId(
                    request.getCustomerId());

            receipt.setStatus(status);

            restTemplate.postForObject(
                    receiptsUrl,
                    receipt,
                    String.class
            );

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
