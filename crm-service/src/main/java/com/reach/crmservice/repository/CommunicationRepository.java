package com.reach.crmservice.repository;

import com.reach.crmservice.entity.Communication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CommunicationRepository
        extends JpaRepository<Communication, Long> {
    long countByStatus(String status);
    List<Communication> findByCampaignId(Long campaignId);
}
