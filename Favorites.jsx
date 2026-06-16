import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import TripCard from '../components/TripCard';
import { useFavorites } from '../context/FavoritesContext';
import '../styles/favorites.css';

export default function Favorites() {
  const navigate = useNavigate();
  const { favorites, removeFavorite } = useFavorites();

  return (
    <div className="favorites-page">
      <Navbar />
      <div className="favorites-container">
        <h1>❤️ My Favorites</h1>
        
        {favorites.length > 0 ? (
          <>
            <p className="favorites-count">{favorites.length} saved trips</p>
            <div className="favorites-grid">
              {favorites.map(trip => (
                <div key={trip.id} className="favorite-item">
                  <TripCard trip={trip} onSelectTrip={() => navigate('/planner')} />
                  <button
                    className="remove-favorite-button"
                    onClick={() => {
                      removeFavorite(trip.id);
                    }}
                  >
                    Remove from Favorites
                  </button>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="empty-favorites">
            <h2>No favorites yet</h2>
            <p>Save your favorite trips to view them here!</p>
            <button
              className="browse-button"
              onClick={() => navigate('/')}
            >
              Browse Trips
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
