import React from 'react';
import { Link } from 'react-router-dom';
import RestaurantCard from '../components/RestaurantCard';

const Home = ({ restaurants, user }) => {
  const heroStyle = {
    backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    color: 'white',
    padding: '100px 0',
    textAlign: 'center',
    borderRadius: '15px',
    marginBottom: '50px'
  };

  const sectionStyle = {
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '15px',
    padding: '30px',
    marginBottom: '30px',
    boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
  };

  const featuredRestaurants = restaurants.slice(0, 3);

  return (
    <div className="container">
      {/* Hero Section */}
      <section style={heroStyle}>
        <div className="row justify-content-center">
          <div className="col-md-8">
            <h1 style={{ 
              fontSize: '3rem', 
              marginBottom: '20px',
              fontWeight: 'bold'
            }}>
              Welcome to DineReview
            </h1>
            <p style={{ 
              fontSize: '1.2rem', 
              marginBottom: '30px',
              opacity: '0.9'
            }}>
              Discover the best restaurants in your area and share your culinary experiences
            </p>
            {user ? (
              <div>
                <Link 
                  to="/restaurants" 
                  style={{
                    background: 'linear-gradient(135deg, #f39c12 0%, #e74c3c 100%)',
                    color: 'white',
                    padding: '12px 30px',
                    borderRadius: '25px',
                    textDecoration: 'none',
                    fontSize: '1.1rem',
                    fontWeight: 'bold',
                    display: 'inline-block',
                    marginRight: '15px'
                  }}
                >
                  Explore Restaurants
                </Link>
                <Link 
                  to="/add-restaurant" 
                  style={{
                    background: 'linear-gradient(135deg, #27ae60 0%, #2ecc71 100%)',
                    color: 'white',
                    padding: '12px 30px',
                    borderRadius: '25px',
                    textDecoration: 'none',
                    fontSize: '1.1rem',
                    fontWeight: 'bold',
                    display: 'inline-block'
                  }}
                >
                  Add Restaurant
                </Link>
              </div>
            ) : (
              <div>
                <Link 
                  to="/register" 
                  style={{
                    background: 'linear-gradient(135deg, #f39c12 0%, #e74c3c 100%)',
                    color: 'white',
                    padding: '12px 30px',
                    borderRadius: '25px',
                    textDecoration: 'none',
                    fontSize: '1.1rem',
                    fontWeight: 'bold',
                    display: 'inline-block',
                    marginRight: '15px'
                  }}
                >
                  Get Started
                </Link>
                <Link 
                  to="/about" 
                  style={{
                    background: 'transparent',
                    color: 'white',
                    border: '2px solid white',
                    padding: '10px 25px',
                    borderRadius: '25px',
                    textDecoration: 'none',
                    fontSize: '1.1rem',
                    fontWeight: 'bold',
                    display: 'inline-block'
                  }}
                >
                  Learn More
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={sectionStyle}>
        <div className="row text-center">
          <div className="col-md-4">
            <div style={{ fontSize: '3rem', marginBottom: '15px' }}>🍴</div>
            <h4 style={{ color: '#2c3e50' }}>Discover Restaurants</h4>
            <p style={{ color: '#7f8c8d' }}>
              Explore a wide variety of restaurants with detailed information and photos
            </p>
          </div>
          <div className="col-md-4">
            <div style={{ fontSize: '3rem', marginBottom: '15px' }}>⭐</div>
            <h4 style={{ color: '#2c3e50' }}>Share Reviews</h4>
            <p style={{ color: '#7f8c8d' }}>
              Rate and review your dining experiences to help others make better choices
            </p>
          </div>
          <div className="col-md-4">
            <div style={{ fontSize: '3rem', marginBottom: '15px' }}>👥</div>
            <h4 style={{ color: '#2c3e50' }}>Join Community</h4>
            <p style={{ color: '#7f8c8d' }}>
              Connect with other food enthusiasts and share your passion for great food
            </p>
          </div>
        </div>
      </section>

      {/* Featured Restaurants */}
      {featuredRestaurants.length > 0 && (
        <section style={sectionStyle}>
          <h2 style={{ 
            textAlign: 'center', 
            marginBottom: '30px',
            color: '#2c3e50'
          }}>
            Featured Restaurants
          </h2>
          <div className="row">
            {featuredRestaurants.map(restaurant => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
          <div className="text-center mt-4">
            <Link 
              to="/restaurants" 
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                padding: '10px 25px',
                borderRadius: '20px',
                textDecoration: 'none'
              }}
            >
              View All Restaurants
            </Link>
          </div>
        </section>
      )}

      {/* Call to Action for Non-Logged Users */}
      {!user && (
        <section style={sectionStyle}>
          <div className="row align-items-center">
            <div className="col-md-8">
              <h3 style={{ color: '#2c3e50', marginBottom: '15px' }}>
                Ready to Start Reviewing?
              </h3>
              <p style={{ color: '#7f8c8d', marginBottom: '20px' }}>
                Join our community of food lovers today! Create an account to start reviewing restaurants, 
                sharing your experiences, and discovering new culinary adventures.
              </p>
            </div>
            <div className="col-md-4 text-center">
              <Link 
                to="/register" 
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  padding: '12px 30px',
                  borderRadius: '25px',
                  textDecoration: 'none',
                  fontSize: '1.1rem',
                  fontWeight: 'bold',
                  display: 'inline-block'
                }}
              >
                Sign Up Free
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;