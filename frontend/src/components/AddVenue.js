import React, { useState } from 'react';
import '../styles/AddOrganiser.css';
import '../styles/home2.css';
import { Link } from 'react-router-dom';

const AddOrganiser = () => {
  const [organiserData, setOrganiserData] = useState({ name: '', contact: '' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setOrganiserData({ ...organiserData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8080/admin/organizers/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(organiserData),
      });

      if (response.status === 409) {
        alert('Organizer already exists!');
      } else if (response.ok) {
        alert('Organizer added successfully!');
        setOrganiserData({ name: '', contact: '' });
      } else {
        alert('An error occurred.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error adding organiser.');
    }
  };

  return (
    <div className="admin-container">
      {/* Admin-style navbar (same as AddVenue) */}
      <nav className="navbar-admin">
        <div className="logo-admin">Brilora Events</div>
        <div className="nav-links-admin">
          <Link to="/admin/dashboard" className="nav-link-button-admin">Home</Link>
          <Link to="/events" className="nav-link-button-admin">Events</Link>
          <Link to="/admin/history" className="nav-link-button-admin">History</Link>
        </div>
        <div className="profile-icon-admin"></div>
      </nav>

      <div className="add-organiser-container">
        <h1>Add Venue</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Organiser Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={organiserData.name}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact">Contact Info</label>
            <input
              type="text"
              id="contact"
              name="contact"
              value={organiserData.contact}
              onChange={handleInputChange}
              required
            />
          </div>

          <button type="submit" className="cta-button">Add Organiser</button>
        </form>
      </div>
    </div>
  );
};

export default AddOrganiser;
