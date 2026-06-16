import React, { useState } from 'react';
import '../styles/components.css';

export default function FilterPanel({ onFilterChange }) {
  const [filters, setFilters] = useState({
    minBudget: 0,
    maxBudget: 10000,
    duration: 'all',
    rating: 0,
    category: 'all'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedFilters = {
      ...filters,
      [name]: name === 'minBudget' || name === 'maxBudget' || name === 'rating' ? parseInt(value) : value
    };
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };

  return (
    <div className="filter-panel">
      <h3>Filter Trips</h3>
      
      <div className="filter-group">
        <label>Budget Range</label>
        <div className="budget-inputs">
          <input
            type="number"
            name="minBudget"
            value={filters.minBudget}
            onChange={handleChange}
            placeholder="Min"
            className="filter-input"
          />
          <span>-</span>
          <input
            type="number"
            name="maxBudget"
            value={filters.maxBudget}
            onChange={handleChange}
            placeholder="Max"
            className="filter-input"
          />
        </div>
      </div>

      <div className="filter-group">
        <label htmlFor="duration">Duration</label>
        <select
          id="duration"
          name="duration"
          value={filters.duration}
          onChange={handleChange}
          className="filter-select"
        >
          <option value="all">All</option>
          <option value="weekend">Weekend (1-3 days)</option>
          <option value="week">One Week (4-7 days)</option>
          <option value="twoweeks">Two Weeks (8-14 days)</option>
          <option value="long">Long Trip (15+ days)</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="rating">Minimum Rating</label>
        <select
          id="rating"
          name="rating"
          value={filters.rating}
          onChange={handleChange}
          className="filter-select"
        >
          <option value={0}>Any</option>
          <option value={3}>3+ Stars</option>
          <option value={4}>4+ Stars</option>
          <option value={4.5}>4.5+ Stars</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="category">Category</label>
        <select
          id="category"
          name="category"
          value={filters.category}
          onChange={handleChange}
          className="filter-select"
        >
          <option value="all">All Categories</option>
          <option value="beach">Beach</option>
          <option value="mountain">Mountain</option>
          <option value="city">City</option>
          <option value="cultural">Cultural</option>
          <option value="adventure">Adventure</option>
        </select>
      </div>
    </div>
  );
}
