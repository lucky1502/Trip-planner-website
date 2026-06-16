import React from 'react';
import '../styles/result.css';

export default function Timeline({ itinerary }) {
  return (
    <div className="timeline">
      <h2>Trip Timeline</h2>
      {itinerary && itinerary.map((day, index) => (
        <div key={index} className="timeline-item">
          <div className="timeline-marker">Day {index + 1}</div>
          <div className="timeline-content">
            <h4>{day.date}</h4>
            <p>{day.activities}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
