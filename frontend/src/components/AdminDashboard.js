import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/home2.css';

const AdminDashboard = () => {
  return (
    <div className="admin-container">
      <nav className="navbar-admin">
        <div className="logo-admin">Brilora Events</div>
        <div className="nav-links-admin">
          <Link to="/" className="nav-link-button-admin">Home</Link>
          <Link to="/events" className="nav-link-button-admin">Events</Link>
          <Link to="/admin/history" className="nav-link-button-admin">History</Link>
        </div>
        <div className="profile-icon-admin"></div>
      </nav>

      <div className="dashboard-container-admin">
        <h1>Admin Dashboard</h1>
        <p>Welcome to the Admin Dashboard. Manage events, bookings, feedback, and more!</p>

        <div className="button-container-admin">
          <Link to="/admin/events" className="cta-button-admin">View Events</Link>
          <Link to="/admin/bookings" className="cta-button-admin">View Bookings</Link>
          <Link to="/admin/feedback" className="cta-button-admin">Manage Feedback</Link>
          <Link to="/admin/venues/add" className="cta-button-admin">Add Venue</Link>
          <Link to="/admin/organisers/add" className="cta-button-admin">Add Organiser</Link>
          <Link to="/admin/settings" className="cta-button-admin">Settings</Link>
         
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
