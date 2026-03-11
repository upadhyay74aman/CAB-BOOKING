const express = require('express');
const router = express.Router();
const Cab = require('../models/Cab');

// Add new Cab
router.post('/', async (req, res) => {
  try {
    const { cabType, driver, currentLocation, farePerKm } = req.body;
    const newCab = new Cab({ cabType, driver, currentLocation, farePerKm });
    await newCab.save();
    res.status(201).json(newCab);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get Nearby Cabs
router.get('/nearby', async (req, res) => {
  try {
    const { lng, lat, distance } = req.query; // max distance in meters
    const cabs = await Cab.find({
      currentLocation: {
        $near: {
          $maxDistance: parseInt(distance) || 10000,
          $geometry: { type: "Point", coordinates: [parseFloat(lng), parseFloat(lat)] }
        }
      },
      isAvailable: true
    });
    res.status(200).json(cabs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
