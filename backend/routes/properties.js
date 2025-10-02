const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { authenticateToken } = require('../models/auth');

const router = express.Router();

// GET all properties
router.get('/', (req, res) => {
  try {
    const properties = req.app.locals.properties;
    const { search } = req.query;

    let filteredProperties = properties;

    // Simple search functionality
    if (search) {
      filteredProperties = properties.filter(property =>
        property.title.toLowerCase().includes(search.toLowerCase()) ||
        property.location.toLowerCase().includes(search.toLowerCase())
      );
    }

    res.json({
      message: 'Properties retrieved successfully',
      properties: filteredProperties
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET single property by ID
router.get('/:id', (req, res) => {
  try {
    const properties = req.app.locals.properties;
    const property = properties.find(p => p.id === parseInt(req.params.id));

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    res.json({
      message: 'Property retrieved successfully',
      property
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// POST new property (requires authentication)
router.post('/', authenticateToken, (req, res) => {
  try {
    const { title, location, price, amenities, description, image } = req.body;
    const properties = req.app.locals.properties;

    const newProperty = {
      id: properties.length + 1,
      title,
      location,
      price: parseInt(price),
      amenities: amenities || [],
      description,
      image: image || 'https://via.placeholder.com/300x200'
    };

    properties.push(newProperty);

    res.status(201).json({
      message: 'Property created successfully',
      property: newProperty
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;