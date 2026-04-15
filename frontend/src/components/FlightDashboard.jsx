import React from 'react';
import { Search, Edit2, Trash2, Plane } from 'lucide-react';

const FlightDashboard = ({ flights, onEdit, onDelete, onSearch, searchQuery }) => {
  return (
    <div className="dashboard-container">
      <div className="glass-card">
        <div className="dashboard-header">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Plane className="text-primary" /> Active Bookings
          </h2>
          
          <div className="search-bar">
            <Search className="search-icon" size={18} />
            <input 
              type="text" 
              className="form-input" 
              placeholder="Search by phone number..."
              value={searchQuery}
              onChange={(e) => onSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Passenger</th>
                <th>Route</th>
                <th>Departure / Arrival</th>
                <th>Contact details</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {flights.length > 0 ? (
                flights.map((flight) => (
                  <tr key={flight._id}>
                    <td>
                      <div style={{ fontWeight: '500' }}>{flight.passengerName}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        Booked: {new Date(flight.bookingDate).toLocaleDateString()}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        {flight.from} <Plane size={14} style={{ color: 'var(--text-muted)' }} /> {flight.to}
                      </div>
                    </td>
                    <td>
                      <div>{new Date(flight.departureDate).toLocaleString()}</div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        to {new Date(flight.arrivalDate).toLocaleString()}
                      </div>
                    </td>
                    <td>
                      <div>{flight.phoneNumber}</div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{flight.email}</div>
                    </td>
                    <td>
                      <span className="status-badge">Confirmed</span>
                    </td>
                    <td>
                      <div className="actions-cell">
                        <button 
                          className="btn btn-sm btn-edit" 
                          onClick={() => onEdit(flight)}
                          title="Edit Booking"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button 
                          className="btn btn-sm btn-danger" 
                          onClick={() => onDelete(flight.phoneNumber)}
                          title="Delete Booking"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                    No flights found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FlightDashboard;
