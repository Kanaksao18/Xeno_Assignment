package com.reach.crmservice.repository;

import com.reach.crmservice.entity.Campaign;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CampaignRepository
        extends JpaRepository<Campaign, Long> {
    List<Campaign> findTop5ByOrderByCreatedAtDesc();
}
