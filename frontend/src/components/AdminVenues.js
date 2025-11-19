// src/components/AdminVenues.js
import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/AdminVenues.css'; // Optional: add your styles for AdminVenues page

const AdminVenues = () => {
  return (
    <div className="admin-venues-container">
      <h1>Manage Venues</h1>
      <p>View, add, and edit venue details here.</p>

      <div className="button-container">
        {/* Link to Add Venue Page */}
        <Link to="/admin/venues/add" className="cta-button">Add Venue</Link>
        
        {/* Link to View Venue Page (you can pass an ID or handle viewing all venues) */}
        <Link to="/admin/venues/view" className="cta-button">View Venues</Link>
        
        {/* Link to Edit Venue Page (you can add the ID of the venue to edit later) */}
        <Link to="/admin/venues/edit" className="cta-button">Edit Venue</Link>
      </div>
    </div>
  );
};

export default AdminVenues;