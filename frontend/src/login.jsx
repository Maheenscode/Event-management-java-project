import React, { useState } from "react";
import axios from "axios";

const Login = () => {
  const [role, setRole] = useState("admin"); // Default to admin
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false); // True for sign up, false for login

  const handleRoleChange = (e) => {
    setRole(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prepare the data for API request
    const data = { username, password };

    try {
      if (role === "admin") {
        // Admin login request
        const response = await axios.post("http://localhost:8080/api/admin/login", data);
        console.log(response.data);
        // Handle successful login, e.g., store JWT token
      } else if (role === "customer") {
        if (isSignup) {
          // Customer sign-up request
          const response = await axios.post("http://localhost:8080/api/customer/signup", data);
          console.log(response.data);
          // Handle sign-up success (maybe auto-login or redirect)
        } else {
          // Customer login request
          const response = await axios.post("http://localhost:8080/api/customer/login", data);
          console.log(response.data);
          // Handle successful login, e.g., store JWT token
        }
      }
    } catch (error) {
      console.error("Error during authentication:", error);
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Role</label>
          <select value={role} onChange={handleRoleChange}>
            <option value="admin">Admin</option>
            <option value="customer">Customer</option>
          </select>
        </div>

        <div>
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {role === "customer" && (
          <div>
            <label>Sign Up?</label>
            <input
              type="checkbox"
              checked={isSignup}
              onChange={() => setIsSignup(!isSignup)}
            />
          </div>
        )}

        <button type="submit">
          {role === "customer" && isSignup ? "Sign Up" : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;