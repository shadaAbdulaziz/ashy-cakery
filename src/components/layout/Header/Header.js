import React from "react";
import "./Header.css";
import { Link } from "react-router-dom";
import { useState } from "react";

const Header = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="header">
      <div className="logo">
        <img src="/logo.png" alt="Ashy Logo" />
        <div className="menu-icon" onClick={() => setOpen((prev) => !prev)}>
          ☰
        </div>
      </div>

      <nav className={`nav-links ${open ? "active" : ""}`}>
        <Link to="/" onClick={() => setOpen(false)}>
          Home
        </Link>
        <Link to="/products" onClick={() => setOpen(false)}>
          Products
        </Link>
        <Link to="/about" onClick={() => setOpen(false)}>
          About
        </Link>
        <Link to="/contact" onClick={() => setOpen(false)}>
          Contact
        </Link>
        <Link to="/cart" onClick={() => setOpen(false)}>
          Cart
        </Link>
      </nav>
    </div>
  );
};

export default Header;
