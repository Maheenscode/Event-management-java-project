package com.databaseproject.eventmanager.Service;

import com.databaseproject.eventmanager.model.*;

import java.util.List;
import java.util.Map;

public interface CustomerService {

    Customer login(String email, String password);

    List<Event> getEvents(Long customerId);

    Event bookEvent(Event event, Long customerId, boolean wantsInvitationCard);

    Payment makePayment(Payment payment, Long customerId, Long eventId, boolean wantsInvitationCard);
    Map<String, Object> getBookingReportById(Long bookingId);
    Feedback giveFeedback(Long eventId, Feedback feedback);

    Customer signup(Customer customer);
    List<Event> getHistory(Long customerId, String status);

    boolean cancelEvent(Long eventId);

    Organizer assignOrganizer(Event event);
}
