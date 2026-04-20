import React from "react";
import "./Home.css";
import { Link } from "react-router-dom";
const Home = () => {
  return (
    <div className="home">
      <div className="hero"></div>
      
        <h1>Welcome to Ashy Cakery Shop !</h1>
        <p>
          Discover our irresistible collection of cupcakes and cakes, freshly
          baked to make every celebration unforgettable. From rich chocolate
          delights to creamy vanilla dreams, every bite is a piece of happiness.
        </p>

        <Link to="/products">
          <button>View Products</button>
        </Link>
      
    </div>
  );
};

export default Home;
