package com.reach.crmservice.repository;

import com.reach.crmservice.entity.CommunicationEvent;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface CommunicationEventRepository
        extends JpaRepository<CommunicationEvent, Long> {
    long countByEventType(String eventType);

    @Query("select count(distinct e.communicationId) from CommunicationEvent e where e.eventType = :eventType")
    long countDistinctCommunicationIdByEventType(String eventType);
}
