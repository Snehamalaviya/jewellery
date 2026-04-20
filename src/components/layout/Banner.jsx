import React from 'react';
import './Banner.css';
import Button from '../common/Button';

const Banner = () => {
  return (
    <section className="banner bg-light">
      <div className="container">
        <div className="banner-container">
          <div className="banner-content">
            <h2 className="banner-title">Get the best<br/>diamonds for<br/>your business</h2>
            <p className="banner-description">
              Our expert team includes diamond setters, gemologists and jewelry experts who will help you find the perfect stone for every occasion.
            </p>
            <Button variant="dark">Find A Store Near You</Button>
          </div>
          <div className="banner-image-wrapper">
             <img src="/assets/model_banner_1776482696594.png" alt="Elegant Model with Jewelry" style={{ width: '100%', maxWidth: '500px', border: '1px solid var(--color-accent-gold)', padding: '1rem' }} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
