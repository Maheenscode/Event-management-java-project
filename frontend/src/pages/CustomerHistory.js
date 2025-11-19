import React from 'react';
import '../styles/CustomerHistory.css'; // Optional: Add styles for the history page

const CustomerHistory = () => {
  return (
    <div className="customer-history-container">
      <nav className="navbar-history">
        <div className="logo-history">Brilora Events</div>
        <div className="nav-links-history">
          <a href="/" className="nav-button-history">Home</a>
          <a href="/events" className="nav-button-history">Events</a>
          <a href="/customer/history" className="nav-button-history">History</a>
        </div>
        <div className="profile-icon-history"></div>
      </nav>

      <div className="history-content">
        <h1>Your Event History</h1>
        <p>Here you can view all the events you've been a part of. Keep track of your memories and bookings!</p>
        {/* Add more content or components for actual event history */}
      </div>
    </div>
  );
};

export default CustomerHistory;
