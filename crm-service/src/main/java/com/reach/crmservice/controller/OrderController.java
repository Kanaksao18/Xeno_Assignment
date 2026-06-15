package com.reach.crmservice.controller;

import com.reach.crmservice.dto.ApiResponse;
import com.reach.crmservice.entity.Order;
import com.reach.crmservice.repository.OrderRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderRepository orderRepository;

    @PostMapping
    public ApiResponse<Order> createOrder(
            @Valid @RequestBody Order order) {

        return ApiResponse.ok("Order created", orderRepository.save(order));
    }

    @GetMapping
    public ApiResponse<List<Order>> getOrders() {

        return ApiResponse.ok("Orders fetched", orderRepository.findAll());
    }
}
