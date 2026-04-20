import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(null);
  const [wishlist, setWishlist] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
    const token = localStorage.getItem('token');
    if (token) {
      fetchCartAndWishlist();
    } else {
      setLoading(false);
    }
  }, []);

  const getHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      headers: { Authorization: `Bearer ${token}` }
    };
  };

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/shop/products');
      setProducts(res.data);
    } catch (err) {
      console.error('Error fetching products', err);
    }
  };

  const fetchCartAndWishlist = async () => {
    try {
      const [cartRes, wishlistRes] = await Promise.all([
        axios.get('http://localhost:5000/api/shop/cart', getHeaders()),
        axios.get('http://localhost:5000/api/shop/wishlist', getHeaders())
      ]);
      setCart(cartRes.data);
      setWishlist(wishlistRes.data);
    } catch (err) {
      console.error('Error fetching user data', err);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    if (!localStorage.getItem('token')) {
      alert('Please log in to add items to cart.');
      return;
    }
    try {
      const res = await axios.post('http://localhost:5000/api/shop/cart', { productId, quantity }, getHeaders());
      setCart(res.data);
      alert('Added to cart!');

      if (wishlist?.products) {
        const isWishlisted = wishlist.products.some(p => p._id === productId || p === productId);
        if (isWishlisted) {
          const wishRes = await axios.post('http://localhost:5000/api/shop/wishlist', { productId }, getHeaders());
          setWishlist(wishRes.data);
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const updateCartQuantity = async (productId, quantity) => {
    try {
      const res = await axios.put('http://localhost:5000/api/shop/cart', { productId, quantity }, getHeaders());
      setCart(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const res = await axios.delete(`http://localhost:5000/api/shop/cart/${productId}`, getHeaders());
      setCart(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const toggleWishlist = async (productId) => {
    if (!localStorage.getItem('token')) {
      alert('Please log in to add items to wishlist.');
      return;
    }
    try {
      const res = await axios.post('http://localhost:5000/api/shop/wishlist', { productId }, getHeaders());
      setWishlist(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const placeOrder = async (orderData) => {
    try {
      const res = await axios.post('http://localhost:5000/api/shop/order', orderData, getHeaders());
      // Refresh cart (it should be empty now)
      await fetchCartAndWishlist();
      return res.data;
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  return (
    <ShopContext.Provider value={{
      products,
      cart,
      wishlist,
      loading,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      toggleWishlist,
      placeOrder,
      fetchCartAndWishlist
    }}>
      {children}
    </ShopContext.Provider>
  );
};
