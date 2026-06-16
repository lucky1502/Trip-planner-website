import React from 'react';
import '../styles/components.css';

export default function TripCard({ trip, onSelectTrip }) {
  return (
    <div className="trip-card" onClick={() => onSelectTrip(trip)}>
      <div className="trip-image">
        <img src={trip.image} alt={trip.destination} />
        <div className="trip-overlay">
          <p className="trip-price">${trip.price}</p>
        </div>
      </div>
      
      <div className="trip-info">
        <h3>{trip.destination}</h3>
        
        <div className="trip-details">
          <span className="trip-duration">📅 {trip.duration} days</span>
          <span className="trip-rating">⭐ {trip.rating}/5</span>
        </div>
        
        <p className="trip-description">{trip.description}</p>
        
        <div className="trip-highlights">
          {trip.highlights?.map((highlight, index) => (
            <span key={index} className="highlight">✓ {highlight}</span>
          ))}
        </div>
        
        <button className="view-details-button">View Details</button>
      </div>
    </div>
  );
}
