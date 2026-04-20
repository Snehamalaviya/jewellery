import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './AdminOrders.css';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/admin/orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(res.data);
    } catch (error) {
      console.error('Error fetching admin orders', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/admin/orders/${orderId}/status`, 
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      setOrders(orders.map(order => 
        order._id === orderId ? { ...order, status: newStatus } : order
      ));
    } catch (error) {
      console.error('Error updating order status', error);
      alert('Failed to update status.');
    }
  };

  if (loading) return <div>Loading orders...</div>;

  return (
    <div className="admin-orders">
      <div className="admin-page-header">
        <h1>Order Management</h1>
      </div>

      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Total</th>
              <th>Payment</th>
              <th>Status Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.length > 0 ? (
              orders.map(order => (
                <tr key={order._id}>
                  <td>
                    <span style={{fontFamily: 'monospace', fontWeight: 'bold'}} title={order._id}>
                      #{order._id.substring(0, 8)}
                    </span>
                  </td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td>
                    {order.user ? (
                      <div>
                        <div style={{fontWeight: '500'}}>{order.user.name}</div>
                        <div style={{fontSize: '0.8rem', color: '#64748b'}}>{order.user.email}</div>
                      </div>
                    ) : 'Guest'}
                  </td>
                  <td>{order.items.reduce((acc, item) => acc + item.quantity, 0)} items</td>
                  <td style={{fontWeight: 'bold'}}>₹{order.total.toFixed(2)}</td>
                  <td style={{fontSize: '0.9rem', color: '#64748b'}}>{order.paymentMethod}</td>
                  <td>
                    <select 
                      className={`status-select status-${order.status.toLowerCase()}`}
                      value={order.status}
                      onChange={(e) => handleStatusChange(order._id, e.target.value)}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center" style={{padding: '3rem'}}>
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminOrders;
