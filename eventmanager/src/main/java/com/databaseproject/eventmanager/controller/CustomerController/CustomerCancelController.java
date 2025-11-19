package com.databaseproject.eventmanager.controller.CustomerController;

import com.databaseproject.eventmanager.Service.CustomerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/customer/cancel")
public class CustomerCancelController {

    @Autowired
    private CustomerService customerService;

    /**
     * Cancels the event with the given ID.
     * Returns a confirmation message or error response.
     */
    @PutMapping("/{eventId}")
    public ResponseEntity<String> cancelEvent(@PathVariable Long eventId) {
        boolean isCancelled = customerService.cancelEvent(eventId);

        if (isCancelled) {
            return ResponseEntity.ok("Event with ID " + eventId + " has been cancelled successfully.");
        } else {
            return ResponseEntity.status(404).body("Event with ID " + eventId + " not found or could not be cancelled.");
        }
    }
}
