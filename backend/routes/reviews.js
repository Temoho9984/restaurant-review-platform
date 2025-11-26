const express = require('express');
const router = express.Router();
const { db } = require('../firebase');

// GET all reviews for a restaurant
router.get('/restaurant/:restaurantId', async (req, res) => {
  try {
    const reviewsRef = db.collection('reviews');
    const snapshot = await reviewsRef
      .where('restaurantId', '==', req.params.restaurantId)
      .get();
    
    const reviews = [];
    snapshot.forEach(doc => {
      reviews.push({ id: doc.id, ...doc.data() });
    });
    
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET user's reviews
router.get('/user/:userId', async (req, res) => {
  try {
    const reviewsRef = db.collection('reviews');
    const snapshot = await reviewsRef
      .where('userId', '==', req.params.userId)
      .get();
    
    const reviews = [];
    snapshot.forEach(doc => {
      reviews.push({ id: doc.id, ...doc.data() });
    });
    
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create new review
router.post('/', async (req, res) => {
  try {
    const { userId, restaurantId, restaurantName, rating, comment, userName } = req.body;
    
    const reviewData = {
      userId,
      restaurantId,
      restaurantName,
      rating: parseInt(rating),
      comment,
      userName,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    const docRef = await db.collection('reviews').add(reviewData);
    res.json({ id: docRef.id, ...reviewData });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update review
router.put('/:id', async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const reviewRef = db.collection('reviews').doc(req.params.id);
    
    await reviewRef.update({
      rating: parseInt(rating),
      comment,
      updatedAt: new Date().toISOString()
    });
    
    const updatedDoc = await reviewRef.get();
    res.json({ id: updatedDoc.id, ...updatedDoc.data() });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE review
router.delete('/:id', async (req, res) => {
  try {
    await db.collection('reviews').doc(req.params.id).delete();
    res.json({ message: 'Review deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;