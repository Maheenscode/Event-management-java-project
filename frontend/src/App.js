import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import RoleSelector from './pages/RoleSelector';
import CustomerChoice from './pages/CustomerChoice';
import CustomerLogin from './pages/CustomerLogin';
import CustomerSignup from './pages/CustomerSignup';
import AdminLogin from './pages/AdminLogin';
import Homepage from './pages/homepage';
import StartPage from './pages/StartPage';
import BookEvent from './pages/BookEvent'; // Added BookEvent import
import BookingResponse from './pages/BookingResponse';
import AdminDashboard from './components/AdminDashboard'; // ✅ from src/components
import AdminEvents from './components/AdminEvents';
import AdminBookings from './components/AdminBookings';
import AdminFeedback from './components/AdminFeedback';
import AdminVenues from './components/AdminVenues';
import AddVenue from './components/AddVenue';  // Make sure the path is correct
import AdminOrganisers from './components/AdminOrganisers';
import AddOrganiser from './components/AddOrganiser';
import AdminSettings from './components/AdminSettings';
import AdminHistory from './components/AdminHistory';
import CustomerHistory from './pages/CustomerHistory';
import ViewEvents from './pages/Event';

function App() {
  return (
    <Router>
      <Routes>
        {/* Role-based routes */}
        <Route path="/" element={<RoleSelector />} />
        <Route path="/customer" element={<CustomerChoice />} />
        <Route path="/customer/login" element={<CustomerLogin />} />
        <Route path="/customer/signup" element={<CustomerSignup />} />
        <Route path="/admin" element={<AdminLogin />} />
        
        {/* Homepage and start page routes */}
        <Route path="/home" element={<Homepage />} />
        <Route path="/customer/home" element={<StartPage />} />
        
        {/* BookEvent & BookingResponse Routes */}
        <Route path="/book-event/:customerId" element={<BookEvent />} />
        <Route path="/BookingResponse/:bookingId" element={<BookingResponse />} />
        
        {/* Admin routes */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/events" element={<AdminEvents />} />
        <Route path="/admin/bookings" element={<AdminBookings />} />
        <Route path="/admin/feedback" element={<AdminFeedback />} />
        <Route path="/admin/venues" element={<AdminVenues />} />
        <Route path="/admin/venues/add" element={<AddVenue />} />
        <Route path="/admin/organisers" element={<AdminOrganisers />} />
        <Route path="/admin/organisers/add" element={<AddOrganiser />} />
        <Route path="/admin/settings" element={<AdminSettings />} />
        <Route path="/admin/history" element={<AdminHistory />} />
        
        {/* Customer History route */}
        <Route path="/customer/history" element={<CustomerHistory />} />

        {/* View Events route */}
        <Route path="/view-events" element={<ViewEvents />} />
      </Routes>
    </Router>
  );
}

export default App;
