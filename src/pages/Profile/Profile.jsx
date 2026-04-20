import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Profile.css';
import Button from '../../components/common/Button';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('details');
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || {});
  const [formData, setFormData] = useState({ name: user.name || '', email: user.email || '', password: '' });
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const token = localStorage.getItem('token');

  useEffect(() => {
    if (activeTab === 'orders') {
      fetchOrders();
    }
  }, [activeTab]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await axios.get('http://localhost:5000/api/shop/orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(res.data);
    } catch (err) {
      console.error('Error fetching orders', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      setLoading(true);
      const res = await axios.put('http://localhost:5000/api/auth/profile', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const updatedUser = res.data;
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);
      setFormData({ ...formData, password: '' }); // Clear password field
      setMessage('Profile updated successfully!');

      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error updating profile');
    } finally {
      setLoading(false);
    }
  };

  const downloadInvoice = (order) => {
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.setTextColor(201, 160, 99); 
    doc.text('SAYADAN LUXURY', 14, 20);

    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text('Fine Jewelry & Custom Designs', 14, 26);

    // Invoice Info
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text(`INVOICE`, 160, 20);

    doc.setFontSize(10);
    doc.text(`Order ID: #${order._id.substring(order._id.length - 8)}`, 160, 28);
    doc.text(`Date: ${new Date(order.createdAt).toLocaleDateString()}`, 160, 34);

    // Bill To
    doc.setFontSize(12);
    doc.text('Bill To:', 14, 45);
    doc.setFontSize(10);
    doc.text(user.name, 14, 52);
    doc.text(user.email, 14, 58);

    const tableData = order.items.map(item => [
      item.product?.title || 'Product Unavailable',
      item.quantity.toString(),
      `Rs. ${item.priceAtPurchase.toLocaleString('en-IN')}`,
      `Rs. ${(item.priceAtPurchase * item.quantity).toLocaleString('en-IN')}`
    ]);

    doc.autoTable({
      startY: 70,
      head: [['Product', 'Quantity', 'Unit Price', 'Total']],
      body: tableData,
      theme: 'grid',
      headStyles: { fillColor: [26, 26, 26], textColor: [255, 255, 255] },
      styles: { fontSize: 10, cellPadding: 5 }
    });

    // Total
    const finalY = doc.lastAutoTable.finalY || 70;
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text(`Total Amount: Rs. ${order.total.toLocaleString('en-IN')}`, 140, finalY + 15);

    // Footer
    doc.setFontSize(10);
    doc.setTextColor(150, 150, 150);
    doc.text('Thank you for shopping with Sayadan!', 14, finalY + 40);

    doc.save(`Invoice_Sayadan_${order._id.substring(order._id.length - 6)}.pdf`);
  };

  if (!user.name) {
    return <div className="section-padding text-center">Please log in to view your profile.</div>;
  }

  return (
    <div className="profile-page section-padding bg-light">
      <div className="container">
        <div className="profile-header">
          <h1>My Account</h1>
          <p>Welcome back, {user.name.split(' ')[0]}</p>
        </div>

        <div className="profile-container">
          <div className="profile-sidebar">
            <button
              className={`profile-tab ${activeTab === 'details' ? 'active' : ''}`}
              onClick={() => setActiveTab('details')}
            >
              My Details
            </button>
            <button
              className={`profile-tab ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              Order History
            </button>
          </div>

          <div className="profile-content">
            {activeTab === 'details' && (
              <div className="profile-details-card">
                <h3>Personal Information</h3>
                {message && <div className={`profile-message ${message.includes('Error') ? 'error' : 'success'}`}>{message}</div>}

                <form onSubmit={handleUpdateProfile}>
                  <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                  </div><br></br>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                  </div><br></br>
                  <div className="form-group">
                    <label>New Password (leave blank to keep current)</label>
                    <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="••••••••" />
                  </div><br></br>
                  <Button variant="dark" type="submit" disabled={loading}>
                    {loading ? 'Updating...' : 'Save Changes'}
                  </Button>
                </form>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="profile-orders-card">
                <h3>Order History</h3>
                {loading ? (
                  <p>Loading orders...</p>
                ) : orders.length === 0 ? (
                  <div className="empty-orders">
                    <p>You haven't placed any orders yet.</p>
                    <Button variant="outline" onClick={() => window.location.href = '/shop'}>Start Shopping</Button>
                  </div>
                ) : (
                  <div className="orders-list">
                    {orders.map(order => (
                      <div key={order._id} className="order-item">
                        <div className="order-header">
                          <div>
                            <span className="order-id">Order #{order._id.substring(order._id.length - 6)}</span>
                            <span className="order-date">{new Date(order.createdAt).toLocaleDateString()}</span>
                          </div>
                          <span className={`order-status status-${order.status.toLowerCase()}`}>{order.status}</span>
                        </div>

                        <div className="order-products">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="order-product-row">
                              <img src={item.product?.image || '/assets/placeholder.jpg'} alt="product" />
                              <div className="product-info">
                                <h4>{item.product?.title || 'Product Unavailable'}</h4>
                                <p>Qty: {item.quantity}</p>
                              </div>
                              <div className="product-price">₹{(item.priceAtPurchase * item.quantity).toLocaleString('en-IN')}</div>
                            </div>
                          ))}
                        </div>

                        <div className="order-footer">
                          <div className="order-total">
                            <span>Total Amount:</span>
                            <strong>₹{order.total.toLocaleString('en-IN')}</strong>
                          </div>
                          {order.status === 'Delivered' && (
                            <button
                              onClick={() => downloadInvoice(order)}
                              style={{ padding: '0.5rem 1rem', background: '#f8f8f8', border: '1px solid #ddd', cursor: 'pointer', borderRadius: '4px', fontSize: '0.8rem' }}
                            >
                              Download Invoice
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
