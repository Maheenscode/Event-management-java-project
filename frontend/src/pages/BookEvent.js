import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/bookevent.css';
import { useNavigate } from 'react-router-dom';



const BookEvent = ({ customerId }) => {
    const navigate = useNavigate();

    const customerIdFromLocalStorage = localStorage.getItem("customerId");
    const effectiveCustomerId = customerId || customerIdFromLocalStorage;

    // Check if customerId is available
    useEffect(() => {
        if (!effectiveCustomerId) {
            alert("Customer ID is missing. Please log in again.");
            // Redirect to login or handle as needed
            // navigate('/login'); // if you want to redirect to login page
        }
    }, [effectiveCustomerId]);

    const [venues, setVenues] = useState([]);
  const [organizers, setOrganizers] = useState([]);
  const [useExistingVenue, setUseExistingVenue] = useState(true);
  const [selectedVenueId, setSelectedVenueId] = useState('');
  const [selectedOrganizerId, setSelectedOrganizerId] = useState('');
  const [wantManualOrganizer, setWantManualOrganizer] = useState(false);

  const [eventDetails, setEventDetails] = useState({
    name: '',
    description: '',
    startDate: '',
    endDate: '',
    numberOfPeople: ''
  });

  const [newVenue, setNewVenue] = useState({
    name: '',
    location: '',
    price: ''
  });

  const [wantsInvitationCard, setWantsInvitationCard] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState({
    accountName: '',
    accountPassword: ''
  });

  useEffect(() => {
    axios.get('http://localhost:8080/venues')
      .then(res => {
        console.log("Fetched venues:", res.data); // Add this line
        setVenues(res.data);
      })
      .catch(err => console.error('Error fetching venues:', err));
  }, []);

  useEffect(() => {
    // if (wantManualOrganizer) {
    //   axios.get('http://localhost:8080/organizers')
    //     .then(res => setOrganizers(res.data))
    //     .catch(err => console.error('Error fetching organizers:', err));
    // }
  }, [wantManualOrganizer]);
  const handleSubmit = async (e) => {
    e.preventDefault();

    const venuePayload = useExistingVenue
      ? { id: parseInt(selectedVenueId) }
      : {
          name: newVenue.name,
          location: newVenue.location,
          price: parseFloat(newVenue.price)
        };
         
    const event = {
      ...eventDetails,
      numberOfPeople: parseInt(eventDetails.numberOfPeople),
      venue: venuePayload,
      organizer: wantManualOrganizer && selectedOrganizerId
        ? { id: parseInt(selectedOrganizerId) }
        : null,
      payment: paymentDetails
    };

    try {
        const response = await axios.post(
          `http://localhost:8080/customers/${effectiveCustomerId}/book-event?wantsInvitationCard=${wantsInvitationCard}`,
          event
        );

        // Extract bookingId from the response
        const bookingId = response.data; // Adjust this based on your actual response format
        
        console.log(response.data); // If you need to check the response
        alert('Event booked successfully!');
        // Save the bookingId to localStorage
        localStorage.setItem('bookingId', bookingId);

        // Redirect to the success page with the bookingId in the URL
        navigate(`/BookingResponse/${bookingId}`);
    } catch (error) {
        console.error('Error booking event:', error);
        alert('Booking failed. Please try again.');
    }
};

  return (
    <div className="book-event-container">
      <h2>Book an Event</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <input type="text" placeholder="Event Name" value={eventDetails.name} onChange={e => setEventDetails({ ...eventDetails, name: e.target.value })} required />
          <input type="number" placeholder="Number of People" value={eventDetails.numberOfPeople} onChange={e => setEventDetails({ ...eventDetails, numberOfPeople: e.target.value })} required />
          <input type="date" value={eventDetails.startDate} onChange={e => setEventDetails({ ...eventDetails, startDate: e.target.value })} required />
          <input type="date" value={eventDetails.endDate} onChange={e => setEventDetails({ ...eventDetails, endDate: e.target.value })} required />
          <textarea placeholder="Description" value={eventDetails.description} onChange={e => setEventDetails({ ...eventDetails, description: e.target.value })} required />
        </div>

        <div className="mode-select">
          <label><input type="radio" name="venueMode" checked={useExistingVenue} onChange={() => setUseExistingVenue(true)} /> Choose from Existing Venues</label>
          <label><input type="radio" name="venueMode" checked={!useExistingVenue} onChange={() => setUseExistingVenue(false)} /> Add New Venue</label>
        </div>

        {useExistingVenue ? (
          <div className="event-list-box">
            <ul>
              {venues.map(venue => (
                <li key={venue.id}>
                  <label>
                    <input type="radio" name="venueId" value={venue.id} onChange={e => setSelectedVenueId(e.target.value)} required />
                    {venue.name} - {venue.location} - Rs.{venue.price}
                  </label>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="form-grid">
            <input type="text" placeholder="Venue Name" value={newVenue.name} onChange={e => setNewVenue({ ...newVenue, name: e.target.value })} required />
            <input type="text" placeholder="Location" value={newVenue.location} onChange={e => setNewVenue({ ...newVenue, location: e.target.value })} required />
            <input type="number" placeholder="Price" value={newVenue.price} onChange={e => setNewVenue({ ...newVenue, price: e.target.value })} required />
          </div>
        )}

        <div className="organizer-select">
          <label>
            <input type="checkbox" checked={wantManualOrganizer} onChange={e => setWantManualOrganizer(e.target.checked)} />
            Want to assign organizer manually?
          </label>

          {wantManualOrganizer && organizers.length > 0 && (
            <select value={selectedOrganizerId} onChange={e => setSelectedOrganizerId(e.target.value)} required>
              <option value="">Select Organizer</option>
              {organizers.map(org => (
                <option key={org.id} value={org.id}>{org.name} (Workload: {org.currentWorkload})</option>
              ))}
            </select>
          )}
        </div>

        <div className="payment-info">
          <h4>Payment Information</h4>
          <input type="text" placeholder="Account Name" value={paymentDetails.accountName} onChange={e => setPaymentDetails({ ...paymentDetails, accountName: e.target.value })} required />
          <input type="password" placeholder="Account Password" value={paymentDetails.accountPassword} onChange={e => setPaymentDetails({ ...paymentDetails, accountPassword: e.target.value })} required />
          <label><input type="checkbox" checked={wantsInvitationCard} onChange={e => setWantsInvitationCard(e.target.checked)} /> Include Invitation Card</label>
        </div>

        <button type="submit">Book Event</button>
      </form>
    </div>
  );
};

export default BookEvent;
