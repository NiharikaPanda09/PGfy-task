const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = 'your-secret-key'; // In production, use environment variable

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage
const users = [];
const properties = [
  {
    id: 1,
    title: "Cozy Single Room PG",
    location: "Koramangala, Bangalore",
    price: 8000,
    amenities: ["WiFi", "Food", "AC", "Laundry"],
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    description: "A comfortable single room PG with all basic amenities."
  },
  {
    id: 2,
    title: "Luxury Double Sharing",
    location: "HSR Layout, Bangalore",
    price: 12000,
    amenities: ["WiFi", "Food", "AC", "Gym", "Parking"],
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    description: "Premium double sharing room with modern facilities."
  },
  {
    id: 3,
    title: "Budget Friendly PG",
    location: "BTM Layout, Bangalore",
    price: 6000,
    amenities: ["WiFi", "Food", "Fan"],
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    description: "Affordable accommodation for students and working professionals."
  }
];
const bookings = [];

// Import routes
const authRoutes = require('./routes/auth');
const propertyRoutes = require('./routes/properties');
const bookingRoutes = require('./routes/bookings');

// Use routes
app.use('/api/auth', authRoutes);
app.use('/api/properties', propertyRoutes);
app.use('/api/bookings', bookingRoutes);

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'PGfy Backend API is running!' });
});

// Export data for use in routes
app.locals.users = users;
app.locals.properties = properties;
app.locals.bookings = bookings;
app.locals.JWT_SECRET = JWT_SECRET;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});