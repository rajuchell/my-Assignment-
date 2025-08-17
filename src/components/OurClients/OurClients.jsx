import React from "react";
import "./OurClients.css";

const clients = [
  { name: "RIXOS", logo: "https://dummyimage.com/90x40/fff/222&text=RIXOS+HOTELS" },
  { name: "DUBAI HILLS", logo: "https://dummyimage.com/120x40/fff/222&text=DUBAI+HILLS+ESTATE" },
  { name: "EMAAR", logo: "https://dummyimage.com/80x40/fff/222&text=EMAAR" },
  { name: "Bvlgari", logo: "https://dummyimage.com/120x40/fff/222&text=BVLGARI" },
  { name: "Hilton", logo: "https://dummyimage.com/80x40/fff/222&text=Hilton" },
  { name: "MERAAS", logo: "https://dummyimage.com/90x40/fff/222&text=MERAAS" },
  { name: "DAMAC", logo: "https://dummyimage.com/90x40/fff/222&text=DAMAC" }
];

const reasons = [
  {
    heading: "HOLISTIC APPROACH",
    description: "Our Multifaceted Services Cover Every Facet Of The Real Estate Journey, Offering A One-Stop Des...",
    link: "#"
  },
  {
    heading: "FOCUS",
    description: "Your Satisfaction Is Our Driving Force. We Tailor Our Services To Meet Your Unique Needs, Fosteri...",
    link: "#"
  },
  {
    heading: "INNOVATION",
    description: "We Stay Ahead Of The Curve By Embracing Cutting-Edge Technologies And Innovative Prac...",
    link: "#"
  },
  {
    heading: "COMMUNITY ENRICHMENT",
    description: "Beyond Transactions, We Are Committed To Uplifting The Communities We Operate In, Con...",
    link: "#"
  }
];

export default function OurClients() {
  return (
     <section className="about-us">


    <div className="clients-section">
      <h2 className="clients-title">OUR CLIENTS</h2>
      <div className="clients-logos">
        {clients.map(c => (
          <img key={c.name} src={c.logo} alt={c.name} className="client-logo" />
        ))}
      </div>
      <div className="why-choose-container">
        <h3 className="why-choose-title">WHY CHOOSE LOREUM EPSOM ?</h3>
        <div className="why-choose-grid">
          {reasons.map((r, i) => (
            <div className="why-choose-card" key={r.heading}>
              <h4 className="why-choose-card-title">{r.heading}</h4>
              <p className="why-choose-card-desc">{r.description}</p>
              <a href={r.link} className="why-choose-read-more">
                READ MORE <span aria-hidden>↗</span>
              </a>
            </div>
          ))}
        </div>
        <div className="why-choose-bottom-text">
          Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Vivamus Aenean Pharetra Dignissim Nisl, At Effictur Justo. Curabitur Ornare,
          Massa Vitae Placerat Tempus, Velit Justo Dapibus Nibh, Vitae Volutpat Ex Nunc Sed Risus. Tuae Visionem, Nostra Peritia – Una Nobiscum,
          Futurum Luminis Aedificamus In Proprietate.
        </div>
        <button className="enquire-btn">ENQUIRE NOW</button>
      </div>
    </div>     </section>
  );
}
