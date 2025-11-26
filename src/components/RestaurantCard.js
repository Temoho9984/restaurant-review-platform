import React from 'react';
import { Link } from 'react-router-dom';

const RestaurantCard = ({ restaurant }) => {
  const cardStyle = {
    background: 'white',
    borderRadius: '15px',
    overflow: 'hidden',
    boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    height: '100%'
  };

  const imageStyle = {
    width: '100%',
    height: '200px',
    objectFit: 'cover'
  };

  const ratingStyle = {
    color: '#f39c12',
    fontWeight: 'bold'
  };

  return (
    <div 
      className="col-md-4 mb-4"
      style={{ 
        padding: '10px'
      }}
    >
      <div 
        style={cardStyle}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-5px)';
          e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.2)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        }}
      >
        <img 
          src={restaurant.image} 
          alt={restaurant.name}
          style={imageStyle}
        />
        <div style={{ padding: '20px' }}>
          <h5 style={{ 
            marginBottom: '10px', 
            color: '#2c3e50',
            fontWeight: 'bold'
          }}>
            {restaurant.name}
          </h5>
          <p style={{ 
            color: '#7f8c8d', 
            marginBottom: '10px',
            fontSize: '0.9rem'
          }}>
            {restaurant.cuisine}
          </p>
          <p style={{ 
            color: '#34495e', 
            marginBottom: '15px',
            fontSize: '0.85rem'
          }}>
            {restaurant.address}
          </p>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center'
          }}>
            <span style={ratingStyle}>
              ⭐ {restaurant.rating}/5
            </span>
            <Link 
              to={`/restaurant/${restaurant.id}`}
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                padding: '8px 15px',
                borderRadius: '20px',
                textDecoration: 'none',
                fontSize: '0.9rem'
              }}
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;