package com.reach.crmservice.controller;

import com.reach.crmservice.dto.ApiResponse;
import com.reach.crmservice.entity.Customer;
import com.reach.crmservice.service.CustomerService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/customers")
@RequiredArgsConstructor
public class CustomerController {

    private final CustomerService customerService;

    @PostMapping
    public ApiResponse<Customer> createCustomer(
            @Valid @RequestBody Customer customer) {

        return ApiResponse.ok("Customer created", customerService.create(customer));
    }

    @GetMapping
    public ApiResponse<List<Customer>> getCustomers() {

        return ApiResponse.ok("Customers fetched", customerService.list());
    }

    @PostMapping("/upload")
    public ApiResponse<List<Customer>> uploadCustomers(@RequestParam("file") MultipartFile file) throws Exception {
        return ApiResponse.ok("Customers uploaded", customerService.upload(file));
    }
}
