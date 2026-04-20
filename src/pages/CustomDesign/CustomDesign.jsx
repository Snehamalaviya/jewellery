import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './CustomDesign.css';
import Button from '../../components/common/Button';
import ReviewSection from '../../components/common/ReviewSection';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 }
  }
};

const CustomDesign = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    details: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your custom design request has been submitted. We will contact you shortly.");
    setFormData({ name: '', email: '', details: '' });
  };

  return (
    <div className="custom-design-page">
      <section className="custom-hero">
        <div className="floral-bg"></div>
        <div className="container custom-hero-content">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="hero-text-box"
          >
            <motion.p variants={fadeUp} className="hero-subtitle">YOUR VISION, OUR CRAFTSMANSHIP</motion.p>
            <motion.h1 variants={fadeUp} className="hero-title">Bring Your Dream <br/> Jewelry to Life</motion.h1>
            <motion.p variants={fadeUp} className="hero-description">
              Collaborate with our master artisans to create a bespoke piece that perfectly captures your unique story and style. From initial sketch to final polish, experience the luxury of custom jewelry.
            </motion.p>
            <motion.div variants={fadeUp}>
              <a href="#request-form"><Button variant="outline-gold">Start Your Journey</Button></a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="custom-process section-padding bg-light">
        <div className="container">
          <motion.div 
            className="text-center section-header"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
          >
            <h2>The Bespoke Process</h2>
            <p>Three steps to your perfect piece</p>
          </motion.div>

          <motion.div 
            className="process-grid"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {[
              { num: '01', title: 'Consultation', desc: 'Share your ideas, inspirations, and budget with our design team.' },
              { num: '02', title: '3D Rendering', desc: 'We create detailed sketches and 3D models for your approval.' },
              { num: '03', title: 'Master Crafting', desc: 'Our artisans bring your piece to life using the finest materials.' }
            ].map((step, index) => (
              <motion.div key={index} variants={fadeUp} className="process-card">
                <div className="step-number">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Form Section */}
      <section id="request-form" className="custom-form-section">
        <div className="container form-container-inner">
          <motion.div 
            className="form-image-side"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <img src="/assets/luxury_sketch.png" alt="Jewelry Design Sketch" className="sketch-image" />
          </motion.div>

          <motion.div 
            className="form-content-side"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="glass-form-card">
              <h2>Request a Consultation</h2>
              <p>Tell us about the piece you have in mind.</p>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Design Details & Inspiration</label>
                  <textarea name="details" rows="4" value={formData.details} onChange={handleChange} required placeholder="Describe the style, gemstones, metal, and any special meaning..."></textarea>
                </div>
                <Button variant="dark" type="submit" className="w-full">Submit Request</Button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: '6rem' }}>
        <ReviewSection isCustomDesign={true} />
      </section>
    </div>
  );
};

export default CustomDesign;
