import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiPlus, FiTag, FiTrash2, FiEdit2 } from 'react-icons/fi';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import '../Dashboard/Dashboard.css';

const MySwal = withReactContent(Swal);

const AdminPromotions = () => {
  const [promotions, setPromotions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ code: '', discount: '', status: 'Active' });

  const token = localStorage.getItem('token');

  const fetchPromotions = async () => {
    try {
      setLoading(true);
      const res = await axios.get('http://localhost:5000/api/admin/promotions', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPromotions(res.data);
    } catch (err) {
      console.error(err);
      MySwal.fire('Error', 'Failed to fetch promotions', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPromotions();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/admin/promotions/${editingId}`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        MySwal.fire('Updated!', 'Promotion has been updated.', 'success');
      } else {
        await axios.post('http://localhost:5000/api/admin/promotions', formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        MySwal.fire('Added!', 'New promotion has been added.', 'success');
      }
      setFormData({ code: '', discount: '', status: 'Active' });
      setEditingId(null);
      setShowForm(false);
      fetchPromotions();
    } catch (err) {
      MySwal.fire('Error', err.response?.data?.message || 'Error saving promotion', 'error');
    }
  };

  const handleEdit = (promo) => {
    setEditingId(promo._id);
    setFormData({ code: promo.code, discount: promo.discount, status: promo.status });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    MySwal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#0f281e',
      cancelButtonColor: '#ef4444',
      confirmButtonText: 'Yes, delete it!'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.delete(`http://localhost:5000/api/admin/promotions/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          MySwal.fire('Deleted!', 'Promotion has been deleted.', 'success');
          fetchPromotions();
        } catch (err) {
          MySwal.fire('Error', 'Failed to delete promotion', 'error');
        }
      }
    });
  };

  if (loading) return <div>Loading Promotions...</div>;

  return (
    <div className="admin-dashboard">
      <div className="admin-page-header">
        <h1>Promotions & Coupons</h1>
        <button className="admin-btn-primary" onClick={() => { setEditingId(null); setFormData({code: '', discount: '', status: 'Active'}); setShowForm(!showForm); }}>
          <FiPlus /> {showForm ? 'Cancel' : 'Create Coupon'}
        </button>
      </div>

      {showForm && (
        <div className="dashboard-row" style={{marginBottom: '2rem'}}>
          <div className="admin-card">
            <h3>{editingId ? 'Edit Promotion' : 'Add Promotion'}</h3>
            <form className="admin-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Coupon Code</label>
                <input type="text" name="code" value={formData.code} onChange={handleChange} required placeholder="e.g. SUMMER20" />
              </div>
              <div className="form-group">
                <label>Discount Value</label>
                <input type="text" name="discount" value={formData.discount} onChange={handleChange} required placeholder="e.g. 20% or ₹5000" />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select name="status" value={formData.status} onChange={handleChange}>
                  <option value="Active">Active</option>
                  <option value="Expired">Expired</option>
                </select>
              </div>
              <button className="admin-btn-primary" type="submit">
                {editingId ? 'Update Promotion' : 'Save Promotion'}
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="dashboard-row">
        <div className="admin-card" style={{ flex: 1 }}>
          <div className="card-header">
            <h3><FiTag className="mr-2" /> Discount Codes</h3>
          </div>
          {promotions.length === 0 ? (
            <p style={{padding: '1rem'}}>No promotions found.</p>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Discount Value</th>
                  <th>Total Uses</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {promotions.map((promo) => (
                  <tr key={promo._id}>
                    <td><strong>{promo.code}</strong></td>
                    <td>{promo.discount}</td>
                    <td>{promo.usage || 0}</td>
                    <td>
                      <span className={`status-badge status-${promo.status.toLowerCase()}`}>
                        {promo.status}
                      </span>
                    </td>
                    <td>
                      <div style={{display: 'flex', gap: '0.5rem'}}>
                        <button onClick={() => handleEdit(promo)} className="admin-btn-primary" style={{padding: '0.4rem 0.8rem'}}>
                          <FiEdit2 />
                        </button>
                        <button onClick={() => handleDelete(promo._id)} className="admin-btn-danger" style={{padding: '0.4rem 0.8rem'}}>
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPromotions;
