import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenuToggle = () => setMenuOpen(!menuOpen);
  const handleCloseMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="contact-info">
        <span className="phone">
          <svg width="16" height="16" fill="#BF932A" viewBox="0 0 16 16">
            {/* SVG PATH */}
          </svg>{" "}
          042 - 123456
        </span>
      </div>

 

      {/* Hamburger / Close Icon */}
      <button
        className="menu-icon"
        aria-label="Toggle navigation"
        onClick={handleMenuToggle}
      >
        {menuOpen ? (
          <span className="close-icon">&#10005;</span>
        ) : (
          <span className="hamburger-icon">&#9776;</span>
        )}
      </button>

      <nav className={`main-nav${menuOpen ? " mobile-show" : ""}`}>
        <Link
          to="/"
          className={`nav-link${location.pathname === "/" ? " active" : ""}`}
          onClick={handleCloseMenu}
        >
          HOME
        </Link>

        <Link
          to="/about"
          className={`nav-link${location.pathname === "/about" ? " active" : ""}`}
          onClick={handleCloseMenu}
        >
          ABOUT US
        </Link>

        <Link
          to="/services"
          className={`nav-link${location.pathname === "/services" ? " active" : ""}`}
          onClick={handleCloseMenu}
        >
          OUR SERVICES
        </Link>
     <Link to="/" className="logo" onClick={handleCloseMenu}>
        <img
          src={require("../../assets/logo2.jpg")}
          alt="Company Logo"
          className="logo-img"
        />
      </Link>
        <Link
          to="/properties"
          className={`nav-link${location.pathname === "/properties" ? " active" : ""}`}
          onClick={handleCloseMenu}
        >
          PROPERTIES
        </Link>

        <Link
          to="/resources"
          className={`nav-link${location.pathname === "/resources" ? " active" : ""}`}
          onClick={handleCloseMenu}
        >
          RESOURCES
        </Link>

        <Link
          to="/blog"
          className={`nav-link${location.pathname === "/blog" ? " active" : ""}`}
          onClick={handleCloseMenu}
        >
          BLOG
        </Link>

        <Link
          to="/contact-us"
          className="contact-btn"
          onClick={handleCloseMenu}
        >
          CONTACT US
        </Link>
      </nav>
    </header>
  );
}
