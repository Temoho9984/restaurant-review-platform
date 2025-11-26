import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { db } from '../firebase';
import { collection, doc, getDocs, getDoc, addDoc, updateDoc, deleteDoc, query, where, orderBy } from 'firebase/firestore';

const RestaurantDetail = ({ user }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [restaurant, setRestaurant] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    comment: ''
  });
  const [loading, setLoading] = useState(true);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const pageStyle = {
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '15px',
    padding: '30px',
    boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
    minHeight: '500px'
  };

  // Load restaurant and reviews data
  useEffect(() => {
    fetchRestaurant();
    fetchReviews();
  }, [id]);

  const fetchRestaurant = async () => {
    try {
      setLoading(true);
      const restaurantRef = doc(db, 'restaurants', id);
      const restaurantSnap = await getDoc(restaurantRef);

      if (restaurantSnap.exists()) {
        setRestaurant({ id: restaurantSnap.id, ...restaurantSnap.data() });
      } else {
        console.error('Restaurant not found in Firestore');
        // Create a default restaurant if it doesn't exist
        const defaultRestaurant = {
          id: id,
          name: 'Restaurant',
          cuisine: 'Various',
          address: 'Location not specified',
          rating: 0,
          image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&q=80',
          description: 'A wonderful dining experience',
          addedBy: 'System'
        };
        setRestaurant(defaultRestaurant);
      }
    } catch (error) {
      console.error('Error fetching restaurant:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      setReviewsLoading(true);
      const reviewsQuery = query(
        collection(db, 'reviews'),
        where('restaurantId', '==', id),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(reviewsQuery);
      const reviewsData = [];
      querySnapshot.forEach((doc) => {
        reviewsData.push({ id: doc.id, ...doc.data() });
      });
      console.log('Fetched reviews:', reviewsData);
      setReviews(reviewsData);
    } catch (error) {
      console.error('Error fetching reviews:', error);
      setReviews([]);
    } finally {
      setReviewsLoading(false);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!user) {
      alert('Please login to submit a review');
      navigate('/login');
      return;
    }

    setSubmitting(true);
    try {
      console.log('Submitting review for user:', user.id);
      
      if (editingReview) {
        // Update existing review
        console.log('Updating review:', editingReview.id);
        const reviewRef = doc(db, 'reviews', editingReview.id);
        await updateDoc(reviewRef, {
          rating: parseInt(reviewForm.rating),
          comment: reviewForm.comment,
          updatedAt: new Date().toISOString()
        });
        console.log('Review updated successfully');
        alert('Review updated successfully!');
      } else {
        // Create new review
        console.log('Creating new review for restaurant:', id);
        const reviewData = {
          userId: user.id,
          restaurantId: id,
          restaurantName: restaurant.name,
          rating: parseInt(reviewForm.rating),
          comment: reviewForm.comment,
          userName: user.name,
          userEmail: user.email,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        
        console.log('Review data to save:', reviewData);
        
        const docRef = await addDoc(collection(db, 'reviews'), reviewData);
        console.log('Review saved with ID:', docRef.id);
        alert('Review submitted successfully!');
      }

      // Refresh reviews and reset form
      await fetchReviews();
      setReviewForm({ rating: 5, comment: '' });
      setShowReviewForm(false);
      setEditingReview(null);
      
    } catch (error) {
      console.error('Error saving review:', error);
      console.error('Error details:', {
        code: error.code,
        message: error.message,
        stack: error.stack
      });
      alert(`Error: ${error.message}. Please check console for details.`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditReview = (review) => {
    setEditingReview(review);
    setReviewForm({
      rating: review.rating,
      comment: review.comment
    });
    setShowReviewForm(true);
  };

  const handleDeleteReview = async (reviewId) => {
    if (!window.confirm('Are you sure you want to delete this review?')) {
      return;
    }

    try {
      await deleteDoc(doc(db, 'reviews', reviewId));
      alert('Review deleted successfully!');
      await fetchReviews();
    } catch (error) {
      console.error('Error deleting review:', error);
      alert('Error deleting review. Please try again.');
    }
  };

  const cancelEdit = () => {
    setEditingReview(null);
    setReviewForm({ rating: 5, comment: '' });
    setShowReviewForm(false);
  };

  // Calculate average rating from reviews
  const calculateAverageRating = () => {
    if (reviews.length === 0) return 0;
    const total = reviews.reduce((sum, review) => sum + review.rating, 0);
    return (total / reviews.length).toFixed(1);
  };

  // Loading state
  if (loading) {
    return (
      <div className="container">
        <div style={pageStyle}>
          <div className="text-center" style={{ padding: '50px' }}>
            <div style={{ fontSize: '2rem', marginBottom: '20px', color: '#667eea' }}>⏳</div>
            <h3 style={{ color: '#2c3e50' }}>Loading Restaurant Details...</h3>
          </div>
        </div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="container">
        <div style={pageStyle}>
          <div className="text-center" style={{ padding: '50px' }}>
            <div style={{ fontSize: '2rem', marginBottom: '20px', color: '#e74c3c' }}>❌</div>
            <h3 style={{ color: '#2c3e50' }}>Restaurant Not Found</h3>
            <button
              onClick={() => navigate('/restaurants')}
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '20px',
                cursor: 'pointer',
                marginTop: '10px'
              }}
            >
              Back to Restaurants
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentRating = reviews.length > 0 ? calculateAverageRating() : restaurant.rating;

  return (
    <div className="container">
      <div style={pageStyle}>
        {/* Restaurant Hero Section */}
        <div style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${restaurant.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: 'white',
          padding: '50px 0',
          borderRadius: '10px',
          marginBottom: '30px',
          textAlign: 'center'
        }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '10px', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
            {restaurant.name}
          </h1>
          <p style={{ fontSize: '1.3rem', opacity: '0.9', marginBottom: '10px', textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
            {restaurant.cuisine}
          </p>
          <div style={{ fontSize: '1.5rem', color: '#f39c12', textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
            ⭐ {currentRating}/5 ({reviews.length} reviews)
          </div>
        </div>

        <div className="row">
          <div className="col-md-8">
            {/* Restaurant Details */}
            <div style={{ background: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', marginBottom: '20px' }}>
              <h4 style={{ color: '#2c3e50', marginBottom: '15px' }}>About</h4>
              <p style={{ color: '#7f8c8d', lineHeight: '1.6' }}>{restaurant.description}</p>
              <div style={{ marginTop: '20px' }}>
                <h5 style={{ color: '#2c3e50', marginBottom: '10px' }}>Location</h5>
                <p style={{ color: '#34495e' }}>📍 {restaurant.address}</p>
              </div>
            </div>

            {/* Reviews Section */}
            <div style={{ background: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h4 style={{ color: '#2c3e50', margin: 0 }}>Customer Reviews ({reviews.length})</h4>
                {user && !editingReview && (
                  <button
                    onClick={() => setShowReviewForm(!showReviewForm)}
                    style={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      border: 'none',
                      padding: '10px 20px',
                      borderRadius: '20px',
                      cursor: 'pointer',
                      fontSize: '0.9rem'
                    }}
                  >
                    {showReviewForm ? 'Cancel' : 'Write Review'}
                  </button>
                )}
              </div>

              {/* Review Form */}
              {(showReviewForm || editingReview) && user && (
                <form onSubmit={handleSubmitReview} style={{ marginBottom: '30px', padding: '20px', background: '#f8f9fa', borderRadius: '10px' }}>
                  <h5 style={{ color: '#2c3e50', marginBottom: '15px' }}>
                    {editingReview ? 'Edit Your Review' : 'Write a Review'}
                  </h5>
                  <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', color: '#2c3e50', fontWeight: '500' }}>Rating:</label>
                    <select
                      value={reviewForm.rating}
                      onChange={(e) => setReviewForm({...reviewForm, rating: e.target.value})}
                      style={{ padding: '8px 12px', borderRadius: '8px', border: '2px solid #ecf0f1', width: '120px' }}
                      disabled={submitting}
                    >
                      {[1, 2, 3, 4, 5].map(num => <option key={num} value={num}>{num} ⭐</option>)}
                    </select>
                  </div>
                  <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', color: '#2c3e50', fontWeight: '500' }}>Your Review:</label>
                    <textarea
                      value={reviewForm.comment}
                      onChange={(e) => setReviewForm({...reviewForm, comment: e.target.value})}
                      rows="4"
                      style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '2px solid #ecf0f1', resize: 'vertical' }}
                      placeholder="Share your experience..."
                      required
                      disabled={submitting}
                    />
                  </div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                      type="submit"
                      disabled={submitting}
                      style={{
                        background: submitting ? '#bdc3c7' : 'linear-gradient(135deg, #27ae60 0%, #2ecc71 100%)',
                        color: 'white',
                        border: 'none',
                        padding: '10px 25px',
                        borderRadius: '20px',
                        cursor: submitting ? 'not-allowed' : 'pointer',
                        opacity: submitting ? 0.7 : 1
                      }}
                    >
                      {submitting ? 'Submitting...' : (editingReview ? 'Update' : 'Submit')}
                    </button>
                    {editingReview && (
                      <button
                        type="button"
                        onClick={cancelEdit}
                        style={{
                          background: 'transparent',
                          color: '#7f8c8d',
                          border: '2px solid #7f8c8d',
                          padding: '10px 20px',
                          borderRadius: '20px',
                          cursor: 'pointer'
                        }}
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              )}

              {/* Reviews List */}
              {reviewsLoading ? (
                <div style={{ textAlign: 'center', padding: '30px', color: '#7f8c8d' }}>Loading reviews...</div>
              ) : reviews.length > 0 ? (
                reviews.map(review => (
                  <div key={review.id} style={{ borderBottom: '1px solid #ecf0f1', padding: '20px 0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                      <div style={{ flex: 1 }}>
                        <h6 style={{ color: '#2c3e50', margin: 0 }}>{review.userName}</h6>
                        <small style={{ color: '#bdc3c7' }}>
                          {new Date(review.createdAt).toLocaleDateString()}
                          {review.updatedAt !== review.createdAt && ' (edited)'}
                        </small>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ background: '#f39c12', color: 'white', padding: '5px 10px', borderRadius: '15px', fontSize: '0.8rem' }}>
                          {review.rating} ⭐
                        </span>
                        {user && user.id === review.userId && (
                          <div style={{ display: 'flex', gap: '5px' }}>
                            <button
                              onClick={() => handleEditReview(review)}
                              style={{ background: '#3498db', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer', fontSize: '0.7rem' }}
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteReview(review.id)}
                              style={{ background: '#e74c3c', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer', fontSize: '0.7rem' }}
                            >
                              Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                    <p style={{ color: '#7f8c8d', margin: 0, lineHeight: '1.6' }}>{review.comment}</p>
                  </div>
                ))
              ) : (
                <div style={{ textAlign: 'center', padding: '40px', color: '#7f8c8d', background: '#f8f9fa', borderRadius: '10px' }}>
                  <div style={{ fontSize: '3rem', marginBottom: '15px' }}>💬</div>
                  <h5>No Reviews Yet</h5>
                  <p>Be the first to review this restaurant!</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="col-md-4">
            <div style={{ background: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', textAlign: 'center' }}>
              <h5 style={{ color: '#2c3e50', marginBottom: '20px' }}>Restaurant Info</h5>
              
              <div style={{ marginBottom: '20px' }}>
                <div style={{ fontSize: '2.5rem', color: '#e74c3c', fontWeight: 'bold' }}>{currentRating}</div>
                <div style={{ color: '#7f8c8d' }}>Average Rating</div>
              </div>
              
              <div style={{ marginBottom: '20px' }}>
                <div style={{ fontSize: '2rem', color: '#27ae60', fontWeight: 'bold' }}>{reviews.length}</div>
                <div style={{ color: '#7f8c8d' }}>Total Reviews</div>
              </div>

              <button
                onClick={() => navigate('/restaurants')}
                style={{
                  background: 'transparent',
                  color: '#7f8c8d',
                  border: '2px solid #7f8c8d',
                  padding: '10px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  width: '100%',
                  marginTop: '10px'
                }}
              >
                ← Back to List
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantDetail;