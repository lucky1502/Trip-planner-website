import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { useBooking } from '../context/BookingContext';
import '../styles/bookingHistory.css';

export default function BookingHistory() {
  const { bookings, cancelBooking } = useBooking();
  const [filter, setFilter] = useState('all');

  const filteredBookings = filter === 'all' 
    ? bookings 
    : bookings.filter(b => b.status === filter);

  const getStatusColor = (status) => {
    switch(status) {
      case 'confirmed': return '#27ae60';
      case 'pending': return '#f39c12';
      case 'cancelled': return '#e74c3c';
      case 'completed': return '#3498db';
      default: return '#666';
    }
  };

  return (
    <div className="booking-history-page">
      <Navbar />
      <div className="booking-history-container">
        <h1>📋 Booking History</h1>

        <div className="filter-tabs">
          <button
            className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All ({bookings.length})
          </button>
          <button
            className={`filter-tab ${filter === 'confirmed' ? 'active' : ''}`}
            onClick={() => setFilter('confirmed')}
          >
            Confirmed
          </button>
          <button
            className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
          <button
            className={`filter-tab ${filter === 'cancelled' ? 'active' : ''}`}
            onClick={() => setFilter('cancelled')}
          >
            Cancelled
          </button>
        </div>

        {filteredBookings.length > 0 ? (
          <div className="bookings-list">
            {filteredBookings.map(booking => (
              <div key={booking.id} className="booking-card">
                <div className="booking-header">
                  <h3>{booking.destination || 'Trip'}</h3>
                  <span
                    className="booking-status"
                    style={{ backgroundColor: getStatusColor(booking.status) }}
                  >
                    {booking.status.toUpperCase()}
                  </span>
                </div>
                
                <div className="booking-details">
                  <div className="detail-item">
                    <label>Booking ID:</label>
                    <span>{booking.id}</span>
                  </div>
                  <div className="detail-item">
                    <label>Dates:</label>
                    <span>{booking.startDate} to {booking.endDate}</span>
                  </div>
                  <div className="detail-item">
                    <label>Guests:</label>
                    <span>{booking.guests}</span>
                  </div>
                  <div className="detail-item">
                    <label>Total Price:</label>
                    <span>${booking.totalPrice || 0}</span>
                  </div>
                  <div className="detail-item">
                    <label>Booked On:</label>
                    <span>{new Date(booking.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="booking-actions">
                  {booking.status === 'confirmed' && (
                    <button
                      className="cancel-booking-button"
                      onClick={() => {
                        if (window.confirm('Are you sure you want to cancel this booking?')) {
                          cancelBooking(booking.id);
                        }
                      }}
                    >
                      Cancel Booking
                    </button>
                  )}
                  {booking.status === 'completed' && (
                    <button className="review-button">
                      Leave a Review
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-bookings">
            <h2>No bookings found</h2>
            <p>You don't have any {filter === 'all' ? '' : filter} bookings yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
