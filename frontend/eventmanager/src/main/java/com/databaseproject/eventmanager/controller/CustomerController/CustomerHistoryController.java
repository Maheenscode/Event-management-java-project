package com.databaseproject.eventmanager.controller.CustomerController;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.databaseproject.eventmanager.model.Event;
import com.databaseproject.eventmanager.Service.CustomerServiceImpl;

import java.util.List;

@RestController
@RequestMapping("/customer/history")
public class CustomerHistoryController {

    // Use CustomerServiceImpl since you don't have EventService
    @Autowired
    private CustomerServiceImpl customerService;

    // Get past events booked by a specific customer
    @GetMapping("/past")
    public List<Event> getEventHistory(@RequestParam Long customerId, @RequestParam String status) {
        return customerService.getHistory(customerId, status);
    }


//    // Get current or upcoming events booked by a customer
//    @GetMapping("/current")
//    public List<Event> getCurrentEvents(@RequestParam Long customerId) {
//        // You'll need to implement logic in getHistory for filtering events based on dates (e.g., past vs current).
//        return customerService.getHistory(customerId);  // Use getHistory for simplicity unless a filter is needed.
//    }
}
