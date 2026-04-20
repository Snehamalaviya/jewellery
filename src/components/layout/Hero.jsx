import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './Hero.css';
import Button from '../common/Button';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

const sliderImages = [
  '/assets/hero_necklace_1776482674005.png',
  '/assets/slider_ring.png',
  '/assets/slider_earrings.png'
];

const Hero = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % sliderImages.length);
    }, 4000); 

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero bg-dark">
      <div className="container hero-container">
        <motion.div 
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p variants={itemVariants} className="hero-subtitle">CLASSIC & ELEGANT</motion.p>
          <motion.h1 variants={itemVariants} className="hero-title">The Perfect<br />Jewels For You</motion.h1>
          <motion.p variants={itemVariants} className="hero-description">
            Discover our stunning collection of exquisitely crafted fine jewelry, designed to add a touch of brilliance to every moment.
          </motion.p>
          <motion.div variants={itemVariants} className="hero-buttons">
            <Button variant="primary" onClick={() => navigate('/shop')}>Shop Now</Button>
            <Button variant="outline" onClick={() => navigate('/collection')}>Explore More</Button>
          </motion.div>

          <div className="hero-pagination">
          </div>
        </motion.div>
        
        <div className="hero-visual-container" style={{ position: 'relative', padding: '20px' }}>
         
          <div style={{
            position: 'absolute',
            top: '-40px',
            left: '-40px',
            right: '-40px',
            bottom: '-40px',
            backgroundImage: "url('/assets/floral-border.webp')",
            backgroundSize: 'contain',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            zIndex: 10,
            opacity: 0.8,
            pointerEvents: 'none',
            mixBlendMode: 'multiply' 
          }}></div>

          <motion.div 
            className="hero-image-wrapper"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          style={{ 
            position: 'relative', 
            maxWidth: '500px', 
            borderRadius: '50%', 
            border: '1px dashed rgba(201, 160, 99, 0.5)',
            overflow: 'hidden',
            display: 'flex'
          }}
        >
          <img 
            src={sliderImages[0]} 
            alt="Placeholder" 
            style={{ width: '100%', opacity: 0, display: 'block' }} 
          />
          
          <AnimatePresence>
            <motion.img 
              key={currentIndex}
              src={sliderImages[currentIndex]} 
              alt="Luxury Jewelry" 
              className="hero-image" 
              style={{ 
                position: 'absolute', 
                top: 0, 
                left: 0, 
                width: '100%', 
                height: '100%', 
                objectFit: 'cover' 
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
            />
          </AnimatePresence>
        </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
