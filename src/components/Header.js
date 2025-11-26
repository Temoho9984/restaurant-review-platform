import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = ({ user, onLogout }) => {
  const location = useLocation();

  const headerStyle = {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  };

  const navLinkStyle = {
    color: 'white',
    textDecoration: 'none',
    padding: '10px 15px',
    borderRadius: '5px',
    transition: 'all 0.3s ease',
    fontWeight: '500'
  };

  const activeNavLinkStyle = {
    ...navLinkStyle,
    backgroundColor: 'rgba(255,255,255,0.2)'
  };

  return (
    <nav style={headerStyle} className="navbar navbar-expand-lg">
      <div className="container">
        <Link 
          className="navbar-brand fw-bold" 
          to="/" 
          style={{ color: 'white', fontSize: '1.5rem' }}
        >
          🍽️ DineReview
        </Link>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
          style={{ border: '1px solid white' }}
        >
          <span style={{ color: 'white' }}>☰</span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link 
                to="/" 
                style={location.pathname === '/' ? activeNavLinkStyle : navLinkStyle}
                className="nav-link"
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/restaurants" 
                style={location.pathname === '/restaurants' ? activeNavLinkStyle : navLinkStyle}
                className="nav-link"
              >
                Restaurants
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/about" 
                style={location.pathname === '/about' ? activeNavLinkStyle : navLinkStyle}
                className="nav-link"
              >
                About
              </Link>
            </li>
            {user && (
              <>
                <li className="nav-item">
                  <Link 
                    to="/reviews" 
                    style={location.pathname === '/reviews' ? activeNavLinkStyle : navLinkStyle}
                    className="nav-link"
                  >
                    My Reviews
                  </Link>
                </li>
                <li className="nav-item">
                  <Link 
                    to="/add-restaurant" 
                    style={location.pathname === '/add-restaurant' ? activeNavLinkStyle : navLinkStyle}
                    className="nav-link"
                  >
                    Add Restaurant
                  </Link>
                </li>
                <li className="nav-item">
                  <Link 
                    to="/profile" 
                    style={location.pathname === '/profile' ? activeNavLinkStyle : navLinkStyle}
                    className="nav-link"
                  >
                    Profile
                  </Link>
                </li>
              </>
            )}
          </ul>
          
          <div className="navbar-nav">
            {user ? (
              <div className="d-flex align-items-center">
                <span style={{ color: 'white', marginRight: '15px' }}>
                  Welcome, {user.name}!
                </span>
                <button 
                  onClick={onLogout}
                  style={{
                    background: 'rgba(255,255,255,0.2)',
                    border: '1px solid white',
                    color: 'white',
                    padding: '5px 15px',
                    borderRadius: '5px',
                    cursor: 'pointer'
                  }}
                >
                  Logout
                </button>
              </div>
            ) : (
              <div>
                <Link 
                  to="/register" 
                  style={location.pathname === '/register' ? activeNavLinkStyle : navLinkStyle}
                  className="nav-link d-inline-block"
                >
                  Register
                </Link>
                <Link 
                  to="/login" 
                  style={location.pathname === '/login' ? activeNavLinkStyle : navLinkStyle}
                  className="nav-link d-inline-block"
                >
                  Login
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;