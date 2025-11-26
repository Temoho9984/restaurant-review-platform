import React from 'react';

const About = () => {
  const pageStyle = {
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '15px',
    padding: '40px',
    boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
  };

  const sectionStyle = {
    marginBottom: '40px'
  };

  const teamMemberStyle = {
    textAlign: 'center',
    padding: '20px'
  };

  const avatarStyle = {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    objectFit: 'cover',
    marginBottom: '15px',
    border: '3px solid #667eea'
  };

  return (
    <div className="container">
      <div style={pageStyle}>
        {/* Hero Section */}
        <div style={{ ...sectionStyle, textAlign: 'center' }}>
          <h1 style={{ 
            color: '#2c3e50', 
            marginBottom: '20px',
            fontWeight: 'bold'
          }}>
            About DineReview
          </h1>
          <p style={{ 
            color: '#7f8c8d', 
            fontSize: '1.1rem',
            lineHeight: '1.6',
            maxWidth: '800px',
            margin: '0 auto'
          }}>
            DineReview is your ultimate destination for discovering the best restaurants 
            and sharing your culinary experiences. We believe that every meal tells a story, 
            and we're here to help you share yours with the world.
          </p>
        </div>

        {/* Mission Section */}
        <div style={sectionStyle}>
          <div className="row">
            <div className="col-md-6">
              <img 
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=500&q=80" 
                alt="Our Mission" 
                style={{
                  width: '100%',
                  borderRadius: '10px',
                  boxShadow: '0 5px 15px rgba(0,0,0,0.2)'
                }}
              />
            </div>
            <div className="col-md-6">
              <h3 style={{ color: '#2c3e50', marginBottom: '20px' }}>Our Mission</h3>
              <p style={{ color: '#7f8c8d', lineHeight: '1.7', marginBottom: '15px' }}>
                To create a vibrant community where food lovers can connect, share experiences, 
                and discover amazing dining destinations. We're passionate about helping people 
                make informed decisions about where to eat and creating a platform where every 
                voice matters.
              </p>
              <p style={{ color: '#7f8c8d', lineHeight: '1.7' }}>
                Whether you're looking for a cozy café, a fine dining experience, or the best 
                street food in town, DineReview is your trusted companion on your culinary journey.
              </p>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div style={sectionStyle}>
          <h3 style={{ 
            textAlign: 'center', 
            color: '#2c3e50', 
            marginBottom: '30px' 
          }}>
            Why Choose DineReview?
          </h3>
          <div className="row text-center">
            <div className="col-md-4">
              <div style={{ 
                background: '#f8f9fa', 
                padding: '30px 20px', 
                borderRadius: '10px',
                marginBottom: '20px'
              }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '15px' }}>🔍</div>
                <h5 style={{ color: '#2c3e50' }}>Discover</h5>
                <p style={{ color: '#7f8c8d' }}>
                  Find restaurants tailored to your taste with our advanced search and filtering
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div style={{ 
                background: '#f8f9fa', 
                padding: '30px 20px', 
                borderRadius: '10px',
                marginBottom: '20px'
              }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '15px' }}>⭐</div>
                <h5 style={{ color: '#2c3e50' }}>Review</h5>
                <p style={{ color: '#7f8c8d' }}>
                  Share your honest opinions and help others make better dining choices
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div style={{ 
                background: '#f8f9fa', 
                padding: '30px 20px', 
                borderRadius: '10px',
                marginBottom: '20px'
              }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '15px' }}>👥</div>
                <h5 style={{ color: '#2c3e50' }}>Connect</h5>
                <p style={{ color: '#7f8c8d' }}>
                  Join a community of food enthusiasts who share your passion for great food
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div style={sectionStyle}>
          <h3 style={{ 
            textAlign: 'center', 
            color: '#2c3e50', 
            marginBottom: '30px' 
          }}>
            Meet Our Team
          </h3>
          <div className="row">
            <div className="col-md-4">
              <div style={teamMemberStyle}>
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80" 
                  alt="Team Member" 
                  style={avatarStyle}
                />
                <h5 style={{ color: '#2c3e50' }}>Mmope</h5>
                <p style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>Founder & CEO</p>
              </div>
            </div>
            <div className="col-md-4">
              <div style={teamMemberStyle}>
                <img 
                  src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&q=80" 
                  alt="Team Member" 
                  style={avatarStyle}
                />
                <h5 style={{ color: '#2c3e50' }}>Lereko</h5>
                <p style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>Head of Product</p>
              </div>
            </div>
            <div className="col-md-4">
              <div style={teamMemberStyle}>
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80" 
                  alt="Team Member" 
                  style={avatarStyle}
                />
                <h5 style={{ color: '#2c3e50' }}>Ntshekhe</h5>
                <p style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>Lead Developer</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div style={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '40px',
          borderRadius: '10px',
          textAlign: 'center'
        }}>
          <div className="row">
            <div className="col-md-3">
              <h3 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>10K+</h3>
              <p style={{ opacity: '0.9', margin: 0 }}>Active Users</p>
            </div>
            <div className="col-md-3">
              <h3 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>2K+</h3>
              <p style={{ opacity: '0.9', margin: 0 }}>Restaurants</p>
            </div>
            <div className="col-md-3">
              <h3 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>50K+</h3>
              <p style={{ opacity: '0.9', margin: 0 }}>Reviews</p>
            </div>
            <div className="col-md-3">
              <h3 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>25+</h3>
              <p style={{ opacity: '0.9', margin: 0 }}>Cities</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;