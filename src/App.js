// App.js - Main App Component with Shared Navbar

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import TopSection from './components/TopSection';
// import AboutUs from './components/AboutUs';
import './App.css';
import TopSection from './components/TopSection/TopSection';
import AboutUs from './components/about-us/AboutUs';
import Navbar from './components/Navbar/Navbar';
import OurServices from './components/Ourservice/Ourservice';
import OurProjects from './components/OurProjects/OurProjects';
import OurClients from './components/OurClients/OurClients';
import ContactUs from './components/Contact-us/ContactUs';
import ClientSays from './components/ClientSays/ClientSays';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <Router>
      <div className="App">
        {/* Shared Navbar - appears on all pages */}
        <Navbar />
        
        <Routes>
          {/* Home page route */}
          <Route path="/" element={<TopSection />} />
          
          {/* About Us page route */}
          <Route path="/about" element={<AboutUs />} />
          <Route path="/services" element={<OurServices />} />
          <Route path="/properties" element={<OurProjects />} />
          <Route path="/resources" element={<OurClients />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/blog" element={<ClientSays />} />
          {/* Add more routes as needed */}
          {/* <Route path="/services" element={<Services />} /> */}
          {/* <Route path="/properties" element={<Properties />} /> */}
          {/* <Route path="/contact" element={<Contact />} /> */}
        </Routes>
          <Footer/>

      </div>
    </Router>
  );
}

export default App;