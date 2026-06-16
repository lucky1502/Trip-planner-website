import React from 'react';
import '../styles/components.css';

export default function AccommodationCard({ accommodation }) {
  return (
    <div className="accommodation-card">
      <div className="accommodation-image">
        <img src={accommodation.image} alt={accommodation.name} />
        <span className="accommodation-type">{accommodation.type}</span>
      </div>
      
      <div className="accommodation-info">
        <h4>{accommodation.name}</h4>
        
        <div className="accommodation-rating">
          <span className="stars">{'⭐'.repeat(Math.floor(accommodation.rating))}</span>
          <span className="rating-value">{accommodation.rating}/5</span>
        </div>
        
        <p className="accommodation-location">📍 {accommodation.location}</p>
        
        <div className="accommodation-amenities">
          {accommodation.amenities?.slice(0, 3).map((amenity, index) => (
            <span key={index} className="amenity">{amenity}</span>
          ))}
        </div>
        
        <div className="accommodation-footer">
          <div className="price">
            <span className="currency">USD</span>
            <span className="amount">${accommodation.pricePerNight}</span>
            <span className="per-night">/night</span>
          </div>
          <button className="book-button">Book Now</button>
        </div>
      </div>
    </div>
  );
}
