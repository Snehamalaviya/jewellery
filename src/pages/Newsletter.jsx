
import React from "react";
import "./newsletter.css";

const Newsletter = () => {
  return (
    <div className="newsletter">
      <p className="small-text">Join the Tarinika First Club</p>

      <h2>
        Get all the latest updates and exclusive offers.
      </h2>

      <div className="newsletter-box">
        <input type="email" placeholder="Email" />
        <button>Subscribe</button>
      </div>
    </div>
  );
};

export default Newsletter;