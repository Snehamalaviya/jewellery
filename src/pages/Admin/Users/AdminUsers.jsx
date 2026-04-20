import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FiLock, FiUnlock, FiShield } from 'react-icons/fi';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/admin/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(res.data);
    } catch (error) {
      console.error('Error fetching users', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleToggleBlock = async (userId, isAdmin, isBlocked) => {
    if (isAdmin) {
      alert("You cannot block an Administrator account.");
      return;
    }

    const action = isBlocked ? "unblock" : "block";
    if (window.confirm(`Are you sure you want to ${action} this user?`)) {
      try {
        const token = localStorage.getItem('token');
        await axios.put(`http://localhost:5000/api/admin/users/${userId}/block`, {}, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        // Update local state
        setUsers(users.map(user => 
          user._id === userId ? { ...user, isBlocked: !user.isBlocked } : user
        ));
      } catch (error) {
        console.error('Error updating user block status', error);
        alert(`Failed to ${action} user.`);
      }
    }
  };

  if (loading) return <div>Loading users...</div>;

  return (
    <div className="admin-users">
      <div className="admin-page-header">
        <h1>User Management</h1>
      </div>

      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Joined Date</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map(user => (
                <tr key={user._id}>
                  <td style={{fontWeight: '500'}}>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                  <td>
                    {user.isAdmin ? (
                      <span style={{display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#8b5cf6', fontWeight: 'bold', fontSize: '0.85rem', textTransform: 'uppercase'}}>
                        <FiShield /> Admin
                      </span>
                    ) : (
                      <span style={{color: '#64748b', fontSize: '0.9rem'}}>Customer</span>
                    )}
                  </td>
                  <td>
                    <span style={{
                      padding: '4px 8px', 
                      borderRadius: '12px', 
                      fontSize: '0.8rem', 
                      fontWeight: 'bold',
                      backgroundColor: user.isBlocked ? '#fef2f2' : '#ecfdf5',
                      color: user.isBlocked ? '#ef4444' : '#10b981'
                    }}>
                      {user.isBlocked ? 'Blocked' : 'Active'}
                    </span>
                  </td>
                  <td>
                    <button 
                      onClick={() => handleToggleBlock(user._id, user.isAdmin, user.isBlocked)}
                      disabled={user.isAdmin}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        background: 'none',
                        border: '1px solid',
                        borderColor: user.isAdmin ? '#e2e8f0' : (user.isBlocked ? '#10b981' : '#ef4444'),
                        color: user.isAdmin ? '#94a3b8' : (user.isBlocked ? '#10b981' : '#ef4444'),
                        padding: '0.4rem 0.8rem',
                        borderRadius: '4px',
                        cursor: user.isAdmin ? 'not-allowed' : 'pointer',
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.85rem',
                        fontWeight: '600'
                      }}
                    >
                      {user.isBlocked ? <><FiUnlock /> Unblock</> : <><FiLock /> Block</>}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center" style={{padding: '3rem'}}>
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsers;
