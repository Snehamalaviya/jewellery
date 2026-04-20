import React from "react";
import { useLocation } from "react-router-dom";
import "./Footer.css";
import Button from "../common/Button";
import { FaInstagram, FaFacebookF, FaTwitter, FaPinterestP } from "react-icons/fa";
import { GiCutDiamond, GiDiamondRing } from "react-icons/gi";

const Footer = () => {
  const location = useLocation();

  if (location.pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="footer bg-dark">
      
      {location.pathname === '/' && (
        <>
          <div className="footer-top">
            <div className="container">
              <div className="footer-top-grid">
                {/* Box 1: New Arrival */}
                <div className="footer-box new-arrival-box">
                  <div className="box-content-wrapper">
                    <div className="box-icon"><GiCutDiamond /></div>
                    <h4>New Arrivals</h4>
                  </div>
                  <div className="box-image-placeholder">
                    <img src="/assets/footer_new_arrival.jpg" alt="New Arrival" />
                    <div className="image-overlay"></div>
                  </div>
                </div>

                {/* Box 2: Crafting History */}
                <div className="footer-box history-box text-center">
                  <div className="history-decor-top"></div>
                  <h2>Crafting Jewellery<br/><span className="highlight-text">Since 1888.</span></h2>
                  <p>
                    Our expert team includes diamond setters, gemologists and jewelry experts who will help you find the perfect stone for every occasion. Let us help you find the jewelry of your dreams.
                  </p>
                  <Button variant="outline" className="explore-btn">Explore History</Button>
                  <div className="history-decor-bottom"></div>
                </div>

                {/* Box 3: Wedding Collection */}
                <div className="footer-box wedding-box">
                  <div className="box-image-placeholder">
                    <img src="/assets/footer_wedding.jpg" alt="Wedding Collection" />
                    <div className="image-overlay"></div>
                  </div>
                  <div className="box-content-wrapper mt-3">
                    <div className="box-icon"><GiDiamondRing /></div>
                    <h4>Wedding<br/>Collection</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Instagram Feed Section (Infinite Auto Carousel) */}
          <div className="instagram-feed-container">
            <div className="instagram-feed-track">
              
              {[1, 2, 3, 4, 5].map((num) => (
                <div key={`img-${num}`} className="insta-img-wrapper">
                  <img src={`/assets/insta${num}.jpg`} alt={`Instagram ${num}`} />
                  <div className="insta-overlay">
                    <FaInstagram />
                  </div>
                </div>
              ))}
              
              {[1, 2, 3, 4, 5].map((num) => (
                <div key={`img-dup-${num}`} className="insta-img-wrapper">
                  <img src={`/assets/insta${num}.jpg`} alt={`Instagram ${num}`} />
                  <div className="insta-overlay">
                    <FaInstagram />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Bottom Footer Section */}
      <div className="footer-bottom">
        <div className="container footer-bottom-container">
          <div className="footer-links">
            <div className="footer-column">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#about">About Us</a></li>
                <li><a href="#shop">Shop</a></li>
                <li><a href="#faq">FAQ</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Customer Service</h4>
              <ul>
                <li><a href="#shipping">Shipping & Returns</a></li>
                <li><a href="#privacy">Privacy Policy</a></li>
                <li><a href="#terms">Terms & Conditions</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Follow Us On Social</h4>
              <div className="social-icons">
                <a href="#fb"><FaFacebookF /></a>
                <a href="#tw"><FaTwitter /></a>
                <a href="#ig"><FaInstagram /></a>
                <a href="#pin"><FaPinterestP /></a>
              </div>
            </div>
          </div>
          
          <div className="footer-newsletter">
            <h4>Subscribe to our newsletter</h4>
            <form className="newsletter-form">
              <input type="email" placeholder="Your email address" />
              <button type="submit">→</button>
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;