import React from "react";
import "./OurProjects.css";

const projects = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=600&q=80",
    title: "Accommodation 1",
    location: "JABEL ALI, DUBAI",
    rooms: 113,
    size: "230 SqFt",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
    title: "Accommodation 2",
    location: "JABEL ALI 2, DUBAI",
    rooms: 295,
    size: "230 SqFt",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1465101162946-4377e57745c3?auto=format&fit=crop&w=600&q=80",
    title: "Accommodation 3",
    location: "JABELPUR 3, DUBAI",
    rooms: 200,
    size: "230 SqFt",
  },
];

export default function OurProjects() {
  return (
     <section className="about-us">
    <div className="our-projects-container">
      <h2 className="our-projects-heading">OUR PROJECTS</h2>
      <hr className="our-projects-divider" />
      <div className="our-projects-cards">
        {projects.map((p) => (
          <div className="project-card" key={p.id}>
            <div className="project-image-container">
              <img src={p.image} alt={p.title} className="project-image" />
              <span className="project-label">LABOUR CAMP</span>
            </div>
            <div className="project-info">
              <h3 className="project-title">{p.title}</h3>
              <p className="project-location">{p.location}</p>
              <p className="project-details">
                {p.rooms} Rooms &nbsp;○&nbsp; {p.size}
              </p>
              <a href="#" className="project-learn-more">
                LEARN MORE <span aria-hidden>↗</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div></section>
  );
}
