import React, { useState } from 'react';
import { FiSave, FiImage, FiSettings, FiMail } from 'react-icons/fi';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import '../Dashboard/Dashboard.css';

const MySwal = withReactContent(Swal);

const AdminSettings = () => {
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState({
    storeName: 'SAYADAN Luxury',
    contactEmail: 'contact@sayadan.com',
    phoneNumber: '+1 800 123 4567',
    announcementBar: 'Free shipping on all orders over ₹50,000',
    heroImage: '/assets/hero.jpg'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings({ ...settings, [name]: value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      MySwal.fire({
        title: 'Settings Saved!',
        text: 'Your global store settings have been updated.',
        icon: 'success',
        confirmButtonColor: '#0f281e'
      });
    }, 1000);
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-page-header">
        <h1>Store Settings</h1>
      </div>

      <div className="dashboard-row">
        <div className="admin-card" style={{ flex: 1 }}>
          <div className="card-header">
            <h3><FiSettings className="mr-2" /> General Information</h3>
          </div>
          <form className="admin-form" onSubmit={handleSave}>
            <div className="form-group">
              <label>Store Name</label>
              <input type="text" name="storeName" value={settings.storeName} onChange={handleChange} required />
            </div>
            
            <div className="form-group">
              <label><FiMail className="mr-2"/> Contact Email</label>
              <input type="email" name="contactEmail" value={settings.contactEmail} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input type="text" name="phoneNumber" value={settings.phoneNumber} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Announcement Bar Text</label>
              <input type="text" name="announcementBar" value={settings.announcementBar} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label><FiImage className="mr-2" /> Hero Banner Image URL</label>
              <input type="text" name="heroImage" value={settings.heroImage} onChange={handleChange} />
            </div>

            <button type="submit" className="admin-btn-primary" disabled={loading}>
              {loading ? 'Saving...' : <><FiSave className="mr-2" /> Save Settings</>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
