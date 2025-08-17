import React from "react";
import "./Footer.css";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaLinkedinIn, FaInstagram, FaTiktok } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-column">
          <h4>CONTACT INFO</h4>
          <p><FaPhoneAlt /> 042 - 616281</p>
          <p><FaEnvelope /> ADMIN@CLOUDSTAR.NET</p>
          <p><FaMapMarkerAlt /> AL QUOZ - AL QUOZ 3 - DUBAI</p>
        </div>

        <div className="footer-column">
          <h4>QUICK LINKS</h4>
          <a href="/">ABOUT US</a>
          <a href="/">LEADERSHIP</a>
          <a href="/">CONTACT US</a>
          <a href="/">OUR PROJECTS</a>
          <a href="/">TERMS & CONDITIONS</a>
          <a href="/">PRIVACY POLICY</a>
        </div>

        {/* Services */}
        <div className="footer-column">
          <h4>SERVICES</h4>
          <a href="/">LABOR CAMPS</a>
          <a href="/">PROPERTY BROKERAGE</a>
          <a href="/">PROPERTY MARKETING</a>
          <a href="/">PROPERTY SERVICES</a>
          <a href="/">PROPERTY APPRAISAL</a>
          <a href="/">PROPERTY INVESTMENT</a>
        </div>

        {/* Resources */}
        <div className="footer-column">
          <h4>RESOURCES</h4>
          <a href="/">NEWS</a>
          <a href="/">FAQ</a>
          <a href="/">INFOGRAPHICS</a>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <div className="footer-logo">
          <img src="/logo.png" alt="Cloud Star Group" />
          <span>CLOUD STAR GROUP</span>
        </div>
        <p>
          COPYRIGHT © 2024 LOREUM GROUP. DESIGNED & DEVELOPED BY WISOFT SOLUTIONS
        </p>
        <div className="footer-social">
          <a href="/"><FaFacebookF /></a>
          <a href="/"><FaLinkedinIn /></a>
          <a href="/"><FaInstagram /></a>
          <a href="/"><FaTiktok /></a>
        </div>
      </div>
    </footer>
  );
}
