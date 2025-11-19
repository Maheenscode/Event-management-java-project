// pages/LoginPage.js
import { useState } from 'react';
import axios from 'axios';
import '../styles/login.css'; // adjust if CSS is in a different folder
function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      const res = await axios.post('http://localhost:8080/api/login', { username, password });
      if (res.data.role === 'customer') {
        // redirect to customer dashboard
      } else {
        // redirect to admin panel
      }
    } catch (err) {
      alert('Invalid credentials');
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <input type="text" placeholder="Username" onChange={(e) => setUsername(e.target.value)} />
      <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default LoginPage;
