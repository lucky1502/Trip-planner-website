import React from 'react';
import '../styles/components.css';

export default function ReviewSection({ reviews }) {
  return (
    <div className="review-section">
      <h3>Reviews ({reviews?.length || 0})</h3>
      
      {reviews && reviews.length > 0 ? (
        <div className="reviews-list">
          {reviews.map((review, index) => (
            <div key={index} className="review-item">
              <div className="review-header">
                <div className="reviewer-info">
                  <h4>{review.name}</h4>
                  <span className="review-date">{review.date}</span>
                </div>
                <div className="review-rating">
                  <span className="stars">
                    {'⭐'.repeat(review.rating)}
                  </span>
                  <span className="rating-number">{review.rating}/5</span>
                </div>
              </div>
              <p className="review-text">{review.comment}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="no-reviews">No reviews yet. Be the first to review!</p>
      )}
    </div>
  );
}
