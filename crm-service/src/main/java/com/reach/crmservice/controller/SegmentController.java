package com.reach.crmservice.controller;

import com.reach.crmservice.dto.ApiResponse;
import com.reach.crmservice.dto.SegmentGenerationRequest;
import com.reach.crmservice.dto.SegmentGenerationResponse;
import com.reach.crmservice.service.SegmentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/segments")
@RequiredArgsConstructor
public class SegmentController {

    private final SegmentService segmentService;

    @PostMapping("/generate")
    public ApiResponse<SegmentGenerationResponse> generate(@Valid @RequestBody SegmentGenerationRequest request) {
        return ApiResponse.ok("Segment generated", segmentService.generate(request.getPrompt()));
    }
}
