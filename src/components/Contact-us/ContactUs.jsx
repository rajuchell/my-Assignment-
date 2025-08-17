import React from 'react';
import './ContactUs.css';

export default function ContactUs() {
  return (
       <section className="about-us">
    <div className="contact-container">
      <div className="form-section">
        <h2>REACH OUT TO US</h2>

        <input type="text" placeholder="Full name" />
        <input type="text" placeholder="Phone number" />
        <input type="email" placeholder="Email" />

        <select>
          <option>What are you interested in?</option>
          <option>Buying</option>
          <option>Selling</option>
          <option>Renting</option>
        </select>

        <textarea placeholder="Message"></textarea>

        <div className="checkbox-row">
          <input type="checkbox" id="privacy" />
          <label htmlFor="privacy">
            I have read and I understand <a href="/">data privacy notice</a>
          </label>
        </div>

        <button className="enquire-btn">ENQUIRE NOW</button>
      </div>

      <div className="map-section">
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3609.354795199148!2d55.27542521501087!3d25.223891983884896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f432c72a64a05%3A0x911e63aa0ff2a3e8!2sCloud%20Star%20Group%20Real%20Estate!5e0!3m2!1sen!2sae!4v1692447123456!5m2!1sen!2sae"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div></section>
  );
}
