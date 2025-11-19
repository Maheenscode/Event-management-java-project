import React from 'react';
import '../styles/home.css';
import sparklersImage from '../assets/people_with_sparklers.jpg';
import { Link, useNavigate } from 'react-router-dom';

const Homepage = () => {
  const navigate = useNavigate();

  return (
    <div className="homepage-container">
      <nav className="navbar-homepage">
        <div className="logo-homepage">Brilora Events</div>
        <div className="nav-links-homepage">
          <Link to="/" className="nav-button-homepage">Home</Link>
          <Link to="/events" className="nav-button-homepage">Events</Link>
          <Link to="/customer/history" className="nav-button-homepage">History</Link> {/* History Link */}
        </div>
        <div className="profile-icon-homepage"></div>
      </nav>

      <div className="hero-section-homepage">
        <img
          src={sparklersImage}
          alt="Brilora event"
          className="hero-image-homepage"
        />
        <button
          className="cta-button-homepage"
          onClick={() => navigate('/customer/home')} // This should navigate to a page, make sure the route exists
        >
          Get Started with Brilora
        </button>
      </div>
    </div>
  );
};

export default Homepage;
