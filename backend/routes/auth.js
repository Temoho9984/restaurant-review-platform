const express = require('express');
const router = express.Router();
const { db, admin } = require('../firebase');

// Register new user
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const usersRef = db.collection('users');
    const snapshot = await usersRef.where('email', '==', email).get();
    
    if (!snapshot.empty) {
      return res.status(400).json({ error: 'User already exists with this email' });
    }

    // Create user in Firestore
    const userData = {
      name,
      email,
      password: password, // In production, hash this password!
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const docRef = await usersRef.add(userData);
    
    res.status(201).json({
      id: docRef.id,
      ...userData,
      password: undefined // Don't send password back
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Login user
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const usersRef = db.collection('users');
    const snapshot = await usersRef.where('email', '==', email).get();
    
    if (snapshot.empty) {
      return res.status(400).json({ error: 'Invalid email or password' });
    }

    let user = null;
    snapshot.forEach(doc => {
      user = { id: doc.id, ...doc.data() };
    });

    // Check password (in production, use proper hashing)
    if (user.password !== password) {
      return res.status(400).json({ error: 'Invalid email or password' });
    }

    // Return user data without password
    const { password: _, ...userWithoutPassword } = user;
    
    res.json(userWithoutPassword);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user profile
router.get('/profile/:id', async (req, res) => {
  try {
    const userRef = db.collection('users').doc(req.params.id);
    const doc = await userRef.get();
    
    if (!doc.exists) {
      return res.status(404).json({ error: 'User not found' });
    }

    const user = doc.data();
    const { password, ...userWithoutPassword } = user;
    
    res.json({ id: doc.id, ...userWithoutPassword });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;