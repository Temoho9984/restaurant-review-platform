import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Restaurants from './pages/Restaurants';
import RestaurantDetail from './pages/RestaurantDetail';
import Reviews from './pages/Reviews';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';
import About from './pages/About';
import AddRestaurant from './pages/AddRestaurant';

// Mock data - will be stored in localStorage
const initialMockRestaurants = [
  {
    id: '1',
    name: 'Italian Bistro',
    cuisine: 'Italian',
    address: '123 Main St, New York',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80',
    description: 'Authentic Italian cuisine with fresh ingredients',
    addedBy: 'Admin'
  },
  {
    id: '2',
    name: 'Sushi Haven',
    cuisine: 'Japanese',
    address: '456 Oak Ave, New York',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=500&q=80',
    description: 'Fresh sushi and traditional Japanese dishes',
    addedBy: 'Admin'
  },
  {
    id: '3',
    name: 'Burger Palace',
    cuisine: 'American',
    address: '789 Pine Rd, New York',
    rating: 4.2,
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500&q=80',
    description: 'Gourmet burgers and craft beers',
    addedBy: 'Admin'
  }
];

function App() {
  const [user, setUser] = useState(null);
  const [restaurants, setRestaurants] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Initialize data from localStorage
  useEffect(() => {
    const initializeData = () => {
      // Get or initialize restaurants
      const savedRestaurants = localStorage.getItem('restaurants');
      if (!savedRestaurants) {
        localStorage.setItem('restaurants', JSON.stringify(initialMockRestaurants));
        setRestaurants(initialMockRestaurants);
      } else {
        setRestaurants(JSON.parse(savedRestaurants));
      }

      // Get or initialize reviews
      const savedReviews = localStorage.getItem('reviews');
      if (!savedReviews) {
        localStorage.setItem('reviews', JSON.stringify([]));
        setReviews([]);
      } else {
        setReviews(JSON.parse(savedReviews));
      }

      // Get or initialize users
      const savedUsers = localStorage.getItem('users');
      if (!savedUsers) {
        // Create a default test user
        const defaultUsers = [{
          id: '1',
          name: 'Test User',
          email: 'test@example.com',
          password: 'password123',
          createdAt: new Date().toISOString()
        }];
        localStorage.setItem('users', JSON.stringify(defaultUsers));
        setUsers(defaultUsers);
      } else {
        setUsers(JSON.parse(savedUsers));
      }

      // Check if user is logged in
      const savedUser = localStorage.getItem('currentUser');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }

      setLoading(false);
    };

    initializeData();
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    if (restaurants.length > 0) {
      localStorage.setItem('restaurants', JSON.stringify(restaurants));
    }
  }, [restaurants]);

  useEffect(() => {
    localStorage.setItem('reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  // Mock API functions
  const api = {
    // Auth functions
    register: async (userData) => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          // Check if user already exists
          const existingUser = users.find(u => u.email === userData.email);
          if (existingUser) {
            reject(new Error('User already exists with this email'));
            return;
          }

          const newUser = {
            ...userData,
            id: Date.now().toString(),
            createdAt: new Date().toISOString()
          };

          const updatedUsers = [...users, newUser];
          setUsers(updatedUsers);
          
          // Don't include password in response
          const { password, ...userWithoutPassword } = newUser;
          resolve(userWithoutPassword);
        }, 500);
      });
    },

    login: async (email, password) => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const user = users.find(u => u.email === email && u.password === password);
          if (user) {
            const { password, ...userWithoutPassword } = user;
            resolve(userWithoutPassword);
          } else {
            reject(new Error('Invalid email or password'));
          }
        }, 500);
      });
    },

    // Restaurant functions
    getRestaurants: async () => {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve(restaurants);
        }, 100);
      });
    },

    getRestaurant: async (id) => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const restaurant = restaurants.find(r => r.id === id);
          if (restaurant) {
            resolve(restaurant);
          } else {
            reject(new Error('Restaurant not found'));
          }
        }, 100);
      });
    },

    addRestaurant: async (restaurantData) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          const newRestaurant = {
            ...restaurantData,
            id: Date.now().toString(),
            rating: 0,
            createdAt: new Date().toISOString()
          };
          const updatedRestaurants = [...restaurants, newRestaurant];
          setRestaurants(updatedRestaurants);
          resolve(newRestaurant);
        }, 500);
      });
    },

    // Review functions
    getReviewsByRestaurant: async (restaurantId) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          const restaurantReviews = reviews.filter(r => r.restaurantId === restaurantId);
          resolve(restaurantReviews);
        }, 100);
      });
    },

    getReviewsByUser: async (userId) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          const userReviews = reviews.filter(r => r.userId === userId);
          resolve(userReviews);
        }, 100);
      });
    },

    addReview: async (reviewData) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          const newReview = {
            ...reviewData,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          };
          const updatedReviews = [...reviews, newReview];
          setReviews(updatedReviews);
          resolve(newReview);
        }, 500);
      });
    },

    updateReview: async (reviewId, reviewData) => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const reviewIndex = reviews.findIndex(r => r.id === reviewId);
          if (reviewIndex === -1) {
            reject(new Error('Review not found'));
            return;
          }

          const updatedReview = {
            ...reviews[reviewIndex],
            ...reviewData,
            updatedAt: new Date().toISOString()
          };

          const updatedReviews = [...reviews];
          updatedReviews[reviewIndex] = updatedReview;
          setReviews(updatedReviews);
          resolve(updatedReview);
        }, 500);
      });
    },

    deleteReview: async (reviewId) => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const reviewIndex = reviews.findIndex(r => r.id === reviewId);
          if (reviewIndex === -1) {
            reject(new Error('Review not found'));
            return;
          }

          const updatedReviews = reviews.filter(r => r.id !== reviewId);
          setReviews(updatedReviews);
          resolve({ message: 'Review deleted successfully' });
        }, 500);
      });
    }
  };

  const loginUser = (userData) => {
    setUser(userData);
    localStorage.setItem('currentUser', JSON.stringify(userData));
  };

  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  const addRestaurant = (newRestaurant) => {
    setRestaurants([...restaurants, newRestaurant]);
  };

  // Protected Route component
  const ProtectedRoute = ({ children }) => {
    if (loading) {
      return <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '50vh',
        color: 'white',
        fontSize: '1.2rem'
      }}>Loading...</div>;
    }
    return user ? children : <Navigate to="/login" />;
  };

  // Public Route component (redirect to home if logged in)
  const PublicRoute = ({ children }) => {
    return user ? <Navigate to="/" /> : children;
  };

  return (
    <Router>
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        flexDirection: 'column',
        backgroundImage: 'url("https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=2000&q=80")',
        backgroundSize: 'cover',
        backgroundAttachment: 'fixed'
      }}>
        <Header user={user} onLogout={logoutUser} />
        <main style={{ flex: 1, paddingTop: '20px' }}>
          <Routes>
            <Route path="/" element={<Home restaurants={restaurants} user={user} />} />
            <Route path="/restaurants" element={<Restaurants restaurants={restaurants} user={user} />} />
            <Route 
              path="/restaurant/:id" 
              element={<RestaurantDetail user={user} api={api} />} 
            />
            <Route 
              path="/reviews" 
              element={
                <ProtectedRoute>
                  <Reviews user={user} api={api} />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/profile" 
              element={
                <ProtectedRoute>
                  <Profile user={user} />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/add-restaurant" 
              element={
                <ProtectedRoute>
                  <AddRestaurant onAddRestaurant={addRestaurant} user={user} api={api} />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/login" 
              element={
                <PublicRoute>
                  <Login onLogin={loginUser} api={api} />
                </PublicRoute>
              } 
            />
            <Route 
              path="/register" 
              element={
                <PublicRoute>
                  <Register onLogin={loginUser} api={api} />
                </PublicRoute>
              } 
            />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;