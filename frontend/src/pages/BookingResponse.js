import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import '../styles/Response.css';

const BookingResponse = () => {
  const { bookingId } = useParams();
  const [bookingDetails, setBookingDetails] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('BookingResponse component mounted');

    const fetchBookingDetails = async () => {
      if (!bookingId) {
        setError('Booking ID is missing.');
        return;
      }

      try {
        console.log(`Fetching booking report for ID: ${bookingId}`);
        const response = await axios.get(`http://localhost:8080/customer/booking/report/${bookingId}`);
        console.log('Booking details fetched:', response.data);

        // Ensure response has expected fields
        if (!response.data || !response.data.bookingId) {
          setError('Booking details not found.');
          return;
        }
        console.log(response.data.bookingId);
        setBookingDetails(response.data);
      } catch (err) {
        
        console.error('Error fetching booking details:', err);
        setError('Failed to fetch booking details. Please try again later.');
      }
    };

    fetchBookingDetails();
  }, [bookingId]);

  if (error) {
    return <p style={{ color: 'red' }} data-testid="booking-error">{error}</p>;
  }

  if (!bookingDetails) {
    return <p data-testid="booking-loading">Loading booking details...</p>;
  }

  return (
    <div className="booking-response-container">
      <h1>Booking Confirmation</h1>
      <h3>Thank you for booking at Brilora</h3>
      <div className="booking-details">
        <p data-testid="booking-id"><strong>Booking ID:</strong> {bookingDetails.bookingId}</p>
        <p data-testid="booking-event-name"><strong>Event Name:</strong> {bookingDetails.eventName}</p>
        <p data-testid="booking-venue"><strong>Venue:</strong> {bookingDetails.venue}</p>
        <p data-testid="booking-date"><strong>Date:</strong> {bookingDetails.eventStart} to {bookingDetails.eventEnd}</p>
        <p data-testid="booking-customer"><strong>Customer:</strong> {bookingDetails.customer}</p>
        <p data-testid="booking-organizer"><strong>Organizer:</strong> {bookingDetails.organizer || 'Not Assigned'}</p>
        <p data-testid="booking-payment"><strong>Total Cost:</strong> Rs. {bookingDetails.payment}</p>
      </div>
    </div>
  );
};

export default BookingResponse;
