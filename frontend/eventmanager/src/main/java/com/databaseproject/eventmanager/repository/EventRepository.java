package com.databaseproject.eventmanager.repository;
import java.time.LocalDate;
import java.time.LocalDateTime;
import com.databaseproject.eventmanager.model.Event;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
public interface EventRepository extends JpaRepository<Event, Long> {
    List<Event> findByCustomerIdAndStatusNot(Long customerId, String status);

    List<Event> findByCustomerId(Long customerId);//book event kai leeyai hai

    @Query("SELECT COUNT(e) FROM Event e WHERE e.organizer.id = :organizerId")
    int countEventsByOrganizerId(Long organizerId);

    List<Event> findByCustomerIdAndStatus(Long customerId, String status);

    List<Event> findByCustomerIdAndStatusIn(Long customerId, List<String> statuses);


    List<Event> findByOrganizerIdAndEndDateAfter(Long organizerId, LocalDate currentDate);
}
