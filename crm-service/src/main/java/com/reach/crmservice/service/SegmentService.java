package com.reach.crmservice.service;

import com.reach.crmservice.dto.SegmentGenerationResponse;
import com.reach.crmservice.entity.Customer;
import com.reach.crmservice.repository.CustomerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class SegmentService {

    private final CustomerRepository customerRepository;
    private final AiService aiService;

    public SegmentGenerationResponse generate(String prompt) {
        SegmentGenerationResponse segment = aiService.generateSegment(prompt);
        long audience = estimateAudience(segment);
        if (segment.getReasoning() == null || segment.getReasoning().isBlank()) {
            segment.setReasoning("Estimated " + audience + " matching customers from CRM filters.");
        } else {
            segment.setReasoning(segment.getReasoning() + " Estimated audience: " + audience + ".");
        }
        return segment;
    }

    public long estimateAudience(SegmentGenerationResponse segment) {
        LocalDate cutoff = segment.getInactiveDays() == null || segment.getInactiveDays() <= 0
                ? null
                : LocalDate.now().minusDays(segment.getInactiveDays());

        return customerRepository.findAll().stream()
                .filter(customer -> matchesSpend(customer, segment.getMinSpend()))
                .filter(customer -> matchesInactivity(customer, cutoff))
                .filter(customer -> matchesCity(customer, segment.getCity()))
                .count();
    }

    private boolean matchesSpend(Customer customer, Double minSpend) {
        return minSpend == null || minSpend <= 0 || (customer.getTotalSpent() != null && customer.getTotalSpent() >= minSpend);
    }

    private boolean matchesInactivity(Customer customer, LocalDate cutoff) {
        return cutoff == null || customer.getLastOrderDate() == null || customer.getLastOrderDate().isBefore(cutoff);
    }

    private boolean matchesCity(Customer customer, String city) {
        return city == null || city.isBlank() || (customer.getCity() != null && customer.getCity().equalsIgnoreCase(city));
    }
}
