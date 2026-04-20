import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FiEdit2, FiTrash2, FiPlus } from 'react-icons/fi';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import ProductForm from './ProductForm';

const MySwal = withReactContent(Swal);

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/admin/products', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProducts(res.data);
    } catch (error) {
      console.error('Error fetching admin products', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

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
          const token = localStorage.getItem('token');
          await axios.delete(`http://localhost:5000/api/admin/products/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          setProducts(products.filter(p => p._id !== id));
          MySwal.fire('Deleted!', 'Product has been deleted.', 'success');
        } catch (error) {
          console.error('Error deleting product', error);
          MySwal.fire('Error', 'Failed to delete product.', 'error');
        }
      }
    });
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleAddNew = () => {
    setEditingProduct(null);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingProduct(null);
    fetchProducts(); 
  };

  if (loading) return <div>Loading products...</div>;

  if (showForm) {
    return <ProductForm product={editingProduct} onClose={handleFormClose} />;
  }

  return (
    <div className="admin-products">
      <div className="admin-page-header">
        <h1>Products Management</h1>
        <button className="submit-btn" style={{padding: '0.8rem 2rem', border: 'none', background: 'black', color: 'white'}} onClick={handleAddNew}>
          <FiPlus style={{marginRight: '8px'}} /> Add New Product
        </button>
      </div>

      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product._id}>
                <td>
                  <img src={product.image} alt={product.title} style={{width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px'}} />
                </td>
                <td>{product.title}</td>
                <td>{product.category}</td>
                <td>₹{product.price.toFixed(2)}</td>
                <td>
                  <span style={{
                    fontWeight: 'bold', 
                    color: product.quantity > 0 ? '#10b981' : '#ef4444'
                  }}>
                    {product.quantity !== undefined ? product.quantity : 0}
                  </span>
                </td>
                <td>
                  <div style={{display: 'flex', gap: '1rem'}}>
                    <button onClick={() => handleEdit(product)} style={{background: 'none', border: 'none', color: '#3b82f6', cursor: 'pointer', fontSize: '1.2rem'}}>
                      <FiEdit2 />
                    </button>
                    <button onClick={() => handleDelete(product._id)} style={{background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '1.2rem'}}>
                      <FiTrash2 />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminProducts;
