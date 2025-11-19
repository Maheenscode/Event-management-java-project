package com.databaseproject.eventmanager.controller.AdminController;

import com.databaseproject.eventmanager.model.Booking;
import com.databaseproject.eventmanager.Service.AdminService;
import com.databaseproject.eventmanager.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/admin/bookings")
public class AdminBookingController {

    @Autowired
    private AdminService adminService;

    @Autowired
    private BookingRepository bookingRepository;
    @GetMapping("")
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

}
