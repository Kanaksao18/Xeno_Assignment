package com.reach.crmservice.entity;


import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "communication_events")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class CommunicationEvent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long communicationId;

    private String eventType;

    private LocalDateTime eventTime;
}