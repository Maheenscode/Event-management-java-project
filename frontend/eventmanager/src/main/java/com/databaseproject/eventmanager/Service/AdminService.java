package com.databaseproject.eventmanager.Service;

import com.databaseproject.eventmanager.model.*;
import java.util.List;

public interface AdminService {
    Admin login(String username, String password);

    Admin register(Admin admin);
    List<Event> viewEventsByStatus(String status);
    List<Event> viewAllEvents();
    List<Booking> viewAllBookings();
    List<Feedback> viewAllFeedbacks();
    Feedback replyToFeedback(Long feedbackId, String reply);
    Venue addVenue(Venue venue);
    Venue updateVenue(Long id, Venue venue);
    List<Venue> listVenues();
    Organizer addOrganizer(Organizer organizer);
    List<Organizer> listOrganizers();
    List<Event> getOrganizerEvents(Long organizerId);
    EMS updateSystemConfig(EMS ems);
    EMS getEMS();
}
