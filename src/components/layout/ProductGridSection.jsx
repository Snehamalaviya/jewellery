import React from 'react';
import './ProductGridSection.css';
import SectionHeader from '../common/SectionHeader';
import ProductCard from '../common/ProductCard';
import { motion } from 'framer-motion';

const ProductGridSection = ({ title, products, filterOptions, isDark = true }) => {
  return (
    <section className={`product-grid-section section-padding ${isDark ? 'bg-dark' : 'bg-light'}`}>
      <div className="container">
        <div className="product-grid-header">
          <SectionHeader title={title} isDark={isDark} />
          {filterOptions && (
            <div className="product-filters">
              {filterOptions.map((filter, index) => (
                <button key={index} className={`filter-btn ${index === 0 ? 'active' : ''}`}>
                  {filter}
                </button>
              ))}
            </div>
          )}
        </div>
        
        <div className="product-grid">
          {products.map(product => (
            <div key={product._id || product.id}>
              <ProductCard 
                id={product._id || product.id}
                title={product.title}
                category={product.category}
                price={product.price}
                image={product.image}
                isDark={isDark}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGridSection;
