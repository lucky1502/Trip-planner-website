import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import PlaceCard from '../components/PlaceCard';
import '../styles/home.css';

export default function Home() {
  const navigate = useNavigate();

  const popularPlaces = [
    {
      id: 1,
      name: 'Paris',
      description: 'The City of Light',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=300&h=200&fit=crop'
    },
    {
      id: 2,
      name: 'Tokyo',
      description: 'Modern meets Traditional',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1540959375944-7049f642e9a0?w=300&h=200&fit=crop'
    },
    {
      id: 3,
      name: 'New York',
      description: 'The City That Never Sleeps',
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=300&h=200&fit=crop'
    }
  ];

  const handleStartPlanning = () => {
    navigate('/planner');
  };

  const handlePlaceClick = (place) => {
    navigate('/planner', { state: { destination: place.name } });
  };

  return (
    <div className="home">
      <Navbar />
      <div className="home-hero">
        <h1>Welcome to Trip Planner</h1>
        <p>Plan your perfect trip with ease</p>
        <button className="cta-button" onClick={handleStartPlanning}>
          Start Planning
        </button>
      </div>
      <div className="popular-places">
        <h2>Popular Destinations</h2>
        <div className="places-grid">
          {popularPlaces.map(place => (
            <div key={place.id} onClick={() => handlePlaceClick(place)}>
              <PlaceCard place={place} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
