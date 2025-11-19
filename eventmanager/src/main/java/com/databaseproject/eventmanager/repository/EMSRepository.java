package com.databaseproject.eventmanager.repository;

import com.databaseproject.eventmanager.model.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface EMSRepository extends JpaRepository<EMS, Long> {
    @Query("SELECT e FROM EMS e WHERE e.id = ?1")
    EMS findEMSById(Long id);
}
