package com.databaseproject.eventmanager.controller.AdminController;

import com.databaseproject.eventmanager.model.Feedback;
import com.databaseproject.eventmanager.Service.AdminService;
import com.databaseproject.eventmanager.repository.FeedbackRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/admin/feedbacks")
public class AdminFeedbackController {

    @Autowired
    private AdminService adminService;

    @Autowired
    private FeedbackRepository feedbackRepository;

    @GetMapping
    public List<Feedback> getAllFeedbacks() {
        return adminService.viewAllFeedbacks();
    }

    @PutMapping("/replyToFeedback/{feedbackId}")
    public ResponseEntity<Feedback> replyToFeedback(@PathVariable Long feedbackId, @RequestParam String reply) {
        Feedback feedback = feedbackRepository.findFeedbackById(feedbackId);
        if (feedback == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build(); // Return 404 if not found
        }
        feedback.setReply(reply);
        feedbackRepository.save(feedback);
        return ResponseEntity.ok(feedback); // Return 200 OK with updated feedback
    }

}
