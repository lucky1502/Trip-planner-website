import React from 'react';
import '../styles/components.css';

export default function ActivityCard({ activity, onBook }) {
  return (
    <div className="activity-card">
      <div className="activity-image">
        <img src={activity.image} alt={activity.name} />
        <span className="activity-difficulty">{activity.difficulty}</span>
      </div>
      
      <div className="activity-content">
        <h4>{activity.name}</h4>
        
        <p className="activity-description">{activity.description}</p>
        
        <div className="activity-meta">
          <span className="duration">⏱️ {activity.duration}</span>
          <span className="participants">👥 {activity.maxParticipants} max</span>
        </div>
        
        <div className="activity-rating">
          <span className="stars">{'⭐'.repeat(Math.floor(activity.rating))}</span>
          <span className="rating-value">({activity.reviews} reviews)</span>
        </div>
        
        <div className="activity-footer">
          <div className="price">${activity.price} per person</div>
          <button className="activity-button" onClick={() => onBook(activity)}>
            Add to Itinerary
          </button>
        </div>
      </div>
    </div>
  );
}
