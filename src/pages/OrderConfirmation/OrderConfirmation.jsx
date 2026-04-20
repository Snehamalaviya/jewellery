import React, { useEffect, useState, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiCheckCircle, FiDownload } from 'react-icons/fi';
import Button from '../../components/common/Button';
import axios from 'axios';

const OrderConfirmation = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get(`http://localhost:5000/api/shop/order/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setOrder(res.data);
      } catch (error) {
        console.error('Error fetching order', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (loading) return <div className="section-padding text-center" style={{paddingTop: '8rem'}}>Loading receipt...</div>;
  if (!order) return <div className="section-padding text-center" style={{paddingTop: '8rem'}}>Order not found.</div>;

  return (
    <div className="section-padding bg-light" style={{ minHeight: 'calc(100vh - 300px)', paddingTop: '8rem' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'center' }}>
        
        {/* Bill Container */}
        <div id="receipt-container" style={{ 
          background: 'var(--color-bg-light)', 
          padding: '4rem', 
          borderRadius: '2px', 
          boxShadow: '0 20px 40px rgba(0,0,0,0.3)', 
          maxWidth: '600px', 
          width: '100%',
          color: 'var(--color-text-dark)',
          position: 'relative'
        }}>
          
          <div style={{
            position: 'absolute', top: '-10px', left: 0, right: 0, height: '10px',
            background: 'radial-gradient(circle, transparent, transparent 4px, var(--color-bg-light) 4px, var(--color-bg-light) 5px, transparent 5px, transparent) 0 0 / 20px 20px'
          }}></div>

          <div className="text-center" style={{ marginBottom: '3rem' }}>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', letterSpacing: '2px', marginBottom: '0.5rem' }}>SAYADAN</h1>
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Premium Jewellery Invoice</p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', borderBottom: '2px dashed var(--color-border)', paddingBottom: '2rem' }}>
            <div>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '0.2rem' }}>Order Number</p>
              <p style={{ fontFamily: 'monospace', fontWeight: 'bold', fontSize: '1.1rem' }}>#{id.slice(-8).toUpperCase()}</p>
            </div>
            <div className="text-right">
              <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '0.2rem' }}>Date</p>
              <p style={{ fontWeight: '500' }}>{new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <th style={{ padding: '0.5rem 0', color: 'var(--color-text-muted)' }}>Item Description</th>
                  <th style={{ padding: '0.5rem 0', color: 'var(--color-text-muted)', textAlign: 'center' }}>Qty</th>
                  <th style={{ padding: '0.5rem 0', color: 'var(--color-text-muted)', textAlign: 'right' }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item, index) => (
                  <tr key={index} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '1rem 0' }}>
                      <div style={{ fontWeight: '600', marginBottom: '0.2rem' }}>{item.product.title}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{item.product.category} • {item.product.material}</div>
                    </td>
                    <td style={{ padding: '1rem 0', textAlign: 'center' }}>x{item.quantity}</td>
                    <td style={{ padding: '1rem 0', textAlign: 'right', fontWeight: '500' }}>₹{(item.priceAtPurchase * item.quantity).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ width: '60%', marginLeft: 'auto', marginBottom: '3rem', fontSize: '0.9rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0' }}>
              <span style={{ color: 'var(--color-text-muted)' }}>Subtotal</span>
              <span style={{ fontWeight: '500' }}>₹{order.subtotal.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0' }}>
              <span style={{ color: 'var(--color-text-muted)' }}>Tax (5%)</span>
              <span style={{ fontWeight: '500' }}>₹{order.tax.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', borderTop: '2px solid var(--color-text-dark)', marginTop: '0.5rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
              <span>Total Paid</span>
              <span>₹{order.total.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', fontSize: '0.8rem' }}>
              <span style={{ color: 'var(--color-text-muted)' }}>Payment Method</span>
              <span style={{ fontWeight: '600' }}>{order.paymentMethod}</span>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <FiCheckCircle size={50} color="var(--color-accent-gold)" style={{ marginBottom: '1rem' }} />
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', marginBottom: '0.5rem' }}>Payment Successful</h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Thank you for your purchase. Your order is now being processed.</p>
          </div>

          <div className="text-center">
            <style>
              {`
                @media print {
                  body * {
                    visibility: hidden;
                  }
                  #receipt-container, #receipt-container * {
                    visibility: visible;
                  }
                  #receipt-container {
                    position: absolute;
                    left: 0;
                    top: 0;
                    width: 100%;
                    box-shadow: none !important;
                    padding: 0 !important;
                  }
                  .no-print {
                    display: none !important;
                  }
                }
              `}
            </style>
            <button 
              className="no-print"
              onClick={() => window.print()}
              style={{ 
              background: 'none', border: '1px solid var(--color-text-dark)', 
              padding: '0.8rem 2rem', cursor: 'pointer', display: 'inline-flex', 
              alignItems: 'center', gap: '0.5rem', transition: 'all 0.3s',
              fontFamily: 'var(--font-sans)', fontSize: '0.9rem', fontWeight: '600'
            }} onMouseOver={(e) => { e.currentTarget.style.background = 'var(--color-text-dark)'; e.currentTarget.style.color = 'white'; }}
               onMouseOut={(e) => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--color-text-dark)'; }}>
              <FiDownload /> Download Invoice
            </button>
            <br/><br/>
            <Link to="/collection" className="no-print" style={{ color: 'var(--color-text-muted)', textDecoration: 'underline', fontSize: '0.9rem' }}>
              Return to Collection
            </Link>
          </div>

          <div style={{
            position: 'absolute', bottom: '-10px', left: 0, right: 0, height: '10px',
            background: 'radial-gradient(circle, transparent, transparent 4px, var(--color-bg-light) 4px, var(--color-bg-light) 5px, transparent 5px, transparent) 0 0 / 20px 20px',
            transform: 'rotate(180deg)'
          }}></div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
