const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const Passenger = require('./PassengerModel');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/flight_management';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB successfully'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Routes

// 1. Create a Booking (POST)
app.post('/api/flights', async (req, res) => {
  try {
    const existingPassenger = await Passenger.findOne({ phoneNumber: req.body.phoneNumber });
    if (existingPassenger) {
      return res.status(400).json({ message: 'Phone number already registered.' });
    }

    const newPassenger = new Passenger(req.body);
    const savedPassenger = await newPassenger.save();
    res.status(201).json(savedPassenger);
  } catch (error) {
    res.status(500).json({ message: 'Error creating booking', error: error.message });
  }
});

// 2. Read all bookings or Search by Phone (GET)
app.get('/api/flights', async (req, res) => {
  try {
    const { phone } = req.query;
    
    if (phone) {
      // Search by phone
      const passengers = await Passenger.find({ phoneNumber: { $regex: phone, $options: 'i' } });
      return res.status(200).json(passengers);
    }
    
    // Read all
    const allPassengers = await Passenger.find().sort({ createdAt: -1 });
    res.status(200).json(allPassengers);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching flights', error: error.message });
  }
});

// 3. Update by Phone (PUT)
app.put('/api/flights/:phone', async (req, res) => {
  try {
    const phoneNumber = req.params.phone;
    const updatedPassenger = await Passenger.findOneAndUpdate(
      { phoneNumber },
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedPassenger) {
      return res.status(404).json({ message: 'Passenger not found for the given phone number' });
    }

    res.status(200).json(updatedPassenger);
  } catch (error) {
    res.status(500).json({ message: 'Error updating booking', error: error.message });
  }
});

// 4. Delete by Phone (DELETE)
app.delete('/api/flights/:phone', async (req, res) => {
  try {
    const phoneNumber = req.params.phone;
    const deletedPassenger = await Passenger.findOneAndDelete({ phoneNumber });

    if (!deletedPassenger) {
      return res.status(404).json({ message: 'Passenger not found for the given phone number' });
    }

    res.status(200).json({ message: 'Booking deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting booking', error: error.message });
  }
});

// For local testing vs Vercel Serverless Function
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

// Export the app for Vercel
module.exports = app;
