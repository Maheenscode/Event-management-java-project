package com.databaseproject.eventmanager.Service;

import com.databaseproject.eventmanager.model.*;
import com.databaseproject.eventmanager.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.time.LocalDateTime;

@Service
public class AdminServiceImpl implements AdminService {

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private FeedbackRepository feedbackRepository;

    @Autowired
    private VenueRepository venueRepository;

    @Autowired
    private OrganizerRepository organizerRepository;

    @Autowired
    private EMSRepository emsRepository;

    @Override
    public Admin login(String username, String rawPassword) {
        Admin admin = adminRepository.findByUsername(username);
        if (admin == null) {
            throw new RuntimeException("Invalid username");
        }

        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
        if (!encoder.matches(rawPassword, admin.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        return admin;
    }


    ///-------------

    @Override
    public Admin register(Admin admin) {
        if (adminRepository.findByUsername(admin.getUsername()) != null) {
            throw new RuntimeException("Username already exists!");
        }

        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder(); // Direct instantiation
        admin.setPassword(encoder.encode(admin.getPassword()));

        return adminRepository.save(admin);
    }
    /////-----------
    @Override
    public List<Event> viewEventsByStatus(String status) {
        List<Event> allEvents = eventRepository.findAll();
        List<Event> filteredEvents = new ArrayList<>();
        for (Event event : allEvents) {
            if (event.getStatus() != null && event.getStatus().equalsIgnoreCase(status)) {
                filteredEvents.add(event);
            }
        }
        return filteredEvents;
    }//done


    @Override
    public List<Event> viewAllEvents() {
        return eventRepository.findAll();
    }//done

    @Override
    public List<Booking> viewAllBookings() {
        List<Booking> allBookings = bookingRepository.findAll();
        List<Booking> pendingBookings = new ArrayList<>();
        for (Booking booking : allBookings) {
            if (booking.getEvent() != null && "PENDING".equalsIgnoreCase(booking.getEvent().getStatus())) {
                pendingBookings.add(booking);
            }
        }
        return pendingBookings;
    }//done

    @Override
    public List<Feedback> viewAllFeedbacks() {
        return feedbackRepository.findAll();
    }//done

    @Override
    public Feedback replyToFeedback(Long feedbackId, String reply) {
        Feedback feedback = feedbackRepository.findFeedbackById(feedbackId);
        if (feedback == null) {
            throw new RuntimeException("Feedback not found");
        }

        feedback.setReply(reply);
        feedback.setReplied(true);  // 🔒 Mark as replied
        return feedbackRepository.save(feedback);
    }

    @Override
    public Venue addVenue(Venue venue) {
        return venueRepository.save(venue);
    }//done

    @Override
    public Venue updateVenue(Long id, Venue updatedVenue) {
        Venue venue = venueRepository.findVenueById(id);
        if (venue == null) {
            throw new RuntimeException("Venue not found");
        }

        // Only update if new values are provided
        if (updatedVenue.getName() != null && !updatedVenue.getName().isEmpty()) {
            venue.setName(updatedVenue.getName());
        }
        if (updatedVenue.getAddress() != null && !updatedVenue.getAddress().isEmpty()) {
            venue.setAddress(updatedVenue.getAddress());
        }
        if (updatedVenue.getPrice() != 0) {
            venue.setPrice(updatedVenue.getPrice());
        }

        return venueRepository.save(venue);
    }


    @Override
    public List<Venue> listVenues() {
        return venueRepository.findAll();
    }//done

    @Override
    public Organizer addOrganizer(Organizer organizer) {
        Organizer existing =           organizerRepository.findByName(organizer.getName());
        if (existing != null) {
            throw new RuntimeException("Organizer already exists with this name!");
        }
        return organizerRepository.save(organizer);
    }

    @Override
    public List<Organizer> listOrganizers() {
        return organizerRepository.findAll();
    }//done

    @Override
    public List<Event> getOrganizerEvents(Long organizerId) {
        LocalDate today = LocalDate.now();
        return eventRepository.findByOrganizerIdAndEndDateAfter(organizerId, today);
    }//done
    @Override
    public EMS updateSystemConfig(EMS newEMS) {
        EMS ems = emsRepository.findById(1L).orElse(null);
        if (ems == null) {
            throw new RuntimeException("EMS Configuration not found!");
        }

        // Log the incoming EMS data
        System.out.println("Updating EMS Configuration: " + newEMS);

        if (newEMS.getTaxRate() != 0) {
            ems.setTaxRate(newEMS.getTaxRate());
        }
        if (newEMS.getInvitationCardPrice() != 0) {
            ems.setInvitationCardPrice(newEMS.getInvitationCardPrice());
        }

        return emsRepository.save(ems);
    }




    @Override
    public EMS getEMS() {
        EMS ems = emsRepository.findById(1L).orElse(null);
        if (ems == null) {
            throw new RuntimeException("EMS Configuration not found!");
        }
        return ems;
    }


}
