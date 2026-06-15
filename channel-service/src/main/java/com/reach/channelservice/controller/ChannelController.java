package com.reach.channelservice.controller;

import com.reach.channelservice.dto.SendMessageRequest;
import com.reach.channelservice.service.CallbackService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/channel")
@RequiredArgsConstructor
public class ChannelController {

    private final CallbackService callbackService;

    @PostMapping("/send")
    public String send(
            @Valid @RequestBody SendMessageRequest request) {

        callbackService.simulate(request);

        return "Message Queued";
    }
}
