import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ActivityCard from '../components/ActivityCard';
import AccommodationCard from '../components/AccommodationCard';
import ReviewSection from '../components/ReviewSection';
import BookingModal from '../components/BookingModal';
import { destinations } from '../data/mockData';
import { useFavorites } from '../context/FavoritesContext';
import '../styles/destinationDetail.css';

export default function DestinationDetail() {
  const { id } = useParams();
  const destination = destinations.find(d => d.id === parseInt(id)) || destinations[0];
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const [showBooking, setShowBooking] = useState(false);
  const [selectedAccommodation, setSelectedAccommodation] = useState(null);

  const handleFavorite = () => {
    if (isFavorite(destination.id)) {
      removeFavorite(destination.id);
    } else {
      addFavorite(destination);
    }
  };

  return (
    <div className="destination-detail-page">
      <Navbar />
      <div className="destination-detail-container">
        {/* Hero Section */}
        <div className="hero-section">
          <img src={destination.image} alt={destination.name} className="hero-image" />
          <div className="hero-overlay">
            <div className="hero-content">
              <h1>{destination.name}</h1>
              <p className="location">{destination.country}</p>
              <button
                className={`favorite-button ${isFavorite(destination.id) ? 'active' : ''}`}
                onClick={handleFavorite}
              >
                {isFavorite(destination.id) ? '❤️ Saved' : '🤍 Save'}
              </button>
            </div>
          </div>
        </div>

        {/* Overview */}
        <div className="overview-section">
          <div className="overview-card">
            <h3>⭐ {destination.rating}/5</h3>
            <p>{destination.reviews} reviews</p>
          </div>
          <div className="overview-card">
            <h3>${destination.price}</h3>
            <p>Starting price</p>
          </div>
          <div className="overview-card">
            <h3>{destination.duration} Days</h3>
            <p>Average duration</p>
          </div>
        </div>

        {/* Description */}
        <div className="description-section">
          <h2>About {destination.name}</h2>
          <p>{destination.description}</p>
          
          <h3>Highlights</h3>
          <ul className="highlights-list">
            {destination.highlights.map((highlight, index) => (
              <li key={index}>✓ {highlight}</li>
            ))}
          </ul>
        </div>

        {/* Attractions */}
        <div className="attractions-section">
          <h2>🎯 Top Attractions</h2>
          <div className="attractions-grid">
            {destination.attractions && destination.attractions.map(activity => (
              <ActivityCard
                key={activity.id}
                activity={activity}
                onBook={() => setShowBooking(true)}
              />
            ))}
          </div>
        </div>

        {/* Accommodations */}
        <div className="accommodations-section">
          <h2>🏨 Accommodations</h2>
          <div className="accommodations-grid">
            {destination.accommodations && destination.accommodations.map(accommodation => (
              <div key={accommodation.id} onClick={() => setSelectedAccommodation(accommodation)}>
                <AccommodationCard accommodation={accommodation} />
              </div>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div className="reviews-section">
          {destination.reviews && destination.reviews.length > 0 && (
            <ReviewSection reviews={destination.reviews} />
          )}
        </div>

        {/* Booking Modal */}
        {showBooking && (
          <BookingModal
            place={destination}
            onClose={() => setShowBooking(false)}
            onConfirm={(data) => {
              console.log('Booking confirmed:', data);
              setShowBooking(false);
            }}
          />
        )}
      </div>
    </div>
  );
}
