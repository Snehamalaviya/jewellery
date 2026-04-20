import React, { useState, useEffect, useContext } from 'react';
import './Navbar.css';
import { FiSearch, FiUser, FiShoppingCart, FiMenu, FiX, FiLogOut, FiHeart } from 'react-icons/fi';

import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
  // Search state
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  
  const location = useLocation();
  const navigate = useNavigate();
  const { cart, wishlist, fetchCartAndWishlist } = useContext(ShopContext);

  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    if (user) {
      fetchCartAndWishlist();
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
    window.location.reload();
  };

  useEffect(() => {
    const fetchSearchResults = async () => {
      if (searchQuery.length < 2) {
        setSearchResults([]);
        return;
      }
      try {
        const res = await fetch(`http://localhost:5000/api/shop/search?q=${searchQuery}`);
        const data = await res.json();
        setSearchResults(data);
      } catch (err) {
        console.error('Search error:', err);
      }
    };
    const timeoutId = setTimeout(fetchSearchResults, 300);
    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  if (location.pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <>
      {/* Announcement Bar */}
      <div className="announcement-bar">
        <div className="container announcement-content">
          <div className="announcement-left">SAYADAN</div>
          <div className="announcement-center">Sale is Live - Flat 20% Off</div>
          <div className="announcement-right">
            <span>f</span>
            <span>p</span>
            <span>i</span>
            <span>yt</span>
          </div>
        </div>
      </div>

      <motion.nav 
        className={`navbar ${isScrolled ? 'scrolled' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container navbar-container">
        <div className="navbar-logo">
          <h1>SAYADAN</h1>
        </div>

        <div className={`navbar-links ${isMobileMenuOpen ? 'active' : ''}`}>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/collection">Collection</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/custom-design">Custom Design</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="navbar-icons">
          <div className="search-container" style={{ position: 'relative' }}>
            {isSearchOpen ? (
              <div className="search-input-wrapper">
                <input 
                  type="text" 
                  placeholder="Search..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                  style={{
                    padding: '0.4rem 0.8rem',
                    borderRadius: '4px',
                    border: '1px solid var(--color-border)',
                    outline: 'none',
                    width: '200px'
                  }}
                />
                <button aria-label="Close Search" onClick={() => { setIsSearchOpen(false); setSearchQuery(''); }} style={{ marginLeft: '0.5rem', background: 'none', border: 'none', cursor: 'pointer' }}>
                  <FiX />
                </button>
              </div>
            ) : (
              <button aria-label="Search" onClick={() => setIsSearchOpen(true)}><FiSearch /></button>
            )}

            {isSearchOpen && searchResults.length > 0 && (
              <div className="search-dropdown" style={{
                position: 'absolute', top: '45px', right: '0', background: 'white', width: '300px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.1)', borderRadius: '6px', zIndex: 100, padding: '1rem',
                maxHeight: '400px', overflowY: 'auto'
              }}>
                {searchResults.map(product => (
                  <div 
                    key={product._id} 
                    className="search-item"
                    onClick={() => {
                      navigate(`/product/${product._id}`);
                      setIsSearchOpen(false);
                      setSearchQuery('');
                    }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.5rem 0',
                      borderBottom: '1px solid #f0f0f0', cursor: 'pointer'
                    }}
                  >
                    <img src={product.image} alt={product.title} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                    <div>
                      <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: 600 }}>{product.title}</p>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--color-accent-gold)' }}>₹{product.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Link to="/wishlist" aria-label="Wishlist" style={{ position: 'relative' }}>
            <FiHeart />
            {wishlist?.products?.length > 0 && (
              <span style={{ position: 'absolute', top: '-8px', right: '-8px', background: '#ef4444', color: 'white', borderRadius: '50%', width: '16px', height: '16px', fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {wishlist.products.length}
              </span>
            )}
          </Link>

          <Link to="/cart" aria-label="Shopping cart" style={{ position: 'relative' }}>
            <FiShoppingCart />
            {cart?.items?.length > 0 && (
              <span style={{ position: 'absolute', top: '-8px', right: '-8px', background: '#ef4444', color: 'white', borderRadius: '50%', width: '16px', height: '16px', fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {cart.items.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            )}
          </Link>

          {user ? (
            <div className="navbar-user-dropdown" style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <div 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                style={{
                  width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--color-accent-gold)', 
                  color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', 
                  fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer'
                }}>
                {user.name.charAt(0).toUpperCase()}
              </div>
              
              {isDropdownOpen && (
                <div className="user-dropdown-menu" style={{ position: 'absolute', top: '45px', right: '0', background: 'white', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', borderRadius: '6px', padding: '0.5rem 0', minWidth: '150px', zIndex: 100 }}>
                  <Link to="/profile" onClick={() => setIsDropdownOpen(false)} style={{ display: 'block', padding: '0.7rem 1.2rem', color: 'var(--color-text-dark)', textDecoration: 'none', fontSize: '0.9rem' }}>Edit Profile</Link>
                  <div style={{ height: '1px', background: '#eee', margin: '0.3rem 0' }}></div>
                  <button onClick={() => { setIsDropdownOpen(false); handleLogout(); }} style={{ display: 'block', width: '100%', textAlign: 'left', padding: '0.7rem 1.2rem', color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem' }}>Log Out</button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" aria-label="User account"><FiUser /></Link>
          )}

          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
      </motion.nav>
    </>
  );
};

export default Navbar;
