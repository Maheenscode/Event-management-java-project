package com.databaseproject.eventmanager.controller.AdminController;

import com.databaseproject.eventmanager.model.Venue;
import com.databaseproject.eventmanager.Service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/admin/venues")
public class AdminVenueController {

    @Autowired
    private AdminService adminService;

    @PostMapping("/add")
    public Venue addVenue(@RequestBody Venue venue) {
        return adminService.addVenue(venue);
    }

    @PutMapping("/update/{id}")
    public Venue updateVenue(@PathVariable Long id, @RequestBody Venue venue) {
        return adminService.updateVenue(id, venue);
    }

    @GetMapping
    public List<Venue> listVenues() {
        return adminService.listVenues();
    }
}