import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">
      <div className="contact-container">
        <h1 className="contact-title">📞 Contact Us – Ashy Cakery</h1>

        {/* Map Section */}
        <div className="contact-section">
          <h2>🗺️ Our Location</h2>
          <div className="map-box">
            <iframe
              title="map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2254.3272778059386!2d13.002962876303078!3d55.59631757302666!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4653a1c8eae6bff7%3A0x50eb114bc166665b!2sLidl!5e0!3m2!1sen!2sse!4v1776245058053!5m2!1sen!2sse"
              loading="lazy"
            ></iframe>
          </div>
        </div>

        {/* Contact Info */}
        <div className="contact-section">
          <h2>📍 Contact Information</h2>
          <p>📞 Phone: +46 700 000 000</p>
          <p>📧 Email: info@ashycakery.com</p>
          <p>⏰ Working Hours: Mon - Sun (9 AM - 9 PM)</p>
        </div>

        {/* Branches */}
        <div className="contact-section">
          <h2>🏪 Our Branches</h2>
          <ul>
            <li>Main Branch – City Center</li>
            <li>Mall Branch – North Area</li>
            <li>Online Delivery Hub</li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="contact-section">
          <h2>📱 Follow Us</h2>
          <p>
            Instagram:{" "}
            <a
              href="https://instagram.com/USERNAME"
              target="_blank"
              rel="noreferrer"
            >
              @ashycakery
            </a>
          </p>          
          <p>
            Facebook:{" "}
            <a
              href="https://facebook.com/USERNAME"
              target="_blank"
              rel="noreferrer"
            >
              Ashy Cakery
            </a>
          </p>
          <p>
            WhatsApp:{" "}
            <a
              href="https://wa.me/46700000000"
              target="_blank"
              rel="noreferrer"
            >
              Chat with us
            </a>
          </p>
        </div>

        {/* Delivery */}
        <div className="contact-section">
          <h2>🚚 Delivery</h2>
          <p>We deliver fresh cakes across the city within 24 hours.</p>
        </div>
      </div>
    </div>
  );
}

export default Contact;
