import React from 'react';
import './Categories.css';

const categories = [
  { id: 1, title: 'Bracelets', image: '/assets/category1.jpg' },
  { id: 2, title: 'Earrings', image: '/assets/category2.jpg' },
  { id: 3, title: 'Couple Rings', image: '/assets/category3.jpg' },
];

const Categories = () => {
  return (
    <section className="categories section-padding bg-light">
      <div className="container">
        <div className="categories-grid">
          {categories.map((cat) => (
            <div key={cat.id} className="category-card">
              <h3 className="category-title">{cat.title}</h3>
              <div className="category-image-container">
                {cat.image ? (
                  <img src={cat.image} alt={cat.title} />
                ) : (
                  <div className="category-placeholder">
                     <span className="placeholder-text">Image</span>
                  </div>
                )}
              </div>
              <a href={`#${cat.title.toLowerCase()}`} className="category-link">
                Shop Collection <span>&rarr;</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
