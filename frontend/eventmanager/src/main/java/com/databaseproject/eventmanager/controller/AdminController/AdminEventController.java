package com.databaseproject.eventmanager.controller.AdminController;

import com.databaseproject.eventmanager.model.Event;
import com.databaseproject.eventmanager.Service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/admin/events")
public class AdminEventController {

    @Autowired
    private AdminService adminService;

    @GetMapping
    public List<Event> getAllEvents() {
        return adminService.viewAllEvents();
    }

    @GetMapping("/status/{status}")
    public List<Event> getEventsByStatus(@PathVariable String status) {
        return adminService.viewEventsByStatus(status);
    }
}
