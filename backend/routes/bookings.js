const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { authenticateToken } = require('../models/auth');

const router = express.Router();

// POST new booking (requires authentication)
router.post('/', authenticateToken, (req, res) => {
  try {
    const { propertyId, guestName, guestEmail, guestPhone, checkIn, checkOut } = req.body;
    const bookings = req.app.locals.bookings;
    const properties = req.app.locals.properties;

    // Validate property exists
    const property = properties.find(p => p.id === parseInt(propertyId));
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    // Validate dates
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const currentDate = new Date();

    if (checkInDate < currentDate) {
      return res.status(400).json({ message: 'Check-in date cannot be in the past' });
    }

    if (checkOutDate <= checkInDate) {
      return res.status(400).json({ message: 'Check-out date must be after check-in date' });
    }

    // Calculate total amount (simple calculation: days * property price)
    const days = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
    const totalAmount = days * property.price;

    const newBooking = {
      id: uuidv4(),
      propertyId: parseInt(propertyId),
      propertyTitle: property.title,
      userId: req.user.id,
      guestName,
      guestEmail,
      guestPhone,
      checkIn,
      checkOut,
      days,
      totalAmount,
      paymentStatus: 'pending', // Simple dummy payment status
      bookingStatus: 'confirmed',
      createdAt: new Date().toISOString()
    };

    bookings.push(newBooking);

    res.status(201).json({
      message: 'Booking created successfully',
      booking: newBooking
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET booking by ID
router.get('/:id', (req, res) => {
  try {
    const bookings = req.app.locals.bookings;
    const booking = bookings.find(b => b.id === req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.json({
      message: 'Booking retrieved successfully',
      booking
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET all bookings for authenticated user
router.get('/', authenticateToken, (req, res) => {
  try {
    const bookings = req.app.locals.bookings;
    const userBookings = bookings.filter(b => b.userId === req.user.id);

    res.json({
      message: 'User bookings retrieved successfully',
      bookings: userBookings
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update payment status (dummy endpoint)
router.patch('/:id/payment', authenticateToken, (req, res) => {
  try {
    const { paymentStatus } = req.body;
    const bookings = req.app.locals.bookings;
    const booking = bookings.find(b => b.id === req.params.id && b.userId === req.user.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    booking.paymentStatus = paymentStatus;

    res.json({
      message: 'Payment status updated successfully',
      booking
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;