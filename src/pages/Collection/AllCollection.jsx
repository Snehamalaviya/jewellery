import React, { useContext } from 'react';
import './Collection.css'; 
import SectionHeader from '../../components/common/SectionHeader';
import ProductCard from '../../components/common/ProductCard';
import { ShopContext } from '../../context/ShopContext';

const AllCollection = () => {
  const { products, loading } = useContext(ShopContext);

  if (loading) return <div className="section-padding text-center">Loading collection...</div>;

  return (
    <div className="collection-page section-padding bg-light">
      <div className="container">
        <SectionHeader title="All Collections" subtitle="View all products on our website" className="text-center" />
        
        <div style={{ marginTop: '3rem' }}>
          {products.length > 0 ? (
            <div className="collection-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' }}>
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
            <div className="no-results text-center">
              <p>No products available.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AllCollection;
