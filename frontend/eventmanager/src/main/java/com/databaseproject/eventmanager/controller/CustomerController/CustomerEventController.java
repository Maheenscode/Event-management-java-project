package com.databaseproject.eventmanager.controller.CustomerController;

import com.databaseproject.eventmanager.model.Event;
import com.databaseproject.eventmanager.Service.CustomerServiceImpl;
import com.databaseproject.eventmanager.repository.EventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/customers")
public class CustomerEventController {

    @Autowired
    private CustomerServiceImpl customerService;

    @Autowired
    private EventRepository eventRepository;

    @GetMapping("/events")
    public ResponseEntity<?> getMyEvents(@RequestParam Long customerId) {
        List<String> validStatuses = List.of("PENDING");

        // Fetch events with 'PENDING' status for the given customerId
        List<Event> events = eventRepository.findByCustomerIdAndStatusIn(customerId, validStatuses);

        // Log the customerId and events list for debugging
        System.out.println("Customer ID: " + customerId + "  Events: " + events);

        // Return a response based on the fetched events
        if (events.isEmpty()) {
            return ResponseEntity.ok("No pending events at the moment");
        }
        return ResponseEntity.ok(events);
    }



    @PostMapping("/{customerId}/book-event")  // ✅ Use this format
    public ResponseEntity<?> bookEvent(@PathVariable Long customerId,
                                       @RequestParam boolean wantsInvitationCard,
                                       @RequestBody Event event) {

        Event booked = customerService.bookEvent(event, customerId, wantsInvitationCard);
        return ResponseEntity.ok(booked.getId());
    }

}
