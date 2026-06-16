import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/home.css';

export default function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          ✈️ Trip Planner
        </Link>
        <ul className="navbar-menu">
          <li>
            <Link to="/" className={`nav-link ${isActive('/')}`}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/planner" className={`nav-link ${isActive('/planner')}`}>
              Plan Trip
            </Link>
          </li>
          <li>
            <Link to="/results" className={`nav-link ${isActive('/results')}`}>
              Results
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
