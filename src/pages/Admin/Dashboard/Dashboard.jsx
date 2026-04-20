import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FiDollarSign, FiShoppingBag, FiUsers, FiBox } from 'react-icons/fi';
import './Dashboard.css';
import DashboardAnalytics from './DashboardAnalytics';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalSales: 0,
    recentOrders: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/admin/dashboard', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setStats(res.data);
      } catch (error) {
        console.error('Error fetching dashboard stats', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <div>Loading dashboard...</div>;

  const statCards = [
    { title: 'Total Sales', value: `₹${stats.totalSales ? stats.totalSales.toLocaleString(undefined, {minimumFractionDigits: 2}) : '0.00'}`, icon: <FiDollarSign />, color: '#10b981' },
    { title: 'Total Orders', value: stats.totalOrders || 0, icon: <FiShoppingBag />, color: '#3b82f6' },
    { title: 'Total Customers', value: stats.totalUsers || 0, icon: <FiUsers />, color: '#8b5cf6' },
    { title: 'Total Products', value: stats.totalProducts || 0, icon: <FiBox />, color: '#f59e0b' },
    { title: 'Pending Orders', value: stats.pendingOrders || 0, icon: <FiShoppingBag />, color: '#b45309' },
    { title: 'Completed Orders', value: stats.completedOrders || 0, icon: <FiShoppingBag />, color: '#047857' },
  ];

  return (
    <div className="admin-dashboard">
      <div className="admin-page-header">
        <h1>Dashboard Overview</h1>
      </div>

      <div className="stats-grid">
        {statCards.map((card, index) => (
          <div key={index} className="stat-card admin-card">
            <div className="stat-icon" style={{ backgroundColor: `${card.color}15`, color: card.color }}>
              {card.icon}
            </div>
            <div className="stat-details">
              <p className="stat-title">{card.title}</p>
              <h3 className="stat-value">{card.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-row">
        <div className="recent-orders admin-card">
          <div className="card-header">
            <h3>Recent Orders</h3>
          </div>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentOrders.length > 0 ? (
                stats.recentOrders.map(order => (
                  <tr key={order._id}>
                    <td>#{order._id.substring(0, 8)}</td>
                    <td>{order.user ? order.user.name : 'Guest'}</td>
                    <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td>₹{order.total.toFixed(2)}</td>
                    <td>
                      <span className={`status-badge status-${order.status.toLowerCase()}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center" style={{padding: '2rem'}}>No recent orders found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <DashboardAnalytics />
    </div>
  );
};

export default Dashboard;
