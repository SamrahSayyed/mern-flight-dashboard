import React, { useState, useEffect } from 'react';
import { PlaneTakeoff, User, Calendar, MapPin, Phone, Mail } from 'lucide-react';

const BookingForm = ({ onSubmit, selectedFlight, onCancelEdit }) => {
  const initialState = {
    passengerName: '',
    from: '',
    to: '',
    bookingDate: new Date().toISOString().split('T')[0],
    departureDate: '',
    arrivalDate: '',
    phoneNumber: '',
    email: '',
  };

  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (selectedFlight) {
      setFormData({
        passengerName: selectedFlight.passengerName || '',
        from: selectedFlight.from || '',
        to: selectedFlight.to || '',
        bookingDate: new Date(selectedFlight.bookingDate).toISOString().split('T')[0],
        departureDate: new Date(selectedFlight.departureDate).toISOString().slice(0, 16),
        arrivalDate: new Date(selectedFlight.arrivalDate).toISOString().slice(0, 16),
        phoneNumber: selectedFlight.phoneNumber || '',
        email: selectedFlight.email || '',
      });
    } else {
      setFormData(initialState);
    }
  }, [selectedFlight]);

  const validate = () => {
    let newErrors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!/^\d{10,}$/.test(formData.phoneNumber.replace(/[-+()\s]/g, ''))) {
      newErrors.phoneNumber = 'Invalid phone number (must be at least 10 digits)';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
      if (!selectedFlight) {
        setFormData(initialState); // Clear only on new create
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <div className="glass-card">
      <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <PlaneTakeoff className="text-primary" />
        {selectedFlight ? 'Edit Booking' : 'New Flight Booking'}
      </h2>
      <form onSubmit={handleSubmit} className="form-grid">
        <div className="form-group full-width">
          <label className="form-label"><User size={16} /> Passenger Name</label>
          <input
            type="text"
            name="passengerName"
            className="form-input"
            value={formData.passengerName}
            onChange={handleChange}
            required
            placeholder="John Doe"
          />
        </div>

        <div className="form-group">
          <label className="form-label"><MapPin size={16} /> From</label>
          <input
            type="text"
            name="from"
            className="form-input"
            value={formData.from}
            onChange={handleChange}
            required
            placeholder="New York"
          />
        </div>

        <div className="form-group">
          <label className="form-label"><MapPin size={16} /> To</label>
          <input
            type="text"
            name="to"
            className="form-input"
            value={formData.to}
            onChange={handleChange}
            required
            placeholder="London"
          />
        </div>

        <div className="form-group">
          <label className="form-label"><Calendar size={16} /> Departure Date/Time</label>
          <input
            type="datetime-local"
            name="departureDate"
            className="form-input"
            value={formData.departureDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label"><Calendar size={16} /> Arrival Date/Time</label>
          <input
            type="datetime-local"
            name="arrivalDate"
            className="form-input"
            value={formData.arrivalDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label"><Phone size={16} /> Phone Number</label>
          <input
            type="tel"
            name="phoneNumber"
            className="form-input"
            value={formData.phoneNumber}
            onChange={handleChange}
            required
            disabled={!!selectedFlight} // Disable if editing
            placeholder="+1 234 567 8900"
          />
          {errors.phoneNumber && <span className="form-error">{errors.phoneNumber}</span>}
        </div>

        <div className="form-group">
          <label className="form-label"><Mail size={16} /> Email ID</label>
          <input
            type="email"
            name="email"
            className="form-input"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="john@example.com"
          />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </div>

        <div className="form-group full-width" style={{ display: 'flex', gap: '1rem' }}>
          <button type="submit" className="btn btn-primary">
            {selectedFlight ? 'Update Booking' : 'Book Flight'}
          </button>
          {selectedFlight && (
            <button type="button" className="btn btn-danger" style={{ width: '100%', marginTop: '1rem' }} onClick={onCancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default BookingForm;
