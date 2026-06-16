import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Planner from './pages/Planner';
import Result from './pages/Result';
import './styles/home.css';

function App() {
  const [tripData, setTripData] = useState(null);

  const handleTripGenerated = (data) => {
    setTripData(data);
  };

  return (
    <Router>
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />
        
        {/* Trip Planning */}
        <Route path="/planner" element={<Planner onTripGenerated={handleTripGenerated} />} />
        
        {/* Results Page */}
        <Route path="/results" element={<Result tripData={tripData} />} />
        
        {/* Catch all - redirect to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
