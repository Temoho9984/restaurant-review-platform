const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/restaurants', require('./routes/restaurants'));
app.use('/api/reviews', require('./routes/reviews'));
app.use('/api/auth', require('./routes/auth')); // Add this line

app.get('/', (req, res) => {
  res.json({ message: 'Restaurant Review API is running!' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});