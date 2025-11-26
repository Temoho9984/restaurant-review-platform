// POST create new restaurant
router.post('/', async (req, res) => {
  try {
    const { name, cuisine, address, description, image, addedBy } = req.body;
    
    // Generate a default image if none provided
    const restaurantImage = image || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&q=80';
    
    const restaurantData = {
      name,
      cuisine,
      address,
      description,
      image: restaurantImage,
      rating: 0, // Initial rating
      addedBy: addedBy || 'Anonymous',
      createdAt: new Date().toISOString()
    };
    
    // In a real app, you would save to database
    // For now, we'll add to our mock data
    const newRestaurant = {
      id: (mockRestaurants.length + 1).toString(),
      ...restaurantData
    };
    
    mockRestaurants.push(newRestaurant);
    res.status(201).json(newRestaurant);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});