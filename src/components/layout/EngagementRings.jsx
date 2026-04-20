import React from 'react';
import './EngagementRings.css';
import SectionHeader from '../common/SectionHeader';
import Button from '../common/Button';
import ProductCard from '../common/ProductCard';

const products = [
  { id: 1, title: 'Diamond Earrings', category: 'Earrings', price: 1200.00, image: '/assets/product1.jpg' },
  { id: 2, title: 'Diamond Necklace', category: 'Necklace', price: 1500.00, image: '/assets/product2.jpg' },
];

const EngagementRings = () => {
  return (
    <section className="engagement-rings section-padding bg-light">
      <div className="container">
        <div className="engagement-container">
          <div className="engagement-content">
            <SectionHeader
              title={<>Diamonds &<br />Engagement Ring</>}
            />
            <p className="engagement-description">
              Experience the beauty of timeless pieces crafted with precision and care.
              Our collection features stunning diamonds set in exquisite designs,
              perfect for your special moments. Let us help you find the jewelry of your dreams.
            </p>
            <Button variant="dark">Shop Collection</Button>
          </div>

          <div className="engagement-products">
            {products.map(product => (
              <ProductCard
                key={product.id}
                title={product.title}
                category={product.category}
                price={product.price}
                image={product.image}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EngagementRings;
