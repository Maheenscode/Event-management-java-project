package com.databaseproject.eventmanager.controller.CustomerController;

import com.databaseproject.eventmanager.model.Feedback;
import com.databaseproject.eventmanager.Service.CustomerServiceImpl; // Assuming feedback logic is in CustomerService
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/customer/feedback")
public class CustomerFeedbackController {

    @Autowired
    private CustomerServiceImpl customerService;

    // 🔹 Submit feedback for a specific event
    @PostMapping("/submit")
    public Feedback giveFeedback(@RequestBody Feedback feedback, @RequestParam Long eventId) {
        // Pass eventId and feedback to service layer
        return customerService.giveFeedback(eventId, feedback);
    }
}
