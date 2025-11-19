import React, { useEffect, useState } from 'react';
import '../styles/StartPage.css';
import { useNavigate } from 'react-router-dom';
import event1 from '../assets/event1.jpg';
import event2 from '../assets/event2.jpg';
import event3 from '../assets/event3.jpg';

const StartPage = ({ customerId }) => {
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
      const handleSeeEvents = () => {
        navigate(`/customer/${effectiveCustomerId}/events`);
      };
  return (
    <div className="startpage-container">
      <nav className="navbar">
        <div className="logo">brilora Events</div>
        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#">Events</a>
          <a href="#">History</a>
        </div>
        <div className="profile-icon"></div>
      </nav>

      <div className="startpage-content">
        <h2 className="startpage-title">What would you like to do?</h2>
        <div className="startpage-buttons">
          <button onClick={() => navigate(`/book-event/${effectiveCustomerId}`)}>
            Book an Event
          </button>
          <button onClick={() => navigate("/view-events")}>
        See My Events
      </button>
        </div>
      </div>

      <div className="celebration-section">
        <h2 className="celebration-title">Your Celebration Begins with Us</h2>
        <p className="celebration-description">At Brilora Events, we bring your celebrations to life with seamless planning, elegant execution, and a touch of brilliance. Whether it’s a corporate gathering, a dream wedding, a concert, or a private party, our all-in-one platform lets you discover venues, book organizers, manage invitations, track bookings, and customize every element with ease. Let Brilora Events handle the details—so you can enjoy the moments that matter.
        </p>

        <div className="image-slider">
          <button className="arrow left">←</button>
          <img src={event1} alt="Dinner event" className="event-image" />
          <img src={event2} alt="Party crowd" className="event-image" />
          <img src={event3} alt="Outdoor wedding" className="event-image" />
          <button className="arrow right">→</button>
        </div>
      </div>
    </div>
  );
};

export default StartPage;
