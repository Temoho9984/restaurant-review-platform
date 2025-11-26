import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Profile = ({ user }) => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: user?.bio || 'Food enthusiast who loves exploring new restaurants!',
    favoriteCuisine: user?.favoriteCuisine || ''
  });

  const pageStyle = {
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '15px',
    padding: '30px',
    boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
    maxWidth: '600px',
    margin: '0 auto'
  };

  const avatarStyle = {
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '4px solid #667eea',
    marginBottom: '20px'
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would save to backend here
    alert('Profile updated successfully!');
  };

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="container">
      <div style={pageStyle}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <img 
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80" 
            alt="Profile" 
            style={avatarStyle}
          />
          <h2 style={{ color: '#2c3e50', marginBottom: '10px' }}>{user.name}</h2>
          <p style={{ color: '#7f8c8d' }}>Food Reviewer</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', color: '#2c3e50', fontWeight: '500' }}>
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={profile.name}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '8px',
                border: '2px solid #ecf0f1',
                fontSize: '1rem'
              }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', color: '#2c3e50', fontWeight: '500' }}>
              Email
            </label>
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '8px',
                border: '2px solid #ecf0f1',
                fontSize: '1rem'
              }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', color: '#2c3e50', fontWeight: '500' }}>
              Bio
            </label>
            <textarea
              name="bio"
              value={profile.bio}
              onChange={handleChange}
              rows="4"
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '8px',
                border: '2px solid #ecf0f1',
                resize: 'vertical',
                fontSize: '1rem'
              }}
            />
          </div>

          <div style={{ marginBottom: '30px' }}>
            <label style={{ display: 'block', marginBottom: '5px', color: '#2c3e50', fontWeight: '500' }}>
              Favorite Cuisine
            </label>
            <select
              name="favoriteCuisine"
              value={profile.favoriteCuisine}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: '8px',
                border: '2px solid #ecf0f1',
                fontSize: '1rem'
              }}
            >
              <option value="">Select your favorite cuisine</option>
              <option value="Italian">Italian</option>
              <option value="Japanese">Japanese</option>
              <option value="Mexican">Mexican</option>
              <option value="American">American</option>
              <option value="Chinese">Chinese</option>
              <option value="Indian">Indian</option>
              <option value="Thai">Thai</option>
              <option value="French">French</option>
            </select>
          </div>

          <button
            type="submit"
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '25px',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: 'bold',
              width: '100%'
            }}
          >
            Update Profile
          </button>
        </form>

        <div style={{ 
          marginTop: '30px', 
          padding: '20px', 
          background: '#f8f9fa', 
          borderRadius: '10px',
          textAlign: 'center'
        }}>
          <h5 style={{ color: '#2c3e50', marginBottom: '15px' }}>Review Stats</h5>
          <div style={{ display: 'flex', justifyContent: 'space-around' }}>
            <div>
              <div style={{ fontSize: '1.5rem', color: '#e74c3c', fontWeight: 'bold' }}>12</div>
              <div style={{ color: '#7f8c8d', fontSize: '0.8rem' }}>Reviews</div>
            </div>
            <div>
              <div style={{ fontSize: '1.5rem', color: '#27ae60', fontWeight: 'bold' }}>4.2</div>
              <div style={{ color: '#7f8c8d', fontSize: '0.8rem' }}>Avg Rating</div>
            </div>
            <div>
              <div style={{ fontSize: '1.5rem', color: '#3498db', fontWeight: 'bold' }}>8</div>
              <div style={{ color: '#7f8c8d', fontSize: '0.8rem' }}>Restaurants</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;