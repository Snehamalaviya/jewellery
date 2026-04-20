import React, { useContext, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext';
import { FiHeart, FiMaximize } from 'react-icons/fi';
import ProductCard from '../../components/common/ProductCard';
import ReviewSection from '../../components/common/ReviewSection';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, toggleWishlist, wishlist } = useContext(ShopContext);

  const [product, setProduct] = useState(null);
  const [suggestedProducts, setSuggestedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [show360, setShow360] = useState(false);
  const [zoomStyle, setZoomStyle] = useState({});

  useEffect(() => {
    window.scrollTo(0, 0); 
    if (products.length > 0) {
      const foundProduct = products.find(p => p._id === id);
      if (foundProduct) {
        setProduct(foundProduct);
        const suggestions = products
          .filter(p => p.category === foundProduct.category && p._id !== id)
          .slice(0, 4);
        setSuggestedProducts(suggestions);
      } else {
        navigate('/collection');
      }
    }
  }, [id, products, navigate]);

  if (!product) {
    return <div className="section-padding text-center">Loading product...</div>;
  }

  const isWishlisted = wishlist?.products?.some(p => p._id === id || p === id);

  const handleQuantityChange = (type) => {
    if (type === 'decrease' && quantity > 1) {
      setQuantity(prev => prev - 1);
    } else if (type === 'increase') {
      setQuantity(prev => prev + 1);
    }
  };

  const handleAddToCart = () => {
    addToCart(product._id, quantity);
  };

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.target.getBoundingClientRect();
    const x = (e.clientX - left) / width * 100;
    const y = (e.clientY - top) / height * 100;
    setZoomStyle({ transformOrigin: `${x}% ${y}%` });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ transformOrigin: 'center center' });
  };

  return (
    <div className="product-details-page section-padding bg-light">
      <div className="container">
        <div className="product-details-layout">
          <div className="product-details-image">
            <div 
              className="product-image-container"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <img src={product.image} alt={product.title} style={zoomStyle} />
            </div>
            <button className="view-360-btn" onClick={() => setShow360(true)}>
              <FiMaximize /> 360° View
            </button>
          </div>
          <div className="product-details-info">
            <div className="shipping-notice">
              <span className="dot"></span> Made to order - ships in 10 to 15 business days
            </div>

            <h1 className="product-details-title">{product.title}</h1>

            <div className="product-rating">
              <span className="stars-score">✔ 4.7</span>
              <span className="stars">★★★★★</span>
              <span className="reviews">4.7 out of 5 stars based on 2283 reviews</span>
            </div>

            <div className="product-details-price">
              ₹ {Number(product.price).toLocaleString()}
            </div>

            <div className="points-banner">
              ✨ Earn upto {Math.floor(product.price)} Points on this purchase ⓘ
            </div>

            <div className="quantity-section">
              <label>Quantity</label>
              <div className="quantity-controls-large">
                <button onClick={() => handleQuantityChange('decrease')} disabled={quantity <= 1}>−</button>
                <span>{quantity}</span>
                <button onClick={() => handleQuantityChange('increase')}>+</button>
              </div>
            </div>

            <div className="action-buttons">
              <button
                className={`wishlist-icon-btn ${isWishlisted ? 'active' : ''}`}
                onClick={() => toggleWishlist(product._id)}
                title="Wishlist"
              >
                <FiHeart fill={isWishlisted ? '#c9a063' : 'none'} color={isWishlisted ? '#c9a063' : '#333'} size={24} />
              </button>
              <button className="add-to-cart-large-btn" onClick={handleAddToCart}>
                Add to cart
              </button>
            </div>

            <div className="product-perks">
              <div className="perk">
                <span className="perk-icon">🛍️</span>
                <span>1 year warranty</span>
              </div>
              <div className="perk">
                <span className="perk-icon">🚚</span>
                <span>Free Shipping on orders above <strong>₹2000</strong></span>
              </div>
              <div className="perk">
                <span className="perk-icon">📦</span>
                <span>Easy returns within <strong>14 Days</strong></span>
              </div>
            </div>

          </div>
        </div>

        <ReviewSection productId={id} />
        {suggestedProducts.length > 0 && (
          <div className="suggested-products-section">
            <h2>You May Also Like</h2>
            <div className="suggested-grid">
              {suggestedProducts.map(p => (
                <ProductCard 
                  key={p._id}
                  id={p._id}
                  title={p.title}
                  category={p.category}
                  price={p.price}
                  image={p.image}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 360 Degree View Modal Placeholder */}
      <div className={`modal-overlay-360 ${show360 ? 'active' : ''}`}>
        <div className="modal-content-360">
          <button className="close-360-btn" onClick={() => setShow360(false)}>&times;</button>
          <img src={product.image} alt="360 View" />
          <p className="interaction-hint">Interactive 360° view simulated</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
