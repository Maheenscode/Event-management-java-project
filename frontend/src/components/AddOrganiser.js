import React, { useState } from 'react';
import '../styles/AddOrganiser.css';
import { Link } from 'react-router-dom';

const AddOrganiser = () => {
  const [organiserData, setOrganiserData] = useState({
    name: '',
    contact: ''
  });

  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setOrganiserData({
      ...organiserData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try {
      const response = await fetch('http://localhost:8080/admin/organizers/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(organiserData)
      });
  
      if (!response.ok) {
        const errorData = await response.json(); // Parse the error response as JSON
        throw new Error(errorData.message || 'Failed to add organiser');
      }
  
      const result = await response.json();
      setMessage(`Organiser '${result.name}' added successfully!`);
      setIsError(false);
      setOrganiserData({ name: '', contact: '' });
    } catch (error) {
      setMessage(error.message);
      setIsError(true);
    }
  };
  

  return (
    <div className="admin-container">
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
        <h1>Add Organiser</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Organiser Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={organiserData.name}
              onChange={handleInputChange}
              placeholder="Enter organiser's name"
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
              placeholder="Enter organiser's email or phone number"
              required
            />
          </div>

          <button type="submit" className="cta-button">Add Organiser</button>
        </form>

        {message && (
          <div className={`response-message ${isError ? 'error' : 'success'}`}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
};

export default AddOrganiser;
