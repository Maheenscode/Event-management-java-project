package com.databaseproject.eventmanager.repository;

import com.databaseproject.eventmanager.model.*;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PaymentRepository extends JpaRepository<Payment, Long> {

}
