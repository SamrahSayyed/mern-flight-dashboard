const mongoose = require('mongoose');

const passengerSchema = new mongoose.Schema({
  passengerName: {
    type: String,
    required: true,
  },
  from: {
    type: String,
    required: true,
  },
  to: {
    type: String,
    required: true,
  },
  bookingDate: {
    type: Date,
    required: true,
  },
  departureDate: {
    type: Date,
    required: true,
  },
  arrivalDate: {
    type: Date,
    required: true,
  },
  phoneNumber: {
    type: String,
    required: true,
    unique: true,
  },
  email: {
    type: String,
    required: true,
  }
}, { timestamps: true });

const Passenger = mongoose.model('Passenger', passengerSchema);

module.exports = Passenger;
