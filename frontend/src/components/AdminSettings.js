import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/AdminSettings.css';

// Navbar component
const Navbar = () => {
  return (
    <nav className="navbar">
      <ul>
        <li><a href="/dashboard">Dashboard</a></li>
        <li><a href="/events">Events</a></li>
        <li><a href="/settings">Settings</a></li>
        <li><a href="/logout">Logout</a></li>
      </ul>
    </nav>
  );
};

const AdminSettings = () => {
  const [taxRate, setTaxRate] = useState(0);
  const [invitationPrice, setInvitationPrice] = useState(0);
  const [editingTax, setEditingTax] = useState(false);
  const [editingInvitation, setEditingInvitation] = useState(false);

  // Fetch EMS Settings
  useEffect(() => {
    const fetchEMSSettings = async () => {
      try {
        const response = await axios.get('http://localhost:8080/admin/ems');
        if (response.status === 200) {
          console.log('Fetched EMS settings:', response.data);  // Log the response
          setTaxRate(response.data.taxRate);
          setInvitationPrice(response.data.invitationCardPrice);
        } else {
          console.error('Failed to fetch EMS settings:', response.status);
          alert('Failed to fetch EMS settings');
        }
      } catch (error) {
        console.error('Error fetching EMS settings:', error);
        alert('Error fetching EMS settings');
      }
    };

    fetchEMSSettings();
  }, []);

  // Handle input changes
  const handleTaxRateChange = (e) => setTaxRate(parseFloat(e.target.value));
  const handleInvitationPriceChange = (e) => setInvitationPrice(parseFloat(e.target.value));

  // Save Tax Rate
  const saveTaxRate = async () => {
    try {
      const response = await axios.put('http://localhost:8080/admin/ems/update', { taxRate });
      if (response.status === 200) {
        console.log('Tax rate saved successfully');
        setEditingTax(false);  // Stop editing mode after saving
      } else {
        console.error('Failed to save tax rate', response.status);
        alert('Failed to save tax rate');
      }
    } catch (error) {
      console.error('Error saving tax rate:', error);
      alert('Error saving tax rate. Please try again.');
    }
  };

  // Save Invitation Price
  const saveInvitationPrice = async () => {
    try {
      const response = await axios.put('http://localhost:8080/admin/ems/update', { invitationCardPrice: invitationPrice });
      if (response.status === 200) {
        console.log('Invitation card price saved successfully');
        setEditingInvitation(false);  // Stop editing mode after saving
      } else {
        console.error('Failed to save invitation card price', response.status);
        alert('Failed to save invitation card price');
      }
    } catch (error) {
      console.error('Error saving invitation card price:', error);
      alert('Error saving invitation card price. Please try again.');
    }
  };

  return (
    
    <div className="settings-container">
      <nav className="navbar">
      <ul>
        <li><a href="/dashboard">Dashboard</a></li>
        <li><a href="/events">Events</a></li>
        <li><a href="/settings">Settings</a></li>
        <li><a href="/logout">Logout</a></li>
      </ul>
    </nav>
      <h1>Settings</h1>

      <div className="setting-item">
        <h3>Tax Rate:</h3>
        {editingTax ? (
          <>
            <input type="number" step="0.01" value={taxRate} onChange={handleTaxRateChange} />
            <button onClick={saveTaxRate}>Save</button>
          </>
        ) : (
          <>
            <span>{taxRate}</span>
            <button onClick={() => setEditingTax(true)}>Edit</button>
          </>
        )}
      </div>

      <div className="setting-item">
        <h3>Invitation Card Price:</h3>
        {editingInvitation ? (
          <>
            <input type="number" value={invitationPrice} onChange={handleInvitationPriceChange} />
            <button onClick={saveInvitationPrice}>Save</button>
          </>
        ) : (
          <>
            <span>{invitationPrice}</span>
            <button onClick={() => setEditingInvitation(true)}>Edit</button>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminSettings;
