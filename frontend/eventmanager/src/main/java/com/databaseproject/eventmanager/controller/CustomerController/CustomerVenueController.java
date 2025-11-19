package com.databaseproject.eventmanager.controller.CustomerController;

import com.databaseproject.eventmanager.model.Venue;
import com.databaseproject.eventmanager.repository.VenueRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/venues")
@CrossOrigin(origins = "http://localhost:3000") // allow frontend access
public class CustomerVenueController {


    @Autowired
    private VenueRepository venueRepository;

    @GetMapping
    public List<Venue> getAllVenues() {
        return venueRepository.findAll();
    }
}
