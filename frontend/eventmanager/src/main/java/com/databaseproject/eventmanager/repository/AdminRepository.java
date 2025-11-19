package com.databaseproject.eventmanager.repository;
import org.springframework.data.jpa.repository.Query;

import com.databaseproject.eventmanager.model.*;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AdminRepository extends JpaRepository<Admin, Long> {
    @Query("SELECT a FROM Admin a WHERE a.username = ?1 AND a.password = ?2")
    Admin findByUsernameAndPassword(String username, String password);

    Admin findByUsername(String username);
}
