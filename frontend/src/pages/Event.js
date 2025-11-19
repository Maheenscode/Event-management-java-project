import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import '../styles/MyEvents.css'; // Use your pink-themed CSS

const ViewEvents = () => {
  const [events, setEvents] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const customerId = localStorage.getItem("customerId");

  useEffect(() => {
    if (!customerId) {
      setError("Customer ID not found. Please log in again.");
      setLoading(false);
      return;
    }

    axios
      .get("http://localhost:8080/customers/events", {
        params: { customerId },
      })
      .then((response) => {
        if (Array.isArray(response.data)) {
          setEvents(response.data);
        } else {
          setEvents([]);
        }
      })
      .catch(() => {
        setError("Failed to load events. Please try again later.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [customerId]);

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">EventManager</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/view-events">My Events</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/profile">Profile</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/logout">Logout</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="my-events-container">
        <h2 className="MyEvents-title">My Events</h2>

        {loading && <p className="loading-message">Loading events...</p>}
        {error && <p className="error-message">{error}</p>}

        <div className="row justify-content-center">
          {events.length > 0 ? (
            events.map((event) => (
              <div className="col-md-4 mb-4" key={event.id}>
                <div className="card h-100 shadow-lg custom-card">
                  <div className="card-body">
                    <h5 className="card-title custom-card-title">{event.name}</h5>
                    <p className="card-text">
                      <strong>Start:</strong> {event.startDate}<br />
                      <strong>End:</strong> {event.endDate}<br />
                      <strong>Status:</strong> {event.status}<br />
                      <strong>Venue:</strong> {event.venue?.name || "N/A"}
                    </p>
                    <Link
                      to={`/customer/${customerId}/booking/${event.id}`}
                      className="btn custom-btn"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            !loading && !error && <p>No events found.</p>
          )}
        </div>
      </div>
    </>
  );
};

export default ViewEvents;
