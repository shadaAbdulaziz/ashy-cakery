import "./Products.css";
import { Link } from "react-router-dom";
function Products() {
  return (
    <div>
      <div className="products-container">
        <div className="product-box">
          <h2>Cupcakes</h2>
          <div className="grid">
            <div className="card">
              <Link to="/cakes">
                <img src="/caco-cupcake.png" alt="Cupcake" />
              </Link>
              <h3>Chocolate Cupcake</h3>
            </div>

            <div className="card">
              <Link to="/cakes">
                <img src="/muffin.jpg" alt="Cupcake" />
              </Link>
              <h3>Muffin Cupcake</h3>
            </div>
            <div className="card">
              <Link to="/cakes">
                <img src="/red-cupcake.png" alt="Cupcake" />
              </Link>
              <h3>Red Velvet Cupcake</h3>
            </div>
            <div className="card">
              <Link to="/cakes">
                <img src="/vanilla.png" alt="Cupcake" />
              </Link>
              <h3>Vanilla Cupcake</h3>
            </div>
            <div className="card">
              <Link to="/cakes">
                <img src="/pist-cupcake.png" alt="Cupcake" />
              </Link>
              <h3>Pistachio Cupcake</h3>
            </div>
            <div className="card">
              <Link to="/cakes">
                <img src="/blue-cupcake.png" alt="Cupcake" />
              </Link>
              <h3>Strawberry Cupcake</h3>
            </div>
            <div className="card">
              <Link to="/cakes">
                <img src="/mango.png" alt="Cupcake" />
              </Link>
              <h3>Mango Cupcake</h3>
            </div>
            <div className="card">
              <Link to="/cakes">
                <img src="/ice.png" alt="Cupcake" />
              </Link>
              <h3>Ice-Cream Cupcake</h3>
            </div>
          </div>
        </div>

        <div className="product-box">
          <h2>Cakes</h2>
          <div className="grid">
            <div className="card">
              <Link to="/cakes">
                <img src="/fruit-cake.png" alt="Cupcake" />
              </Link>
              <h3>Fruit Cake</h3>
            </div>
            <div className="card">
              <Link to="/cakes">
                <img src="/caco-cake.png" alt="Cupcake" />
              </Link>
              <h3>Chocolate Cake</h3>
            </div>
            <div className="card">
              <Link to="/cakes">
                <img src="/honey.png" alt="Cupcake" />
              </Link>
              <h3>Honey Cake</h3>
            </div>
            <div className="card">
              <Link to="/cakes">
                <img src="/macron.png" alt="Cupcake" />
              </Link>
              <h3>Macron Cake</h3>
            </div>            
            <div className="card">
              <Link to="/cakes">
                <img src="/lemon-cake.jpg" alt="Cupcake" />
              </Link>
              <h3>Lemon Cake</h3>
            </div>
            <div className="card">
              <Link to="/cakes">
                <img src="/red-cake.png" alt="Cupcake" />
              </Link>
              <h3>Red Velvet Cake</h3>
            </div>
            <div className="card">
              <Link to="/cakes">
                <img src="/blue-cake.jpg" alt="Cupcake" />
              </Link>
              <h3>Red valvet Cupcake</h3>
            </div>
            <div className="card">
              <Link to="/cakes">
                <img src="/strawbeery-cake.png" alt="Cupcake" />
              </Link>
              <h3>Fruit Cupcake</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Products;
