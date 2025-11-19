import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../styles/home2.css";         // Reusing navbar styling
import "../styles/AdminBookings.css"; // Booking-specific styles

const BookingReport = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/admin/bookings")
      .then((response) => {
        setBookings(response.data);
      })
      .catch((error) => {
        console.error("Error fetching bookings:", error);
      });
  }, []);

  return (
    <div className="admin-container">
      {/* Reused Admin Navbar */}
      <nav className="navbar-admin">
        <div className="logo-admin">Brilora Events</div>
        <div className="nav-links-admin">
          <Link to="/admin/dashboard" className="nav-link-button-admin">Home</Link>
          <Link to="/events" className="nav-link-button-admin">Events</Link>
          <Link to="/admin/history" className="nav-link-button-admin">History</Link>
        </div>
        <div className="profile-icon-admin"></div>
      </nav>

      {/* Main Booking Report Content */}
      <main className="booking-content">
        <div className="booking-card">
          <h2 className="booking-heading">Booking Report</h2>

          {bookings.length === 0 ? (
            <p className="no-bookings">No bookings available.</p>
          ) : (
            <div className="table-wrapper">
              <table className="booking-table">
                <thead>
                  <tr>
                    <th>Event</th>
                    <th>Date</th>
                    <th>Venue</th>
                    <th>Booking Date</th>
                    <th>Customer</th>
                    <th>Email</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((booking, index) => (
                    <tr key={index}>
                      <td>{booking.event?.name || "-"}</td>
                      <td>{booking.event?.startDate} to {booking.event?.endDate}</td>
                      <td>{booking.event?.venue?.name || "-"}</td>
                      <td>{booking.bookingDate}</td>
                      <td>{booking.customer?.name || "-"}</td>
                      <td>{booking.customer?.email || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default BookingReport;
