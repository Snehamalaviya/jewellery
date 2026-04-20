import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../../components/common/SectionHeader';
import Button from '../../components/common/Button';
import { FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! Our team will get back to you shortly.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.2, delayChildren: 0.2 } 
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="contact-page section-padding bg-light">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader title="Contact Us" subtitle="We'd love to hear from you" className="text-center" />
        </motion.div>

        <motion.div 
          className="contact-layout"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          
          <motion.div className="contact-info-section" variants={itemVariants}>
            <div className="info-card luxury-card">
              <h3 className="contact-subtitle">Our Store</h3>
              <p className="contact-text mb-4">Experience the epitome of luxury at our flagship boutique. Schedule a private consultation or walk in to view our exclusive collections.</p>
              
              <div className="info-list">
                <div className="info-item">
                  <div className="info-icon-wrapper"><FiMapPin className="info-icon" /></div>
                  <div>
                    <h4>Address</h4>
                    <p>123 Luxury Lane, Suite 400<br/>New York, NY 10012</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon-wrapper"><FiPhone className="info-icon" /></div>
                  <div>
                    <h4>Phone</h4>
                    <p>+1 (555) 123-4567<br/>+1 (555) 987-6543</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon-wrapper"><FiMail className="info-icon" /></div>
                  <div>
                    <h4>Email</h4>
                    <p>support@sayadan.com<br/>sales@sayadan.com</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon-wrapper"><FiClock className="info-icon" /></div>
                  <div>
                    <h4>Business Hours</h4>
                    <p>Monday - Friday: 10am - 8pm<br/>Saturday: 10am - 6pm<br/>Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div className="contact-form-section" variants={itemVariants}>
            <div className="luxury-form-wrapper">
              <h3 className="contact-subtitle">Get in Touch</h3>
              <p className="contact-text">Fill out the form below and our customer service team will respond within 24 hours.</p>
              
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Your full name" />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="Your email address" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Subject</label>
                  <input type="text" name="subject" value={formData.subject} onChange={handleChange} required placeholder="How can we help?" />
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea name="message" rows="5" value={formData.message} onChange={handleChange} required placeholder="Write your message here..."></textarea>
                </div>
                <Button variant="dark" type="submit" className="submit-btn w-100">Send Message</Button>
              </form>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
