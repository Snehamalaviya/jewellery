import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import Swal from 'sweetalert2';
import { FiStar } from 'react-icons/fi';
import Button from './Button';
import './ReviewSection.css';

const ReviewSection = ({ productId, isCustomDesign = false }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ rating: 5, comment: '' });

  useEffect(() => {
    fetchReviews();
  }, [productId, isCustomDesign]);

  const fetchReviews = async () => {
    try {
      const endpoint = isCustomDesign 
        ? 'http://localhost:5000/api/shop/reviews/custom-design'
        : `http://localhost:5000/api/shop/reviews/product/${productId}`;
        
      const res = await axios.get(endpoint);
      setReviews(res.data);
    } catch (err) {
      console.error('Error fetching reviews:', err);
    } finally {
      setLoading(false);
    }
  };

  const getHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      headers: { Authorization: `Bearer ${token}` }
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    
    if (!token) {
      Swal.fire({
        title: 'Authentication Required',
        text: 'Please log in to submit a review.',
        icon: 'warning',
        confirmButtonColor: '#c9a063'
      });
      return;
    }

    if (formData.comment.trim() === '') {
      Swal.fire('Error', 'Please enter a comment.', 'error');
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/shop/reviews', {
        productId: isCustomDesign ? null : productId,
        isCustomDesign,
        rating: formData.rating,
        comment: formData.comment
      }, getHeaders());

      setReviews([res.data, ...reviews]);
      setShowForm(false);
      setFormData({ rating: 5, comment: '' });
      
      Swal.fire({
        title: 'Review Submitted!',
        text: 'Thank you for your feedback.',
        icon: 'success',
        confirmButtonColor: '#c9a063'
      });

    } catch (err) {
      const message = err.response?.data?.message || 'Failed to submit review.';
      Swal.fire({
        title: 'Cannot Submit Review',
        text: message,
        icon: 'error',
        confirmButtonColor: '#1a1a1a'
      });
    }
  };

  const renderStars = (rating, isInteractive = false) => {
    return (
      <div className="stars-container">
        {[1, 2, 3, 4, 5].map((star) => (
          <FiStar 
            key={star}
            className={`star-icon ${star <= rating ? 'filled' : ''} ${isInteractive ? 'interactive' : ''}`}
            onClick={() => isInteractive && setFormData({...formData, rating: star})}
          />
        ))}
      </div>
    );
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  return (
    <div className={`review-section ${isCustomDesign ? 'custom-design-reviews' : ''}`}>
      <div className="review-header">
        <h2>{isCustomDesign ? 'Client Testimonials' : 'Customer Reviews'}</h2>
        {!isCustomDesign && (
          <Button variant="outline-dark" onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancel Review' : 'Write a Review'}
          </Button>
        )}
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.form 
            className="review-form glass-panel"
            initial={{ opacity: 0, height: 0, overflow: 'hidden' }}
            animate={{ opacity: 1, height: 'auto', overflow: 'visible' }}
            exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
            onSubmit={handleSubmit}
          >
            <div className="form-group">
              <label>Your Rating</label>
              {renderStars(formData.rating, true)}
            </div>
            <div className="form-group">
              <label>Your Review</label>
              <textarea 
                rows="4" 
                placeholder="Share your experience..." 
                value={formData.comment}
                onChange={(e) => setFormData({...formData, comment: e.target.value})}
              />
            </div>
            <Button variant="dark" type="submit">Submit Review</Button>
          </motion.form>
        )}
      </AnimatePresence>

      {loading ? (
        <p className="text-muted">Loading reviews...</p>
      ) : reviews.length > 0 ? (
        <div className="reviews-grid">
          {reviews.map((review, idx) => (
            <motion.div 
              key={review._id} 
              className="review-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="review-card-header">
                <div className="reviewer-avatar">
                  {getInitials(review.user?.name)}
                </div>
                <div className="reviewer-info">
                  <h4>{review.user?.name || 'Anonymous'}</h4>
                  <span className="verified-badge">✓ Verified Buyer</span>
                </div>
                <div className="review-rating-top">
                  {renderStars(review.rating)}
                </div>
              </div>
              <p className="review-comment">"{review.comment}"</p>
              <span className="review-date">
                {new Date(review.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </span>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="no-reviews-box">
          <p>No reviews yet. Be the first to share your experience!</p>
        </div>
      )}
    </div>
  );
};

export default ReviewSection;
