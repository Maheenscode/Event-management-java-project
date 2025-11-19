package com.databaseproject.eventmanager.repository;

import com.databaseproject.eventmanager.model.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface CustomerRepository extends JpaRepository<Customer, Long> {

    // 🔍 Custom JPQL query to check email and password
    @Query("SELECT c FROM Customer c LEFT JOIN FETCH c.bookings WHERE c.email = :email AND c.password = :password")
    Customer login(@Param("email") String email, @Param("password") String password);

    @Query("SELECT c FROM Customer c WHERE c.email = :email")
    Customer findByEmail(@Param("email") String email);

    @Query("SELECT c FROM Customer c LEFT JOIN FETCH c.bookings WHERE c.email = :email AND c.password = :password")
    Customer loginWithBookings(@Param("email") String email, @Param("password") String password);


}
