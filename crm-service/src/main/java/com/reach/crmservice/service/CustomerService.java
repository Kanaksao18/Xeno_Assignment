package com.reach.crmservice.service;

import com.opencsv.CSVReader;
import com.reach.crmservice.entity.Customer;
import com.reach.crmservice.repository.CustomerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.InputStreamReader;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CustomerService {

    private final CustomerRepository customerRepository;

    public Customer create(Customer customer) {
        return customerRepository.save(customer);
    }

    public List<Customer> list() {
        return customerRepository.findAll();
    }

    public List<Customer> upload(MultipartFile file) throws Exception {
        List<Customer> customers = new ArrayList<>();
        try (CSVReader reader = new CSVReader(new InputStreamReader(file.getInputStream()))) {
            List<String[]> rows = reader.readAll();
            for (int i = 1; i < rows.size(); i++) {
                String[] row = rows.get(i);
                if (row.length < 6) {
                    continue;
                }
                Customer customer = new Customer();
                customer.setName(row[0]);
                customer.setEmail(row[1]);
                customer.setPhone(row[2]);
                customer.setCity(row[3]);
                customer.setTotalSpent(Double.parseDouble(row[4]));
                customer.setLastOrderDate(LocalDate.parse(row[5]));
                customers.add(customer);
            }
        }
        return customerRepository.saveAll(customers);
    }
}
