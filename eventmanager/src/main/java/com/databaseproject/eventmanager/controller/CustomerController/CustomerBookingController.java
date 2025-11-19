package com.databaseproject.eventmanager.controller.CustomerController;

import com.databaseproject.eventmanager.Service.CustomerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;
import org.springframework.web.bind.annotation.CrossOrigin;

@CrossOrigin(origins = "http://localhost:3000")  // Allow requests from React (localhost:3000)
@RestController
@RequestMapping("/customer/booking")
public class CustomerBookingController {
    @Autowired
    private CustomerService customerService;

    @GetMapping("/report/{bookingId}")
    public ResponseEntity<Map<String, Object>> getBookingReport(@PathVariable Long bookingId) {
        Map<String, Object> report = customerService.getBookingReportById(bookingId);

        return ResponseEntity.ok(report);
    }
}
