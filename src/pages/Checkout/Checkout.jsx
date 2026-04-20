import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext';
import Button from '../../components/common/Button';
import axios from 'axios';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import './Checkout.css';

const MySwal = withReactContent(Swal);

const Checkout = () => {
  const { cart, placeOrder, loading } = useContext(ShopContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    address: '',
    city: '',
    zipCode: '',
    country: '',
    paymentMethod: 'Razorpay'
  });
  const [submitting, setSubmitting] = useState(false);

  if (loading) return <div className="section-padding text-center">Loading checkout...</div>;

  const items = cart?.items || [];
  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  const subtotal = items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleRazorpayPayment = async () => {
    const res = await loadRazorpayScript();
    
    if (!res) {
      MySwal.fire('Error', 'Razorpay SDK failed to load. Are you online?', 'error');
      setSubmitting(false);
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      
      // Get order_id from backend
      const result = await axios.post('http://localhost:5000/api/shop/razorpay/order', {}, config);
      
      if (!result) {
        MySwal.fire('Error', 'Server error. Are you online?', 'error');
        setSubmitting(false);
        return;
      }
      
      const { amount, id: order_id, currency, key_id } = result.data;
      
      const options = {
        key: key_id, 
        amount: amount.toString(),
        currency: currency,
        name: "Sayadan Jewellery",
        description: "Premium Jewellery Purchase",
        order_id: order_id,
        handler: async function (response) {
          try {
            const verifyRes = await axios.post('http://localhost:5000/api/shop/razorpay/verify', {
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              shippingAddress: {
                fullName: formData.fullName,
                address: formData.address,
                city: formData.city,
                zipCode: formData.zipCode,
                country: formData.country
              }
            }, config);
            
            MySwal.fire({
              title: 'Order Placed!',
              text: 'Your payment was successfully verified.',
              icon: 'success',
              confirmButtonColor: '#0f281e'
            }).then(() => {
              navigate(`/order-confirmation/${verifyRes.data._id}`);
            });
          } catch (err) {
            console.error('Verification Error:', err);
            MySwal.fire('Payment Failed', err.response?.data?.message || err.message, 'error');
            setSubmitting(false);
          }
        },
        prefill: {
          name: formData.fullName,
          email: "customer@example.com",
        },
        theme: {
          color: "#000000",
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
      
      paymentObject.on('payment.failed', function (response) {
        MySwal.fire('Payment Failed', 'Your transaction was cancelled or failed.', 'error');
        setSubmitting(false);
      });
      
    } catch (err) {
      console.error('Razorpay Error:', err);
      MySwal.fire('Error', 'Error initiating Razorpay: ' + (err.response?.data?.message || err.message), 'error');
      setSubmitting(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    if (formData.paymentMethod === 'Razorpay') {
      await handleRazorpayPayment();
      return;
    }

    try {
      const order = await placeOrder({
        shippingAddress: {
          fullName: formData.fullName,
          address: formData.address,
          city: formData.city,
          zipCode: formData.zipCode,
          country: formData.country
        },
        paymentMethod: formData.paymentMethod
      });
      MySwal.fire({
        title: 'Order Placed!',
        text: 'Your order has been placed successfully.',
        icon: 'success',
        confirmButtonColor: '#0f281e'
      }).then(() => {
        navigate(`/order-confirmation/${order._id}`);
      });
    } catch (err) {
      MySwal.fire('Error', 'Failed to place order.', 'error');
      setSubmitting(false);
    }
  };

  return (
    <div className="checkout-page section-padding bg-light">
      <div className="container">
        <div className="checkout-layout">

          <div className="checkout-form-section">
            <h2>Shipping & Payment</h2>
            <form onSubmit={handleSubmit} className="checkout-form">
              <h3>Shipping Address</h3>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Address</label>
                <input type="text" name="address" value={formData.address} onChange={handleChange} required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input type="text" name="city" value={formData.city} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Zip Code</label>
                  <input type="text" name="zipCode" value={formData.zipCode} onChange={handleChange} required />
                </div>
              </div>
              <div className="form-group">
                <label>Country</label>
                <select name="country" value={formData.country} onChange={handleChange} required>
                  <option value="">Select Country</option>
                  <option value="US">United States</option>
                  <option value="UK">United Kingdom</option>
                  <option value="CA">Canada</option>
                  <option value="AU">Australia</option>
                  <option value="IN">India</option>
                </select>
              </div>

              <h3 style={{ marginTop: '2rem' }}>Payment Method</h3>
              <div className="payment-methods">
                <label className="payment-radio">
                  <input type="radio" name="paymentMethod" value="Razorpay" checked={formData.paymentMethod === 'Razorpay'} onChange={handleChange} />
                  Razorpay (Secure)
                </label>
                <label className="payment-radio">
                  <input type="radio" name="paymentMethod" value="Cash on Delivery" checked={formData.paymentMethod === 'Cash on Delivery'} onChange={handleChange} />
                  Cash on Delivery
                </label>
              </div>

              <Button variant="dark" type="submit" disabled={submitting} className="place-order-btn">
                {submitting ? 'Processing...' : 'Place Order'}
              </Button>
            </form>
          </div>

          <div className="checkout-summary-section">
            <div className="order-summary-box">
              <h3>Order Summary</h3>
              <div className="summary-items">
                {items.map(item => (
                  <div key={item.product._id} className="summary-item">
                    <img src={item.product.image} alt={item.product.title} />
                    <div className="summary-item-details">
                      <h4>{item.product.title}</h4>
                      <p>Qty: {item.quantity}</p>
                    </div>
                    <span>₹{(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="summary-totals">
                <div className="total-line">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="total-line">
                  <span>Tax (5%)</span>
                  <span>₹{tax.toFixed(2)}</span>
                </div>
                <div className="total-line main">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Checkout;
