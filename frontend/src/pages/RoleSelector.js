import { useNavigate } from 'react-router-dom';
import '../styles/login.css';

export default function RoleSelector() {
  const navigate = useNavigate();

  const handleRoleSelect = (e) => {
    const selected = e.target.value;
    if (selected === 'admin') {
      navigate('/admin');
    } else if (selected === 'customer') {
      navigate('/customer'); // Go to a page where customer chooses login or signup
    }
  };

  return (
    <div className="form-container">
      <h1 className="main-title">Brillora Events</h1>
      <p className="tagline">Celebrating Life’s Moments Beautifully</p>

      <select className="role-dropdown" onChange={handleRoleSelect} defaultValue="">
        <option value="" disabled>Choose Role ▼</option>
        <option value="admin">Admin</option>
        <option value="customer">Customer</option>
      </select>
    </div>
  );
}
