import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext';
import { FiTrash2 } from 'react-icons/fi';
import Button from '../../components/common/Button';
import './Cart.css';

const Cart = () => {
  const { cart, updateCartQuantity, removeFromCart, loading } = useContext(ShopContext);
  const navigate = useNavigate();

  if (loading) return <div className="section-padding text-center">Loading cart...</div>;

  const items = cart?.items || [];

  const subtotal = items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  return (
    <div className="cart-page section-padding bg-light">
      <div className="container">
        <div className="cart-header">
          <h2>Your cart</h2>
          <Link to="/collection" className="continue-shopping">Continue shopping</Link>
        </div>

        {items.length > 0 ? (
          <div className="cart-content">
            <div className="cart-table-container">
              <table className="cart-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {items.map(item => (
                    <tr key={item.product._id}>
                      <td>
                        <div className="cart-item-product">
                          <img src={item.product.image} alt={item.product.title} />
                          <span>{item.product.title}</span>
                        </div>
                      </td>
                      <td>₹{item.product.price.toFixed(2)}</td>
                      <td>
                        <div className="quantity-controls">
                          <button
                            onClick={() => updateCartQuantity(item.product._id, Math.max(1, item.quantity - 1))}
                            disabled={item.quantity <= 1}
                          >-</button>
                          <span>{item.quantity}</span>
                          <button
                            onClick={() => updateCartQuantity(item.product._id, item.quantity + 1)}
                          >+</button>
                        </div>
                      </td>
                      <td>₹{(item.product.price * item.quantity).toFixed(2)}</td>
                      <td>
                        <button className="remove-item-btn" onClick={() => removeFromCart(item.product._id)}>
                          <FiTrash2 />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="cart-footer">
              <div className="cart-instructions">
                <label>Order special instructions</label>
                <textarea rows="4"></textarea>
              </div>

              <div className="cart-summary">
                <div className="discount-code">
                  <label>Discount code</label>
                  <div className="discount-input-group">
                    <input type="text" placeholder="Please enter discount code" />
                    <button className="apply-btn">Apply</button>
                  </div>
                </div>

                <div className="cart-totals">
                  <div className="total-row main">
                    <span>Total</span>
                    <span>₹{total.toFixed(2)}</span>
                  </div>
                  <p className="tax-notice">Taxes and shipping calculated at checkout</p>

                  <Button variant="dark" className="checkout-btn" onClick={() => navigate('/checkout')}>
                    Checkout
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="empty-state text-center" style={{ padding: '5rem 0' }}>
            <h3>Your cart is empty</h3>
            <Link to="/collection"><Button variant="dark" style={{ marginTop: '2rem' }}>Browse Collection</Button></Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
