package com.databaseproject.eventmanager.repository;

import com.databaseproject.eventmanager.model.Feedback;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface FeedbackRepository extends JpaRepository<Feedback, Long> {

    @Query("SELECT f FROM Feedback f WHERE f.id = ?1")
    Feedback findFeedbackById(Long id);
}
