import React from 'react';
import '../styles/home.css';

export default function PlaceCard({ place }) {
  const placeEmojis = {
    'Paris': '🗼',
    'Tokyo': '🗾',
    'New York': '🗽',
    'Bali': '🏝️',
    'London': '🇬🇧',
    'Dubai': '🌆'
  };

  const placeColors = {
    'Paris': '#E8D4F8',
    'Tokyo': '#FFE4E1',
    'New York': '#E0F2F7',
    'Bali': '#E8F8F5',
    'London': '#F0E4D9',
    'Dubai': '#FFF5E6'
  };

  const emoji = placeEmojis[place.name] || '✈️';
  const bgColor = placeColors[place.name] || '#F0F0F0';

  return (
    <div className="place-card">
      <div 
        className="place-image-placeholder"
        style={{ backgroundColor: bgColor }}
      >
        <span className="place-emoji">{emoji}</span>
      </div>
      <h3 className="place-name">{place.name}</h3>
      <p className="place-description">{place.description}</p>
      <p className="place-rating">Rating: {place.rating} ⭐</p>
    </div>
  );
}
