import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/AdminEvents.css';

const AdminEvents = () => {
  const [events, setEvents] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:8080/admin/events') // Adjust if your port is different
      .then(response => {
        setEvents(response.data);
      })
      .catch(error => {
        console.error("Error fetching events:", error);
        setError("Failed to load events. Please try again later.");
      });
  }, []);

  return (
    <div className="manage-events-container">
      <h1>Manage Events</h1>
      {error && <p className="error-message">{error}</p>}
      <table className="events-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>People</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Type</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {events.map(event => (
            <tr key={event.id}>
              <td>{event.id}</td>
              <td>{event.name}</td>
              <td>{event.numberOfPeople}</td>
              <td>{event.startDate}</td>
              <td>{event.endDate}</td>
              <td>{event.typeOfEvent}</td>
              <td className={`status ${event.status?.toLowerCase()}`}>{event.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminEvents;
