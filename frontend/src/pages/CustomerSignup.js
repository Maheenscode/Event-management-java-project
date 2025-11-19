import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import '../styles/login.css';

export default function CustomerSignup() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleCustomerSignup = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const response = await axios.post("http://localhost:8080/customer/signup", {
        name: username,
        email,
        password,
      });
      setMessage("Signup successful! Please login.");
      navigate("/home"); 
    } catch (error) {
      setMessage("Signup failed. Try again.");
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleCustomerSignup}>
        <h3>Customer Sign Up</h3>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Sign Up</button>
        {message && <p className="error-msg">{message}</p>}
      </form>
    </div>
  );
}
