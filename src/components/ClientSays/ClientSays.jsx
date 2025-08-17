import React from "react";
import "./ClientSays.css";

export default function ClientSays() {
  const testimonials = [
    {
      quote: "“Lorem ipsum dolor sit amet consectetur”",
      text: "Lorem Ipsum Dolor Sit Amet Consectetur. Egestas Arcu Vitae Mollis Mauris Tempor. Accumsan Feugiat Parturient Porttitor Ornare Auctor Nunc Quam. Massa Sagittis Lorem Duis Neque Eu. Sed Volutpat",
      name: "RAHUL DESHMUKH",
      role: "Senior Architect",
    },
    {
      quote: "“Lorem ipsum dolor sit amet consectetur”",
      text: "Lorem Ipsum Dolor Sit Amet Consectetur. Egestas Arcu Vitae Mollis Mauris Tempor. Accumsan Feugiat Parturient Porttitor Ornare Auctor Nunc Quam. Massa Sagittis Lorem Duis Neque Eu. Sed Volutpat",
      name: "RAHUL DESHMUKH",
      role: "Senior Architect",
    },
    {
      quote: "“Lorem ipsum dolor sit amet consectetur”",
      text: "Lorem Ipsum Dolor Sit Amet Consectetur. Egestas Arcu Vitae Mollis Mauris Tempor. Accumsan Feugiat Parturient Porttitor Ornare Auctor Nunc Quam. Massa Sagittis Lorem Duis Neque Eu. Sed Volutpat",
      name: "RAHUL DESHMUKH",
      role: "Senior Architect",
    },
  ];

  return (
    <section className="about-us">
    <div className="clients-container">
      <div className="clients-header">
        <h2>WHAT OUR CLIENTS SAY?</h2>
        <div className="nav-buttons">
          <button>{"<"}</button>
          <button>{">"}</button>
        </div>
      </div>
      <hr />
      <div className="clients-cards">
        {testimonials.map((item, index) => (
          <div className="client-card" key={index}>
            <h3 className="quote">{item.quote}</h3>
            <p className="text">{item.text}</p>
            <hr />
            <p className="name">{item.name}</p>
            <p className="role">{item.role}</p>
          </div>
        ))}
      </div>
    </div></section>
  );
}
