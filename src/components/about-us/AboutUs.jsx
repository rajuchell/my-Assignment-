import React from "react";
import "./AboutUs.css";

export default function AboutUs() {
  return (
    <section className="about-us">
      <div className="about-container">
        <div className="about-content">
          <div className="about-text">
            <h3 className="about-label">ABOUT US</h3>
            <h1 className="about-title">
              A TRAILBLAZER IN THE REALM OF<br />
              REAL ESTATE
            </h1>
            
            <div className="about-description">
              <p>
                Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Praesent Posuere. 
                Quam Vitae Pretium Tincidunt. Nulla Lorem Varius Velit. Nec Iaculis Mattis 
                Tortor A Tellus. Nunc Id Sapien Et Justo Efficitur Tincidunt. Cras Convallis. 
                Nulla Sed Lacinia Eleifend. Ligula Turpis Dapibus Est. Nec Imperdiet Ex 
                Nulla Sed Odio. Nulla Id Feugiat Urna. Proin Vestibulum. Arcu Vitae Varius 
                Porttitor Odio Erat Fermentum Nisl.
              </p>
              
              <p>
                Donec Vehicula Turpis Feef Velit Malesuada. Non Consequat Elit Rutrum. 
                Pellentesque Non Mi Porta. Posuere Ante A. Mattis Erat. Morbi Varius Erat 
                Ac Justo Vehicula. A Eleifend Tellus Facilisis. Aenean Pretium Magna Non 
                Lectus Tincidunt Iaculis. Curabitur Condimentum Justo Eget Diam Faucibus. 
                In Fermentum Turpis Feugiat. Nulla Facilisi. Morbi In Lorem Nec Odio 
                Viverra Pretium. Mauris Tristique. Sapien Nec Commodo Viverra. Felis 
                Purus Lobortis Neque. A Imperdiet Ex Nulla Sed Sapien.
              </p>
            </div>
            
            <button className="learn-more-btn">LEARN MORE</button>
          </div>
          
          <div className="about-images">
            <div className="image-container">
              {/* REPLACE WITH YOUR ACTUAL IMAGES */}
              <div className="main-image">
                <img src={require('../../assets/aboutus.png')} alt="City skyline" />
              </div>
              <div className="secondary-image">
                <img src={require('../../assets/about.png')} alt="Modern buildings" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}