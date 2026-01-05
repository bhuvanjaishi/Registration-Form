import React, { useState, useEffect } from 'react';
import '../App.css';

const ManageRegistrations = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null); // for editing

  // Fetch registrations from backend
  const fetchRegistrations = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/registrations'); // Replace with your API
      if (!response.ok) throw new Error('Failed to fetch registrations');
      const data = await response.json();
      setRegistrations(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRegistrations();
  }, []);

  // Delete registration
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this registration?')) return;
    try {
      const response = await fetch(`/api/registrations/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete registration');
      setRegistrations(registrations.filter(r => r.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  // Handle edit (simple example: just open a modal or populate form)
  const handleEdit = (registration) => {
    setSelected(registration);
    // You can implement a modal or inline edit form here
    alert(`Editing registration of ${registration.fullName}`);
  };

  if (loading) return <p>Loading registrations...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div className="admin-page">
      <h2>Manage Registrations</h2>
      <table className="registration-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Full Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Program</th>
            <th>Province</th>
            <th>District</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {registrations.length === 0 ? (
            <tr>
              <td colSpan="8">No registrations found</td>
            </tr>
          ) : (
            registrations.map(reg => (
              <tr key={reg.id}>
                <td>{reg.id}</td>
                <td>{reg.fullName}</td>
                <td>{reg.email}</td>
                <td>{reg.phoneNumber}</td>
                <td>{reg.programChoice}</td>
                <td>{reg.province}</td>
                <td>{reg.district}</td>
                <td>
                  <button className="btn-edit" onClick={() => handleEdit(reg)}>Edit</button>
                  <button className="btn-delete" onClick={() => handleDelete(reg.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ManageRegistrations;
