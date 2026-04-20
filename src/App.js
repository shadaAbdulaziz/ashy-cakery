import './App.css';
import Home from "./pages/Home/Home";
import Header from "./components/layout/Header/Header";
import Footer from "./components/layout/Footer/Footer";
import Products from "./pages/Products/Products";
import Contact from "./pages/Contact/Contact";
import About from "./pages/About/About";
import Cakes from "./pages/Cakes/Cakes";
import Cart from "./pages/Cart/Cart";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import React, { useState } from "react";
function App() {
  const [cart, setCart] = useState([]);
  return (
    <div className="App">
      <Router>
        <Header />        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/cakes"
            element={<Cakes cart={cart} setCart={setCart} />}
          />

          <Route
            path="/cart"
            element={<Cart cart={cart} setCart={setCart} />}
          />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
