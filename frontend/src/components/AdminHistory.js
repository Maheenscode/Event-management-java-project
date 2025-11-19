import React, { useState, useEffect } from 'react';
import '../styles/AdminHistory.css';

const AdminHistory = () => {
  const [selectedStatus, setSelectedStatus] = useState('PENDING');
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEvents = async (status) => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:8080/admin/events/status/${status}`);
      const data = await response.json();
      setEvents(data);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents(selectedStatus);
  }, [selectedStatus]);

  return (
    <div className="history-container">
      <h1 className="history-title">Event History</h1>

      <div className="dropdown-container">
        <label htmlFor="status">Filter by Status:</label>
        <select
          id="status"
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
        >
          <option value="PENDING">Pending</option>
          <option value="SUCCESS">Success</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
      </div>

      {loading ? (
        <p>Loading events...</p>
      ) : (
        <table className="history-table">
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
                <td className={`status ${event.status.toLowerCase()}`}>{event.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminHistory;
