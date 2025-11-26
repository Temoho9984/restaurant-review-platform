import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../firebase';
import { collection, query, where, getDocs, deleteDoc, doc, updateDoc, orderBy } from 'firebase/firestore';

const Reviews = ({ user }) => {
  const navigate = useNavigate();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingReview, setEditingReview] = useState(null);
  const [editForm, setEditForm] = useState({ rating: 5, comment: '' });
  const [error, setError] = useState('');

  const pageStyle = {
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '15px',
    padding: '30px',
    boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
    minHeight: '500px'
  };

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchUserReviews();
  }, [user, navigate]);

  const fetchUserReviews = async () => {
    try {
      setLoading(true);
      setError('');
      console.log('🔍 Fetching reviews for user:', user.id);
      console.log('📧 User email:', user.email);
      
      // First, let's check if we can access the reviews collection at all
      console.log('📊 Checking Firestore connection...');
      
      const reviewsQuery = query(
        collection(db, 'reviews'),
        where('userId', '==', user.id),
        orderBy('createdAt', 'desc')
      );
      
      console.log('✅ Query created, executing...');
      
      const querySnapshot = await getDocs(reviewsQuery);
      console.log('✅ Query executed successfully');
      
      const reviewsData = [];
      querySnapshot.forEach((doc) => {
        const reviewData = { id: doc.id, ...doc.data() };
        console.log('📝 Found review:', reviewData);
        reviewsData.push(reviewData);
      });
      
      console.log(`✅ Found ${reviewsData.length} reviews for user ${user.id}`);
      setReviews(reviewsData);
      
    } catch (error) {
      console.error('❌ Error fetching user reviews:', error);
      console.error('Error code:', error.code);
      console.error('Error message:', error.message);
      
      let errorMessage = 'Error loading your reviews. Please try again.';
      
      // Provide more specific error messages
      switch (error.code) {
        case 'permission-denied':
          errorMessage = 'Permission denied. Please check Firestore security rules.';
          break;
        case 'unavailable':
          errorMessage = 'Network unavailable. Please check your internet connection.';
          break;
        case 'not-found':
          errorMessage = 'No reviews found for your account.';
          break;
        default:
          errorMessage = `Error: ${error.message}`;
      }
      
      setError(errorMessage);
      
      // Try alternative approach - get all reviews and filter client-side
      console.log('🔄 Trying alternative approach...');
      try {
        const allReviewsQuery = query(collection(db, 'reviews'), orderBy('createdAt', 'desc'));
        const allReviewsSnapshot = await getDocs(allReviewsQuery);
        const allReviews = [];
        allReviewsSnapshot.forEach((doc) => {
          allReviews.push({ id: doc.id, ...doc.data() });
        });
        
        // Filter client-side
        const userReviews = allReviews.filter(review => review.userId === user.id);
        console.log(`✅ Alternative approach found ${userReviews.length} reviews`);
        setReviews(userReviews);
        setError('');
      } catch (fallbackError) {
        console.error('❌ Fallback approach also failed:', fallbackError);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (review) => {
    setEditingReview(review.id);
    setEditForm({ rating: review.rating, comment: review.comment });
  };

  const handleUpdate = async (reviewId) => {
    try {
      console.log('🔄 Updating review:', reviewId);
      const reviewRef = doc(db, 'reviews', reviewId);
      await updateDoc(reviewRef, {
        rating: parseInt(editForm.rating),
        comment: editForm.comment,
        updatedAt: new Date().toISOString()
      });
      
      console.log('✅ Review updated successfully');
      alert('Review updated successfully!');
      setEditingReview(null);
      await fetchUserReviews(); // Refresh the list
    } catch (error) {
      console.error('❌ Error updating review:', error);
      alert(`Error updating review: ${error.message}`);
    }
  };

  const handleDelete = async (reviewId) => {
    if (!window.confirm('Are you sure you want to delete this review?')) {
      return;
    }

    try {
      console.log('🗑️ Deleting review:', reviewId);
      await deleteDoc(doc(db, 'reviews', reviewId));
      console.log('✅ Review deleted successfully');
      alert('Review deleted successfully!');
      await fetchUserReviews(); // Refresh the list
    } catch (error) {
      console.error('❌ Error deleting review:', error);
      alert(`Error deleting review: ${error.message}`);
    }
  };

  const cancelEdit = () => {
    setEditingReview(null);
    setEditForm({ rating: 5, comment: '' });
  };

  // Function to manually retry loading reviews
  const retryLoadReviews = () => {
    fetchUserReviews();
  };

  if (!user) {
    return null;
  }

  return (
    <div className="container">
      <div style={pageStyle}>
        <h1 style={{ textAlign: 'center', marginBottom: '30px', color: '#2c3e50' }}>My Reviews</h1>

        {error && (
          <div style={{
            background: '#fee',
            color: '#c33',
            padding: '15px',
            borderRadius: '8px',
            marginBottom: '20px',
            border: '1px solid #fcc'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong>Error:</strong> {error}
              </div>
              <button
                onClick={retryLoadReviews}
                style={{
                  background: '#667eea',
                  color: 'white',
                  border: 'none',
                  padding: '5px 10px',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontSize: '0.8rem'
                }}
              >
                Retry
              </button>
            </div>
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: '50px' }}>
            <div style={{ fontSize: '2rem', marginBottom: '20px', color: '#667eea' }}>⏳</div>
            <p style={{ color: '#7f8c8d' }}>Loading your reviews...</p>
          </div>
        ) : reviews.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '50px', color: '#7f8c8d' }}>
            <div style={{ fontSize: '3rem', marginBottom: '20px' }}>📝</div>
            <h3>No Reviews Yet</h3>
            <p>You haven't reviewed any restaurants yet.</p>
            <div style={{ marginTop: '20px' }}>
              <button
                onClick={() => navigate('/restaurants')}
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  marginRight: '10px'
                }}
              >
                Browse Restaurants
              </button>
              <button
                onClick={retryLoadReviews}
                style={{
                  background: 'transparent',
                  color: '#667eea',
                  border: '2px solid #667eea',
                  padding: '10px 20px',
                  borderRadius: '20px',
                  cursor: 'pointer'
                }}
              >
                Check Again
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h4 style={{ color: '#2c3e50', margin: 0 }}>
                Your Reviews ({reviews.length})
              </h4>
              <button
                onClick={retryLoadReviews}
                style={{
                  background: 'transparent',
                  color: '#667eea',
                  border: '1px solid #667eea',
                  padding: '5px 15px',
                  borderRadius: '15px',
                  cursor: 'pointer',
                  fontSize: '0.8rem'
                }}
              >
                Refresh
              </button>
            </div>

            <div className="row">
              {reviews.map(review => (
                <div key={review.id} className="col-md-6 mb-4">
                  <div style={{
                    background: 'white',
                    padding: '20px',
                    borderRadius: '10px',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                    border: '1px solid #ecf0f1',
                    height: '100%'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                      <div style={{ flex: 1 }}>
                        <h5 style={{ color: '#2c3e50', margin: 0, fontSize: '1.1rem' }}>
                          {review.restaurantName}
                        </h5>
                        <small style={{ color: '#bdc3c7', display: 'block', marginTop: '5px' }}>
                          {review.restaurantId && `Restaurant ID: ${review.restaurantId}`}
                        </small>
                      </div>
                      <span style={{ 
                        background: '#f39c12', 
                        color: 'white', 
                        padding: '5px 10px', 
                        borderRadius: '15px',
                        fontSize: '0.8rem',
                        fontWeight: 'bold'
                      }}>
                        {review.rating} ⭐
                      </span>
                    </div>

                    {editingReview === review.id ? (
                      <div>
                        <div style={{ marginBottom: '10px' }}>
                          <label style={{ display: 'block', marginBottom: '5px', color: '#2c3e50', fontSize: '0.9rem' }}>
                            Rating:
                          </label>
                          <select
                            value={editForm.rating}
                            onChange={(e) => setEditForm({...editForm, rating: e.target.value})}
                            style={{ width: '100%', padding: '8px', borderRadius: '5px', border: '2px solid #ecf0f1' }}
                          >
                            {[1, 2, 3, 4, 5].map(num => (
                              <option key={num} value={num}>{num} Stars</option>
                            ))}
                          </select>
                        </div>
                        <div style={{ marginBottom: '10px' }}>
                          <label style={{ display: 'block', marginBottom: '5px', color: '#2c3e50', fontSize: '0.9rem' }}>
                            Review:
                          </label>
                          <textarea
                            value={editForm.comment}
                            onChange={(e) => setEditForm({...editForm, comment: e.target.value})}
                            rows="3"
                            style={{ width: '100%', padding: '8px', borderRadius: '5px', border: '2px solid #ecf0f1', resize: 'vertical' }}
                          />
                        </div>
                        <div style={{ display: 'flex', gap: '10px' }}>
                          <button
                            onClick={() => handleUpdate(review.id)}
                            style={{
                              background: '#27ae60',
                              color: 'white',
                              border: 'none',
                              padding: '8px 15px',
                              borderRadius: '5px',
                              cursor: 'pointer',
                              fontSize: '0.8rem'
                            }}
                          >
                            Save Changes
                          </button>
                          <button
                            onClick={cancelEdit}
                            style={{
                              background: '#7f8c8d',
                              color: 'white',
                              border: 'none',
                              padding: '8px 15px',
                              borderRadius: '5px',
                              cursor: 'pointer',
                              fontSize: '0.8rem'
                            }}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <p style={{ color: '#7f8c8d', lineHeight: '1.5', marginBottom: '15px' }}>
                          {review.comment}
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <small style={{ color: '#bdc3c7' }}>
                            Reviewed on {new Date(review.createdAt).toLocaleDateString()}
                            {review.updatedAt !== review.createdAt && (
                              <span style={{ color: '#f39c12', marginLeft: '5px' }}>
                                (edited)
                              </span>
                            )}
                          </small>
                          <div style={{ display: 'flex', gap: '10px' }}>
                            <button
                              onClick={() => handleEdit(review)}
                              style={{
                                background: '#3498db',
                                color: 'white',
                                border: 'none',
                                padding: '5px 10px',
                                borderRadius: '5px',
                                cursor: 'pointer',
                                fontSize: '0.7rem'
                              }}
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(review.id)}
                              style={{
                                background: '#e74c3c',
                                color: 'white',
                                border: 'none',
                                padding: '5px 10px',
                                borderRadius: '5px',
                                cursor: 'pointer',
                                fontSize: '0.7rem'
                              }}
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reviews;