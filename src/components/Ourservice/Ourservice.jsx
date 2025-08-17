import React from 'react';
import './OurServices.css';

export default function OurServices() {
  const services = [
    {
      id: 1,
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="service-icon">
          <rect x="4" y="2" width="16" height="20" rx="2" />
          <rect x="6" y="4" width="2" height="2" />
          <rect x="10" y="4" width="2" height="2" />
          <rect x="14" y="4" width="2" height="2" />
          <rect x="6" y="8" width="2" height="2" />
          <rect x="10" y="8" width="2" height="2" />
          <rect x="14" y="8" width="2" height="2" />
          <rect x="6" y="12" width="2" height="2" />
          <rect x="10" y="12" width="2" height="2" />
          <rect x="14" y="12" width="2" height="2" />
        </svg>
      ),
      title: "Leasing And Management Of Other People's Property"
    },
    {
      id: 2,
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="service-icon">
          <path d="M9 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h4m0-11V9a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2m0 0V11h4a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-4" />
          <circle cx="12" cy="16" r="1" />
          <path d="m12 13 2-2" />
          <path d="M12 13h.01" />
        </svg>
      ),
      title: "Real Estate Management Supervision Services"
    },
    {
      id: 3,
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="service-icon">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      ),
      title: "Real Estate Buying & Selling Brokerage"
    },
    {
      id: 4,
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="service-icon">
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
          <path d="M12 2v4" />
          <path d="M12 18v4" />
          <path d="M4.93 4.93l2.83 2.83" />
          <path d="M16.24 16.24l2.83 2.83" />
          <path d="M2 12h4" />
          <path d="M18 12h4" />
          <path d="M4.93 19.07l2.83-2.83" />
          <path d="M16.24 7.76l2.83-2.83" />
        </svg>
      ),
      title: "Leasing Property Brokerage Agents"
    },
    {
      id: 5,
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="service-icon">
          <path d="M3 21h18" />
          <path d="M5 21V7l8-4v18" />
          <path d="M19 21V11l-6-4" />
          <path d="M9 9v.01" />
          <path d="M9 12v.01" />
          <path d="M9 15v.01" />
          <path d="M9 18v.01" />
        </svg>
      ),
      title: "Facilities Management Services"
    },
    {
      id: 6,
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="service-icon">
          <circle cx="12" cy="8" r="5" />
          <path d="M12 2v6" />
          <path d="M12 14v8" />
          <path d="M17 8h5" />
          <path d="M2 8h5" />
          <path d="M16.5 13.5l3.5 3.5" />
          <path d="M4 4l3.5 3.5" />
          <path d="M16.5 2.5l3.5-3.5" />
          <path d="M4 20l3.5-3.5" />
        </svg>
      ),
      title: "Buying And Selling Of Own Real Estate"
    },
    {
      id: 7,
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="service-icon">
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
          <rect width="8" height="4" x="8" y="2" rx="1" />
          <path d="M12 11h4" />
          <path d="M12 16h4" />
          <path d="M8 11h.01" />
          <path d="M8 16h.01" />
        </svg>
      ),
      title: "Others Letting And Operating Of Own Or Leased Real Estate"
    },
    {
      id: 8,
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="service-icon">
          <path d="M3 21h18" />
          <path d="M19 21V9l-8-6-8 6v12" />
          <path d="M9 21v-6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6" />
          <circle cx="12" cy="7" r="1" />
        </svg>
      ),
      title: "Real Estate Agencies"
    },
    {
      id: 9,
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="service-icon">
          <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
          <polyline points="14,2 14,8 20,8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10,9 9,9 8,9" />
        </svg>
      ),
      title: "Management Of Real Estate On A Fee Or Contract Basis"
    }
  ];

  return (
       <section className="about-us">
    <div className="services-container">
      <div className="services-content">
        <h2 className="services-title">OUR SERVICES</h2>
        
        <div className="services-gridmain">
          {services.map((service) => (
            <div key={service.id} className="service-item">
              <div className="service-icon-wrapper">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
            </div>
          ))}
        </div>
        
        <button className="enquire-button">
          ENQUIRE NOW
        </button>
      </div>
    </div>
    </section>
  );
}