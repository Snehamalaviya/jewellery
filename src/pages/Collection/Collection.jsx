import React, { useState, useContext } from 'react';
import './Collection.css';
import SectionHeader from '../../components/common/SectionHeader';
import ProductCard from '../../components/common/ProductCard';
import { ShopContext } from '../../context/ShopContext';
import { FiSliders, FiChevronDown } from 'react-icons/fi';
import axios from 'axios';

const materials = ['All', 'Silver', 'Gold', 'Diamond'];

const Collection = () => {
  const { products, loading } = useContext(ShopContext);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedMaterial, setSelectedMaterial] = useState('All');
  const [dbCategories, setDbCategories] = useState(['All']);
  const [sortBy, setSortBy] = useState('newest');

  React.useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/shop/categories');
        const catNames = res.data.map(c => c.name);
        setDbCategories(['All', ...catNames]);
      } catch (err) {
        console.error('Error fetching categories:', err);
      }
    };
    fetchCategories();
  }, []);

  if (loading) return <div className="section-padding text-center">Loading collection...</div>;

  // Filter logic
  let filteredProducts = products.filter(product => {
    const categoryMatch = selectedCategory === 'All' || product.category === selectedCategory;
    const materialMatch = selectedMaterial === 'All' || product.material === selectedMaterial;
    return categoryMatch && materialMatch;
  });

  // Sort logic
  if (sortBy === 'price-low') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else {
    filteredProducts.reverse();
  }

  return (
    <div className="collection-page bg-light">
     
      <div className="collection-banner">
        <div className="collection-banner-content">
          <h1>Discover Your Style</h1>
          <p>Explore our exclusive collection of fine luxury jewelry</p>
        </div>
      </div>

      <div className="container">
        
        <div className="collection-layout">
          <aside className="collection-sidebar">
            <div className="filter-group">
              <h3>Category</h3>
              <ul className="filter-list">
                {dbCategories.map(cat => (
                  <li key={cat}>
                    <button 
                      className={`filter-text-btn ${selectedCategory === cat ? 'active' : ''}`}
                      onClick={() => setSelectedCategory(cat)}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="filter-group">
              <h3>Material</h3>
              <ul className="filter-list">
                {materials.map(mat => (
                  <li key={mat}>
                    <button 
                      className={`filter-text-btn ${selectedMaterial === mat ? 'active' : ''}`}
                      onClick={() => setSelectedMaterial(mat)}
                    >
                      {mat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            <button 
              className="clear-filters-btn"
              onClick={() => { setSelectedCategory('All'); setSelectedMaterial('All'); }}
            >
              Clear All Filters
            </button>
          </aside>

          {/* Main Product Grid */}
          <main className="collection-main">
            <div className="collection-results-header">
              <p className="results-count">Showing {filteredProducts.length} results</p>
              
              <div className="sort-dropdown-container">
                <label>Sort By:</label>
                <div className="select-wrapper">
                  <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    <option value="newest">Newest Arrivals</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>
                  <FiChevronDown className="select-icon" />
                </div>
              </div>
            </div>
            
            {filteredProducts.length > 0 ? (
              <div className="collection-grid">
                {filteredProducts.map(product => (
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
              <div className="no-results">
                <p>No products found matching your filters.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Collection;
