import React from "react";
import "./About.css";

function About() {
  return (
   <div className="about-page">
    <div className="about-container">
      <h1 className="about-title">About Us – Ashy Cakery</h1>
      <div className="about-images">
        <img src="/chef1.jpg" alt="cake 1" />
        <img src="/chef2.jpg" alt="cake 2" />
        <img src="/chef3.jpg" alt="cake 3" />
      </div>

      <p className="about-text">
        Welcome to <strong>Ashy Cakery</strong>, where passion for baking turns
        into beautifully crafted cakes made with love and care.
      </p>

      <p className="about-text">
        We are a specialty cake shop dedicated to creating fresh, custom-made
        cakes for all occasions — from birthdays and weddings to special
        celebrations.
      </p>

      <h2 className="about-subtitle">Our Story</h2>
      <p className="about-text">
        Ashy Cakery started with a simple idea: turning our love for baking into
        delightful experiences for everyone. What began as a small home kitchen
        has grown into a creative bakery known for custom designs.
      </p>

      <h2 className="about-subtitle">What Makes Us Special</h2>
      <ul className="about-list">
        <li>Fresh, high-quality ingredients</li>
        <li>Custom cake designs</li>
        <li>Wide variety of flavors</li>
        <li>Attention to detail</li>
        <li>Fast delivery service</li>
      </ul>

      <h2 className="about-subtitle">Our Vision</h2>
      <p className="about-text">
        A cake is more than dessert — it’s a memory, a celebration, and a happy
        moment shared with loved ones.
      </p>

      <h2 className="about-subtitle"> Our Team</h2>
      <p className="about-text">
        Our team is passionate about baking and creating unique cake designs for
        every occasion.
      </p>

      <h2 className="about-subtitle"> Get in Touch</h2>
      <p className="about-text">
        Contact us and let us create a cake that tells your story  </p>
    </div>
    </div>
  );
}

export default About;
