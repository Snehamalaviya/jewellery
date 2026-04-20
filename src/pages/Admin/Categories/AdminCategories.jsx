import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import './AdminCategories.css';
import Button from '../../../components/common/Button';

const MySwal = withReactContent(Swal);

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ name: '', description: '', image: '' });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const token = localStorage.getItem('token');

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await axios.get('http://localhost:5000/api/admin/categories', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCategories(res.data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch categories');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/admin/categories/${editingId}`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        MySwal.fire('Updated!', 'Category has been updated.', 'success');
      } else {
        await axios.post('http://localhost:5000/api/admin/categories', formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        MySwal.fire('Added!', 'New category has been added.', 'success');
      }
      setFormData({ name: '', description: '', image: '' });
      setEditingId(null);
      fetchCategories();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving category');
      MySwal.fire('Error', 'Failed to save category', 'error');
    }
  };

  const handleEditClick = (category) => {
    setEditingId(category._id);
    setFormData({
      name: category.name,
      description: category.description || '',
      image: category.image || ''
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData({ name: '', description: '', image: '' });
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
          await axios.delete(`http://localhost:5000/api/admin/categories/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          MySwal.fire('Deleted!', 'Category has been deleted.', 'success');
          fetchCategories();
        } catch (err) {
          MySwal.fire('Error', 'Failed to delete category', 'error');
        }
      }
    });
  };

  if (loading) return <div>Loading Categories...</div>;

  return (
    <div className="admin-categories">
      <h2>Manage Categories</h2>
      
      {error && <div className="admin-error">{error}</div>}

      <div className="admin-categories-content">
        <div className="category-form-card admin-card">
          <h3>{editingId ? 'Edit Category' : 'Add New Category'}</h3>
          <form className="admin-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Category Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea name="description" value={formData.description} onChange={handleChange} rows="3"></textarea>
            </div>
            <div className="form-group">
              <label>Image URL</label>
              <input type="text" name="image" value={formData.image} onChange={handleChange} placeholder="/assets/image.jpg" />
            </div>
            <div style={{display: 'flex', gap: '1rem'}}>
              <button className="admin-btn-primary" type="submit">
                {editingId ? 'Update Category' : 'Add Category'}
              </button>
              {editingId && (
                <button type="button" className="admin-btn-danger" onClick={cancelEdit}>Cancel</button>
              )}
            </div>
          </form>
        </div>

        <div className="category-list-card">
          <h3>Existing Categories</h3>
          {categories.length === 0 ? (
            <p>No categories found.</p>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map(cat => (
                  <tr key={cat._id}>
                    <td><strong>{cat.name}</strong></td>
                    <td>{cat.description || '-'}</td>
                    <td>
                      <div style={{display: 'flex', gap: '0.5rem'}}>
                        <button onClick={() => handleEditClick(cat)} className="admin-btn-primary" style={{padding: '0.4rem 0.8rem'}}>Edit</button>
                        <button onClick={() => handleDelete(cat._id)} className="admin-btn-danger" style={{padding: '0.4rem 0.8rem'}}>Delete</button>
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

export default AdminCategories;
