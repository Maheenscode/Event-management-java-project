
package com.databaseproject.eventmanager.repository;

import com.databaseproject.eventmanager.model.Venue;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface VenueRepository extends JpaRepository<Venue, Long> {

    @Query("SELECT v FROM Venue v WHERE v.id = ?1")
    Venue findVenueById(Long id);


    @Query("SELECT v.price FROM Event e JOIN e.venue v WHERE e.id = :eventId")
    double findVenuePriceByEventId(@Param("eventId") Long eventId);
}
