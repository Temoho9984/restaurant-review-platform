import React from 'react';

const Footer = () => {
  const footerStyle = {
    background: 'linear-gradient(135deg, #2c3e50 0%, #3498db 100%)',
    color: 'white',
    padding: '30px 0',
    marginTop: 'auto'
  };

  const linkStyle = {
    color: '#ecf0f1',
    textDecoration: 'none',
    transition: 'color 0.3s ease'
  };

  return (
    <footer style={footerStyle}>
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <h5 style={{ color: '#f39c12', marginBottom: '20px' }}>🍽️ DineReview</h5>
            <p style={{ lineHeight: '1.6' }}>
              Discover the best restaurants and share your dining experiences with our community of food lovers.
            </p>
          </div>
          
          <div className="col-md-4">
            <h5 style={{ marginBottom: '20px' }}>Quick Links</h5>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '10px' }}>
                <a href="/restaurants" style={linkStyle}>Browse Restaurants</a>
              </li>
              <li style={{ marginBottom: '10px' }}>
                <a href="/about" style={linkStyle}>About Us</a>
              </li>
              <li style={{ marginBottom: '10px' }}>
                <a href="/contact" style={linkStyle}>Contact</a>
              </li>
            </ul>
          </div>
          
          <div className="col-md-4">
            <h5 style={{ marginBottom: '20px' }}>Connect With Us</h5>
            <div style={{ display: 'flex', gap: '15px' }}>
              <a href="#" style={linkStyle}>📘 Facebook</a>
              <a href="#" style={linkStyle}>🐦 Twitter</a>
              <a href="#" style={linkStyle}>📷 Instagram</a>
            </div>
          </div>
        </div>
        
        <hr style={{ borderColor: '#ecf0f1', margin: '20px 0' }} />
        
        <div className="text-center">
          <p style={{ margin: 0, fontSize: '0.9rem' }}>
            © 2024 DineReview Restaurant Platform. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;