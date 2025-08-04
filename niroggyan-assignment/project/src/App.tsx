import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppointmentProvider } from './context/AppointmentContext';
import Header from './components/Header';
import LandingPage from './components/LandingPage';
import DoctorProfile from './components/DoctorProfile';
import BookAppointment from './components/BookAppointment';

function App() {
  return (
    <AppointmentProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/doctor/:id" element={<DoctorProfile />} />
            <Route path="/book-appointment/:doctorId" element={<BookAppointment />} />
          </Routes>
        </div>
      </Router>
    </AppointmentProvider>
  );
}

export default App;