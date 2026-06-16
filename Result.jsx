import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Timeline from '../components/Timeline';
import LoadingSpinner from '../components/LoadingSpinner';
import '../styles/result.css';

export default function Result({ tripData: propsTripData }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [itinerary, setItinerary] = useState([]);
  const [tripData, setTripData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get tripData from location state or props
    const data = location.state?.tripData || propsTripData;
    
    const fetchItinerary = async () => {
      try {
        if (data) {
          setTripData(data);
          setItinerary(data.dailyItinerary || data.itinerary || data);
        } else {
          // Fallback data if no tripData is passed
          const fallbackData = [
            { date: 'Day 1', activities: 'Arrive and settle in' },
            { date: 'Day 2', activities: 'Explore main attractions' },
            { date: 'Day 3', activities: 'Visit museums and parks' }
          ];
          setItinerary(fallbackData);
        }
      } catch (error) {
        console.error('Error fetching itinerary:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchItinerary();
  }, [location.state, propsTripData]);

  const handleDownloadPDF = () => {
    console.log('Downloading itinerary as PDF...');
    // Implement PDF download functionality here
  };

  const handlePlanAnother = () => {
    navigate('/planner');
  };

  if (loading) {
    return (
      <div className="result">
        <Navbar />
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="result">
      <Navbar />
      <div className="result-container">
        <h1>✈️ Your Trip Itinerary</h1>
        
        {/* Trip Summary */}
        {tripData && (
          <div className="trip-summary">
            <div className="summary-item">
              <strong>📍 Destination</strong>
              {tripData.destination}, {tripData.country}
            </div>
            <div className="summary-item">
              <strong>📅 Duration</strong>
              {tripData.days} days
            </div>
            <div className="summary-item">
              <strong>💰 Budget</strong>
              ${tripData.budget?.toLocaleString() || 'N/A'}
            </div>
            <div className="summary-item">
              <strong>💸 Total Cost</strong>
              ${tripData.totalCost?.toLocaleString() || 'Calculating...'}
            </div>
            <div className="summary-item">
              <strong>📊 Daily Budget</strong>
              ${(tripData.estimatedBudgetPerDay || 0).toFixed(2)}
            </div>
            <div className="summary-item">
              <strong>🗓️ Dates</strong>
              {tripData.startDate} to {tripData.endDate}
            </div>
          </div>
        )}
        
        <div className="result-actions">
          <button className="download-button" onClick={handleDownloadPDF}>
            📥 Download PDF
          </button>
          <button className="plan-another-button" onClick={handlePlanAnother}>
            ➕ Plan Another Trip
          </button>
        </div>
        
        {/* Daily Itinerary */}
        {itinerary && itinerary.length > 0 ? (
          <>
            <h2>📋 Your Daily Itinerary</h2>
            {itinerary.map((day, index) => (
              <div key={index} className="daily-item">
                <h3>Day {day.day} - {day.title}</h3>
                <p><strong>Date:</strong> {day.date}</p>
                
                {/* Morning Activity */}
                <div className="activity-section">
                  <h4>🌅 Morning</h4>
                  <p><strong>{day.morning.activity}</strong></p>
                  <p>{day.morning.description}</p>
                  <p>⏱️ Duration: {day.morning.duration} | 💵 Cost: ${day.morning.cost}</p>
                </div>
                
                {/* Afternoon Activity */}
                <div className="activity-section">
                  <h4>☀️ Afternoon</h4>
                  <p><strong>{day.afternoon.activity}</strong></p>
                  <p>{day.afternoon.description}</p>
                  <p>⏱️ Duration: {day.afternoon.duration} | 💵 Cost: ${day.afternoon.cost}</p>
                </div>
                
                {/* Evening Activity */}
                <div className="activity-section">
                  <h4>🌆 Evening</h4>
                  <p><strong>{day.evening.activity}</strong></p>
                  <p>{day.evening.description}</p>
                  <p>⏱️ Duration: {day.evening.duration} | 💵 Cost: ${day.evening.cost}</p>
                </div>
                
                {/* Meals */}
                {day.meals && (
                  <div className="activity-section">
                    <h4>🍽️ Meals</h4>
                    <p><strong>Breakfast:</strong> {day.meals.breakfast}</p>
                    <p><strong>Lunch:</strong> {day.meals.lunch}</p>
                    <p><strong>Dinner:</strong> {day.meals.dinner}</p>
                  </div>
                )}
                
                {/* Accommodation */}
                {day.accommodation && (
                  <div className="activity-section">
                    <h4>🏨 Accommodation</h4>
                    <p><strong>{day.accommodation.name}</strong></p>
                    <p>📍 {day.accommodation.location} | ⭐ {day.accommodation.rating}/5</p>
                    <p>💰 ${day.accommodation.pricePerNight}/night</p>
                  </div>
                )}
                
                {/* Tips */}
                {day.tips && day.tips.length > 0 && (
                  <div className="day-tips">
                    <h4>💡 Tips for this day</h4>
                    <ul>
                      {day.tips.map((tip, idx) => (
                        <li key={idx}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
            
            {/* General Tips and Packing */}
            {tripData && (
              <>
                {tripData.tips && tripData.tips.length > 0 && (
                  <div className="daily-item">
                    <h3>🎒 Travel Tips</h3>
                    <ul>
                      {tripData.tips.map((tip, idx) => (
                        <li key={idx}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                )}
                
                {tripData.packing && tripData.packing.length > 0 && (
                  <div className="daily-item">
                    <h3>🎒 Packing List</h3>
                    <ul>
                      {tripData.packing.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </>
        ) : (
          <p className="no-data">No itinerary data available. Please generate a new trip plan.</p>
        )}
      </div>
    </div>
  );
}
