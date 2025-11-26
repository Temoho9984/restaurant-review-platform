import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddRestaurant = ({ onAddRestaurant, user }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    cuisine: '',
    address: '',
    description: '',
    image: ''
  });

  // Hardcoded cuisines as required
  const cuisines = [
    'Italian', 'Japanese', 'Mexican', 'American', 'Chinese',
    'Indian', 'Thai', 'French', 'Mediterranean', 'Korean',
    'Vietnamese', 'Spanish', 'Greek', 'Lebanese', 'Turkish',
    'Brazilian', 'Peruvian', 'Ethiopian', 'Moroccan', 'Caribbean'
  ];

  const pageStyle = {
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '15px',
    padding: '30px',
    boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
    maxWidth: '600px',
    margin: '0 auto'
  };

  const inputStyle = {
    width: '100%',
    padding: '12px',
    marginBottom: '20px',
    borderRadius: '8px',
    border: '2px solid #ecf0f1',
    fontSize: '1rem',
    transition: 'border-color 0.3s ease'
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newRestaurant = {
      ...formData,
      id: Date.now().toString(),
      rating: 0,
      addedBy: user.name,
      createdAt: new Date().toISOString()
    };

    try {
      // In a real app, you would send to backend
      const response = await fetch('http://localhost:5000/api/restaurants', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newRestaurant),
      });

      if (response.ok) {
        onAddRestaurant(newRestaurant);
        alert('Restaurant added successfully!');
        navigate('/restaurants');
      }
    } catch (error) {
      console.error('Error adding restaurant:', error);
      // Fallback: Add locally if backend fails
      onAddRestaurant(newRestaurant);
      alert('Restaurant added successfully!');
      navigate('/restaurants');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="container">
      <div style={pageStyle}>
        <h1 style={{ 
          textAlign: 'center', 
          marginBottom: '30px',
          color: '#2c3e50',
          fontWeight: 'bold'
        }}>
          Add New Restaurant
        </h1>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', color: '#2c3e50', fontWeight: '500' }}>
              Restaurant Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              style={inputStyle}
              placeholder="Enter restaurant name"
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#ecf0f1'}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', color: '#2c3e50', fontWeight: '500' }}>
              Cuisine Type *
            </label>
            <select
              name="cuisine"
              value={formData.cuisine}
              onChange={handleChange}
              required
              style={inputStyle}
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#ecf0f1'}
            >
              <option value="">Select Cuisine</option>
              {cuisines.map(cuisine => (
                <option key={cuisine} value={cuisine}>{cuisine}</option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', color: '#2c3e50', fontWeight: '500' }}>
              Address *
            </label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              style={inputStyle}
              placeholder="Enter full address"
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#ecf0f1'}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', color: '#2c3e50', fontWeight: '500' }}>
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="4"
              style={{
                ...inputStyle,
                resize: 'vertical'
              }}
              placeholder="Describe the restaurant, menu highlights, ambiance..."
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#ecf0f1'}
            />
          </div>

          <div style={{ marginBottom: '25px' }}>
            <label style={{ display: 'block', marginBottom: '8px', color: '#2c3e50', fontWeight: '500' }}>
              Restaurant Image URL
            </label>
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              style={inputStyle}
              placeholder="https://example.com/restaurant-image.jpg"
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#ecf0f1'}
            />
            <small style={{ color: '#7f8c8d', fontSize: '0.8rem' }}>
              Provide a direct image URL. If empty, a default image will be used.
            </small>
          </div>

          <button
            type="submit"
            style={{
              background: 'linear-gradient(135deg, #27ae60 0%, #2ecc71 100%)',
              color: 'white',
              border: 'none',
              padding: '12px 30px',
              borderRadius: '25px',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: 'bold',
              width: '100%',
              marginBottom: '15px'
            }}
          >
            Add Restaurant
          </button>

          <button
            type="button"
            onClick={() => navigate('/restaurants')}
            style={{
              background: 'transparent',
              color: '#7f8c8d',
              border: '2px solid #7f8c8d',
              padding: '10px 30px',
              borderRadius: '25px',
              cursor: 'pointer',
              fontSize: '1rem',
              width: '100%'
            }}
          >
            Cancel
          </button>
        </form>

        {/* Preview Section */}
        {formData.name && (
          <div style={{ 
            marginTop: '30px', 
            padding: '20px', 
            background: '#f8f9fa', 
            borderRadius: '10px'
          }}>
            <h5 style={{ color: '#2c3e50', marginBottom: '15px' }}>Preview</h5>
            <div style={{ 
              background: 'white', 
              padding: '15px', 
              borderRadius: '8px',
              border: '1px solid #ecf0f1'
            }}>
              <h6 style={{ color: '#2c3e50', margin: '0 0 10px 0' }}>{formData.name}</h6>
              <p style={{ color: '#7f8c8d', margin: '0 0 5px 0', fontSize: '0.9rem' }}>
                {formData.cuisine} • {formData.address}
              </p>
              <p style={{ color: '#34495e', margin: 0, fontSize: '0.8rem' }}>
                {formData.description}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddRestaurant;