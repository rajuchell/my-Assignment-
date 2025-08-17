// Updated TopSection.jsx - Home Page Content Only

import React from "react";
import "./TopSection.css";
import { Link } from "react-router-dom";

export default function TopSection() {
  return (
    <section className="top-section">
      <div className="hero-content">
        <h1 className="hero-title">
          LOREM IPSUM DOLOR SIT AMET<br />
          CONSECTETUR. MORBI.
        </h1>
        
        <div className="services-grid">
          <div className="service-item">
            <span>LABOUR CAMPS</span>
          </div>
          <div className="service-item">
            <span>PROPERTY BROKERAGE</span>
          </div>
          <div className="service-item">
            <span>PROPERTY MARKETING</span>
          </div>
          <div className="service-item">
            <span>PROPERTY SERVICES</span>
          </div>
          <div className="service-item">
            <span>PROPERTY INVESTMENT</span>
          </div>
        </div>
          <Link to="/contact-us" className="main-cta">
  CONTACT US
</Link>
        {/* <button className="main-cta">CONTACT US</button> */}
      </div>
    </section>
  );
}