import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/AdminFeedback.css';

const AdminFeedback = () => {
  const [feedbackList, setFeedbackList] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get('http://localhost:8080/admin/feedbacks') // Adjust backend URL if needed
      .then(response => {
        setFeedbackList(response.data);
      })
      .catch(error => {
        console.error("Failed to fetch feedbacks:", error);
        setError("Failed to fetch feedbacks");
      });
  }, []);

  const handleReplyChange = (id, value) => {
    setFeedbackList(prev =>
      prev.map(f =>
        f.id === id ? { ...f, reply: value } : f
      )
    );
  };

  const handleReplySubmit = (id) => {
    const feedbackToUpdate = feedbackList.find(f => f.id === id);
    if (!feedbackToUpdate.reply || feedbackToUpdate.reply.trim() === "") {
      alert("Reply cannot be empty!");
      return;
    }
  
    axios.put(`http://localhost:8080/admin/feedbacks/replyToFeedback/${id}`, null, {
      params: { reply: feedbackToUpdate.reply }
    })
      .then(response => {
        alert("Reply submitted successfully!");
        setFeedbackList(prev => prev.filter(f => f.id !== id)); // 🔥 Remove from list
      })
      .catch(error => {
        console.error("Error submitting reply:", error);
        alert("Failed to submit reply.");
      });
  };
  

  return (
    <div className="admin-feedback-container">
      <h1 className="feedback-title">Manage Feedback</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <table className="feedback-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Event ID</th>
            <th>Customer ID</th>
            <th>Stars</th>
            <th>Review</th>
            <th>Reply</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {feedbackList.map(feedback => (
            <tr key={feedback.id}>
              <td>{feedback.id}</td>
              <td>{feedback.eventId}</td>
              <td>{feedback.customerId}</td>
              <td>{feedback.stars}</td>
              <td>{feedback.review}</td>
              <td>
                <input
                  type="text"
                  value={feedback.reply || ""}
                  onChange={(e) => handleReplyChange(feedback.id, e.target.value)}
                  placeholder="Enter reply"
                  className="reply-input"
                />
              </td>
              <td>
                <button
                  className="submit-button"
                  onClick={() => handleReplySubmit(feedback.id)}
                >
                  Submit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminFeedback;
