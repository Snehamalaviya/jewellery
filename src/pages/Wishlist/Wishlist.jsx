import React, { useContext } from 'react';
import { ShopContext } from '../../context/ShopContext';
import SectionHeader from '../../components/common/SectionHeader';
import ProductCard from '../../components/common/ProductCard';
import './Wishlist.css';

const Wishlist = () => {
  const { wishlist, loading, removeFromWishlist } = useContext(ShopContext);

  if (loading) return <div className="section-padding text-center">Loading wishlist...</div>;

  const products = wishlist?.products || [];

  return (
    <div className="wishlist-page section-padding bg-light">
      <div className="container">
        <SectionHeader title="Your Wishlist" className="text-center" />

        {products.length > 0 ? (
          <div className="wishlist-grid">
            {products.map(product => (
              <ProductCard
                key={product._id}
                id={product._id}
                title={product.title}
                category={product.category}
                price={product.price}
                image={product.image}
                isDark={false}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state text-center" style={{ padding: '5rem 0', color: 'var(--color-text-muted)' }}>
            <h3>Your wishlist is empty</h3>
            <p>Save items you love to your wishlist.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
