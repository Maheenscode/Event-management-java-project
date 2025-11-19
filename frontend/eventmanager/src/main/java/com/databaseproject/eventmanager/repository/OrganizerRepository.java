package com.databaseproject.eventmanager.repository;

import com.databaseproject.eventmanager.model.*;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrganizerRepository extends JpaRepository<Organizer, Long> {
    Organizer findByName(String name);

    boolean existsByName(String name);
}
