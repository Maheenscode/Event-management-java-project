package com.databaseproject.eventmanager.Service;
import jakarta.transaction.Transactional;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import com.databaseproject.eventmanager.model.*;
import com.databaseproject.eventmanager.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class CustomerServiceImpl implements CustomerService {

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private EMSRepository emsRepository;

    @Autowired
    private VenueRepository venueRepository;

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private OrganizerRepository organizerRepository;

    @Autowired
    private FeedbackRepository feedbackRepository;


    private final PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    @Override
    @Transactional
    public Customer login(String email, String password) {
        // Try to find an existing customer
        Customer customer = customerRepository.findByEmail(email);
        System.out.println("Attempting to login with email: " + email);
        if (customer == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "User with this email does not exist.");
        }

        // If customer exists, verify password
        if (!passwordEncoder.matches(password, customer.getPassword())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Incorrect password.");
        }

        return customer;  // Login success
    }

    @Override
    @Transactional
    public Customer signup(Customer customer) {
        // Check if email already exists
        if (customerRepository.findByEmail(customer.getEmail()) != null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "User with this email already exists.");
        }

        // Encrypt the password
        String encryptedPassword = passwordEncoder.encode(customer.getPassword());
        customer.setPassword(encryptedPassword);

        // Save the new customer
        return customerRepository.save(customer);
    }

    @Override
    public List<Event> getEvents(Long customerId) {
        return eventRepository.findByCustomerIdAndStatusNot(customerId, "CANCELLED");
    }

    @Override
    public Organizer assignOrganizer(Event event) {
        return organizerRepository.findAll().stream()
                .min((o1, o2) -> Integer.compare(
                        eventRepository.countEventsByOrganizerId(o1.getId()),
                        eventRepository.countEventsByOrganizerId(o2.getId())
                ))
                .orElse(null); // return null if no organizer exists
    }
    @Override
    @Transactional
    public Event bookEvent(Event event, Long customerId, boolean wantsInvitationCard) {
        // Check if customer exists
        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        // Venue handling
        Venue venue = event.getVenue();
        if (venue != null && venue.getId() == null) {
            venue = venueRepository.save(venue); // Save new venue
        } else if (venue != null) {
            venue = venueRepository.findById(venue.getId())
                    .orElseThrow(() -> new RuntimeException("Venue not found"));
        } else {
            throw new RuntimeException("Venue must be selected or provided.");
        }
        event.setVenue(venue);

        // Assign organizer
        Organizer selectedOrganizer = assignOrganizer(event);
        event.setOrganizer(selectedOrganizer);

        // ❗ Important step: detach payment temporarily
        Payment originalPayment = event.getPayment();
        event.setPayment(null);
        // Save event without payment
        Event savedEvent = eventRepository.save(event);

        // Now process the payment
        if (originalPayment != null) {
            System.out.println("before payment");
            Payment savedPayment = makePayment(originalPayment, customerId, savedEvent.getId(), wantsInvitationCard);

            // Now attach the saved payment and update event
            savedEvent.setPayment(savedPayment);
            savedEvent = eventRepository.save(savedEvent); // Save again after linking
            System.out.println("did payment");
        }

        // Create and save booking
        Booking booking = new Booking();
        booking.setCustomer(customer);
        booking.setEvent(savedEvent);
        booking.setBookingDate(LocalDateTime.now());

        bookingRepository.save(booking);

        return savedEvent;
    }
    public Map<String, Object> getBookingReportById(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        Event event = booking.getEvent();

        Map<String, Object> report = new HashMap<>();
        report.put("message", "Thank you for booking your event!");
        report.put("bookingId", booking.getId());
        report.put("bookingDate", booking.getBookingDate());
        report.put("customer", booking.getCustomer().getName());

        report.put("eventName", event.getName());
        report.put("eventStart", event.getStartDate());
        report.put("eventEnd", event.getEndDate());
        report.put("venue", event.getVenue() != null ? event.getVenue().getName() : "Not Assigned");

        // ✅ Safe organizer
        report.put("organizer", event.getOrganizer() != null ? event.getOrganizer().getName() : "Not Assigned");

        // ✅ Safe payment
        report.put("payment", event.getPayment() != null ? event.getPayment().getTotalAmount() : 0.0);

        return report;
    }


    @Override
    public Payment makePayment(Payment payment, Long customerId, Long eventId, boolean wantsInvitationCard) {
        // Fetch the customer
        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        // Fetch the event
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));
        System.out.println("found all objs");

        // Fetch EMS configuration
        EMS config = emsRepository.findAll().stream()
                .findFirst()
                .orElseThrow(() -> new RuntimeException("EMS Config missing"));

        // Calculate the venue cost and management cost
        double venueCost = venueRepository.findVenuePriceByEventId(eventId);
        double managementCost = (venueCost > 2000) ? venueCost * 0.15
                : (venueCost > 1000) ? venueCost * 0.10 : venueCost * 0.05;
        System.out.println("found all objs");

        // Handle the invitation card cost
        Double invitationCardCost = wantsInvitationCard ? config.getInvitationCardPrice() : null;

        // Calculate the total amount
        double tax = config.getTaxRate();
        double total = venueCost + managementCost + (invitationCardCost != null ? invitationCardCost : 0) + tax;

        // Create the new payment entity
        Payment newPayment = new Payment();
        newPayment.setAccountName(payment.getAccountName());
        newPayment.setAccountPassword(payment.getAccountPassword());
        newPayment.setCustomer(customer);
        newPayment.setVenueCost(venueCost);
        newPayment.setManagementCost(managementCost);
        newPayment.setInvitationCardCost(invitationCardCost);
        newPayment.setTax(tax);
        newPayment.setTotalAmount(total);
        newPayment.setPaymentTime(LocalDateTime.now());

        // Save the payment
        return paymentRepository.save(newPayment);
    }

    @Override
    @Transactional
    public Feedback giveFeedback(Long eventId, Feedback feedback) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Event not found"));

        // Link event
        feedback.setEvent(event);

        // Link customer (customer ID must come from frontend)
        if (feedback.getCustomer() == null || feedback.getCustomer().getId() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Customer ID missing in feedback");
        }

        Customer customer = customerRepository.findById(feedback.getCustomer().getId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Customer not found"));

        feedback.setCustomer(customer);

        // Save feedback
        return feedbackRepository.save(feedback);
    }


    @Override
    public List<Event> getHistory(Long customerId, String status) {
        return eventRepository.findByCustomerIdAndStatus(customerId, status);
    }


    @Override
    @Transactional
    public boolean cancelEvent(Long eventId) {
        // Find the event first
        Optional<Event> optionalEvent = eventRepository.findById(eventId);

        if (optionalEvent.isPresent()) {
            Event event = optionalEvent.get();

            // Check if already cancelled
            if ("CANCELLED".equalsIgnoreCase(event.getStatus())) {
                return false;  // already cancelled
            }

            // Set the status to CANCELLED
            event.setStatus("CANCELLED");

            // Save updated event
            eventRepository.save(event);

            return true;
        }

        return false; // event not found
    }

}
