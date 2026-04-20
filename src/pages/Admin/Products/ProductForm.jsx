import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiArrowLeft } from 'react-icons/fi';

const ProductForm = ({ product, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    category: 'Ring',
    material: 'Gold',
    price: '',
    quantity: '',
    image: '',
    description: ''
  });
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/admin/categories', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setCategories(res.data);
      } catch (err) {
        console.error('Error fetching categories:', err);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    if (product) {
      setFormData({
        title: product.title || '',
        category: product.category || 'Ring',
        material: product.material || 'Gold',
        price: product.price || '',
        quantity: product.quantity !== undefined ? product.quantity : '',
        image: product.image || '',
        description: product.description || ''
      });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };

      if (product) {
        // Edit
        await axios.put(`http://localhost:5000/api/admin/products/${product._id}`, formData, config);
        alert('Product updated successfully!');
      } else {
        // Add
        await axios.post('http://localhost:5000/api/admin/products', formData, config);
        alert('Product added successfully!');
      }
      onClose();
    } catch (error) {
      console.error('Error saving product', error);
      alert('Failed to save product. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-product-form">
      <div className="admin-page-header">
        <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
          <button onClick={onClose} style={{background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', display: 'flex', alignItems: 'center'}}>
            <FiArrowLeft />
          </button>
          <h1>{product ? 'Edit Product' : 'Add New Product'}</h1>
        </div>
      </div>

      <div className="admin-card">
        <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
          
          <div style={{display: 'flex', gap: '2rem'}}>
            <div style={{flex: 2, display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
              
              <div>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '500'}}>Product Title</label>
                <input 
                  type="text" 
                  name="title" 
                  value={formData.title} 
                  onChange={handleChange} 
                  required 
                  style={{width: '100%', padding: '0.8rem', border: '1px solid #e2e8f0', borderRadius: '4px'}}
                />
              </div>

              <div style={{display: 'flex', gap: '1rem'}}>
                <div style={{flex: 1}}>
                  <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '500'}}>Category</label>
                  <select 
                    name="category" 
                    value={formData.category} 
                    onChange={handleChange}
                    style={{width: '100%', padding: '0.8rem', border: '1px solid #e2e8f0', borderRadius: '4px'}}
                  >
                    {categories.length === 0 ? (
                      <option value="Ring">Ring</option>
                    ) : (
                      categories.map(cat => (
                        <option key={cat._id} value={cat.name}>{cat.name}</option>
                      ))
                    )}
                  </select>
                </div>
                
                <div style={{flex: 1}}>
                  <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '500'}}>Material</label>
                  <select 
                    name="material" 
                    value={formData.material} 
                    onChange={handleChange}
                    style={{width: '100%', padding: '0.8rem', border: '1px solid #e2e8f0', borderRadius: '4px'}}
                  >
                    <option value="Gold">Gold</option>
                    <option value="Silver">Silver</option>
                    <option value="Diamond">Diamond</option>
                  </select>
                </div>

                <div style={{flex: 1}}>
                  <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '500'}}>Price (₹)</label>
                  <input 
                    type="number" 
                    name="price" 
                    value={formData.price} 
                    onChange={handleChange} 
                    required 
                    min="0"
                    step="0.01"
                    style={{width: '100%', padding: '0.8rem', border: '1px solid #e2e8f0', borderRadius: '4px'}}
                  />
                </div>

                <div style={{flex: 1}}>
                  <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '500'}}>Quantity</label>
                  <input 
                    type="number" 
                    name="quantity" 
                    value={formData.quantity} 
                    onChange={handleChange} 
                    required 
                    min="0"
                    step="1"
                    style={{width: '100%', padding: '0.8rem', border: '1px solid #e2e8f0', borderRadius: '4px'}}
                  />
                </div>
              </div>

              <div>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '500'}}>Description</label>
                <textarea 
                  name="description" 
                  value={formData.description} 
                  onChange={handleChange} 
                  rows="5"
                  style={{width: '100%', padding: '0.8rem', border: '1px solid #e2e8f0', borderRadius: '4px'}}
                />
              </div>

            </div>

            <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
              <div>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '500'}}>Image URL</label>
                <input 
                  type="text" 
                  name="image" 
                  value={formData.image} 
                  onChange={handleChange} 
                  required 
                  placeholder="/assets/image.jpg"
                  style={{width: '100%', padding: '0.8rem', border: '1px solid #e2e8f0', borderRadius: '4px', marginBottom: '1rem'}}
                />
                
                {formData.image && (
                  <div style={{border: '1px dashed #cbd5e1', padding: '1rem', borderRadius: '4px', textAlign: 'center'}}>
                    <img 
                      src={formData.image} 
                      alt="Preview" 
                      style={{maxWidth: '100%', maxHeight: '250px', objectFit: 'contain'}}
                      onError={(e) => {e.target.style.display='none';}}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          <div style={{borderTop: '1px solid #e2e8f0', paddingTop: '1.5rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem'}}>
            <button type="button" onClick={onClose} style={{padding: '0.8rem 2rem', background: 'white', border: '1px solid #e2e8f0', cursor: 'pointer', borderRadius: '4px'}}>
              Cancel
            </button>
            <button type="submit" disabled={loading} style={{padding: '0.8rem 2rem', background: 'black', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px'}}>
              {loading ? 'Saving...' : 'Save Product'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default ProductForm;
