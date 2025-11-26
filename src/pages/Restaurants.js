import React, { useState } from 'react';
import RestaurantCard from '../components/RestaurantCard';

const Restaurants = ({ restaurants }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('');

  const pageStyle = {
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '15px',
    padding: '30px',
    boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
  };

  const searchStyle = {
    background: 'white',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    marginBottom: '30px'
  };

  const cuisines = [...new Set(restaurants.map(r => r.cuisine))];

  const filteredRestaurants = restaurants.filter(restaurant => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         restaurant.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCuisine = selectedCuisine ? restaurant.cuisine === selectedCuisine : true;
    
    return matchesSearch && matchesCuisine;
  });

  return (
    <div className="container">
      <div style={pageStyle}>
        <h1 style={{ 
          textAlign: 'center', 
          marginBottom: '30px',
          color: '#2c3e50',
          fontWeight: 'bold'
        }}>
          Discover Amazing Restaurants
        </h1>

        {/* Search and Filter Section */}
        <div style={searchStyle}>
          <div className="row">
            <div className="col-md-8">
              <input
                type="text"
                className="form-control"
                placeholder="Search restaurants by name or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  border: '2px solid #ecf0f1'
                }}
              />
            </div>
            <div className="col-md-4">
              <select
                className="form-select"
                value={selectedCuisine}
                onChange={(e) => setSelectedCuisine(e.target.value)}
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  border: '2px solid #ecf0f1'
                }}
              >
                <option value="">All Cuisines</option>
                {cuisines.map(cuisine => (
                  <option key={cuisine} value={cuisine}>{cuisine}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div style={{ marginBottom: '20px' }}>
          <p style={{ color: '#7f8c8d' }}>
            Found {filteredRestaurants.length} restaurant{filteredRestaurants.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Restaurant Grid */}
        <div className="row">
          {filteredRestaurants.length > 0 ? (
            filteredRestaurants.map(restaurant => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))
          ) : (
            <div className="col-12 text-center">
              <div style={{ 
                padding: '50px', 
                color: '#7f8c8d',
                background: 'rgba(236, 240, 241, 0.5)',
                borderRadius: '10px'
              }}>
                <h3>No restaurants found</h3>
                <p>Try adjusting your search criteria</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Restaurants;