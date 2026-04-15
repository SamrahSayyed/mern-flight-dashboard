import React, { useState, useEffect } from 'react';
import BookingForm from './components/BookingForm';
import FlightDashboard from './components/FlightDashboard';
import axios from 'axios';
import { Loader2 } from 'lucide-react';
import './index.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/flights';

function App() {
  const [flights, setFlights] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchFlights = async (query = '') => {
    try {
      setLoading(true);
      const url = query ? `${API_URL}?phone=${query}` : API_URL;
      const response = await axios.get(url);
      setFlights(response.data);
    } catch (error) {
      console.error('Error fetching flights:', error);
      alert('Failed to connect to backend server. Make sure the Node server is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFlights();
  }, []);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchFlights(searchQuery);
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  const handleCreateOrUpdate = async (formData) => {
    try {
      if (selectedFlight) {
        // Update
        await axios.put(`${API_URL}/${selectedFlight.phoneNumber}`, formData);
        alert('Booking updated successfully!');
      } else {
        // Create
        await axios.post(API_URL, formData);
        alert('Booking created successfully!');
      }
      setSelectedFlight(null);
      fetchFlights(searchQuery);
    } catch (error) {
      console.error('Error saving flight:', error);
      alert(error.response?.data?.message || 'Error saving booking. Phone number might be duplicate.');
    }
  };

  const handleDelete = async (phoneNumber) => {
    if (window.confirm('Are you sure you want to delete this booking?')) {
      try {
        await axios.delete(`${API_URL}/${phoneNumber}`);
        alert('Booking deleted successfully');
        fetchFlights(searchQuery);
        if (selectedFlight?.phoneNumber === phoneNumber) {
          setSelectedFlight(null);
        }
      } catch (error) {
        console.error('Error deleting flight:', error);
        alert('Failed to delete booking');
      }
    }
  };

  const handleEdit = (flight) => {
    setSelectedFlight(flight);
    // Scroll to top to see edit form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setSelectedFlight(null);
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>AeroJet Management</h1>
        <p>Premium flight booking and passenger management system</p>
      </header>

      <BookingForm 
        onSubmit={handleCreateOrUpdate} 
        selectedFlight={selectedFlight}
        onCancelEdit={handleCancelEdit}
      />

      {loading ? (
        <div className="loading">
          <Loader2 className="spinner" size={40} />
        </div>
      ) : (
        <FlightDashboard 
          flights={flights} 
          onEdit={handleEdit} 
          onDelete={handleDelete}
          onSearch={setSearchQuery}
          searchQuery={searchQuery}
        />
      )}
    </div>
  );
}

export default App;
