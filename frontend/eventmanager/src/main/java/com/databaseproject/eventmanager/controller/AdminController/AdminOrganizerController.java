package com.databaseproject.eventmanager.controller.AdminController;
import com.databaseproject.eventmanager.model.Organizer;
import com.databaseproject.eventmanager.model.Event;
import com.databaseproject.eventmanager.Service.AdminService;
import com.databaseproject.eventmanager.repository.OrganizerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Collections;
import java.util.List;

@RestController
@RequestMapping("/admin/organizers")
public class AdminOrganizerController {

    @Autowired
    private AdminService adminService;

    @Autowired
    private OrganizerRepository organizerRepository;
    @PostMapping("/add")
    public ResponseEntity<Object> addOrganiser(@RequestBody Organizer organizer) {
        try {
            if (organizerRepository.existsByName(organizer.getName())) {
                // Return error as JSON
                return ResponseEntity.badRequest().body(Collections.singletonMap("message", "Organizer already exists"));
            }

            organizerRepository.save(organizer);
            return ResponseEntity.ok(Collections.singletonMap("message", "Organizer added successfully"));
        } catch (Exception e) {
            // Log the exception (optional)
            e.printStackTrace();
            return ResponseEntity.status(500).body(Collections.singletonMap("message", "An error occurred"));
        }
    }



    @GetMapping
    public List<Organizer> listOrganizers() {
        return adminService.listOrganizers();
    }

    @GetMapping("/{organizerId}/events")
    public List<Event> getEventsByOrganizer(@PathVariable Long organizerId) {
        return adminService.getOrganizerEvents(organizerId);
    }
}
