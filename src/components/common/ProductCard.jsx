import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';
import Button from './Button';
import { ShopContext } from '../../context/ShopContext';
import { FiHeart } from 'react-icons/fi';

const ProductCard = ({ id, image, title, category, price, isDark = false, hideAddToCart = false }) => {
  const { addToCart, toggleWishlist, wishlist } = useContext(ShopContext);

  const isWishlisted = wishlist?.products?.some(p => p._id === id || p === id);

  return (
    <div className={`product-card ${isDark ? 'dark-theme' : ''}`}>
      <div className="product-image-container">
        <Link to={`/product/${id}`} style={{ display: 'block', width: '100%', height: '100%' }}>
          {image ? (
            <img src={image} alt={title} className="product-image" />
          ) : (
            <div className="product-placeholder"></div>
          )}
        </Link>
      </div>
      <div className="product-details">
        <p className="product-category">{category}</p>
        <Link to={`/product/${id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
          <h3 className="product-title">{title}</h3>
        </Link>
        <div className="product-price-wrapper">
          <span className="product-price">₹{Number(price).toLocaleString('en-IN')}</span>
        </div>
        {!hideAddToCart && (
          <button className="add-to-cart-full-btn" onClick={() => addToCart(id)}>
            Add to Bag
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
