import { useNavigate } from 'react-router-dom';
import '../styles/login.css';

export default function CustomerChoice() {
  const navigate = useNavigate();

  return (
    <div className="customer-choice-container">
      <form className="customer-choice-form">
        <h2>Customer Access</h2>
        <p>What would you like to do?</p>
        <div className="button-group">
          <button type="button" onClick={() => navigate('/customer/login')}>
            Login
          </button>
          <button type="button" onClick={() => navigate('/customer/signup')}>
            Signup
          </button>
        </div>
      </form>
    </div>
  );
}
