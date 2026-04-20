import React, { useState } from "react";
import "./Cakes.css";
const Cakes = ({ cart, setCart }) => {
  const [addedId, setAddedId] = useState(null);
  const addToCart = (item, quantity) => {
    const newItem = {
      ...item,
      quantity: Number(quantity),
    };

    setCart([...cart, newItem]);
  };
  const cakes = [
    { id: 1, name: "Chocolate Cake", price: 20, image: "/caco-cupcake.png" },
    { id: 2, name: "Muffin Cake", price: 25, image: "/muffin.jpg" },
    { id: 3, name: "Red velvet Cake", price: 18, image: "/red-cupcake.png" },
    { id: 4, name: "Vanilla Cake", price: 30, image: "/vanilla.png" },
    { id: 5, name: "Pistachio Cake", price: 22, image: "/pist-cupcake.png" },
    { id: 6, name: "Vanilla Cake", price: 27, image: "/blue-cupcake.png" },
    { id: 14, name: "Iced Cake", price: 25, image: "/ice.png" },
    { id: 15, name: "Mango Cake", price: 20, image: "/mango.png" },
  ];

  const cupcakes = [
    { id: 7, name: "Fruit Cake", price: 80, image: "/fruit-cake.png" },
    { id: 8, name: "Chocolate Cake", price: 95, image: "/caco-cake.png" },
    { id: 9, name: "Vanilla Cake", price: 77, image: "/lemon-cake.jpg" },
    { id: 10, name: "Red Velvet Cake", price: 85, image: "/red-cake.png" },
    { id: 11, name: "Blueberry Cake", price: 90, image: "/blue-cake.jpg" },
    {
      id: 12,
      name: "Strawberry Cake",
      price: 88,
      image: "/strawbeery-cake.png",
    },
    { id: 13, name: "Honey Cake", price: 90, image: "/honey.png" },
    { id: 16, name: "Macron Cake", price: 100, image: "/macron.png" },
  ];

  return (
    <div>
      <h1>
        Discover our delicious collection and treat yourself to something
        special !
      </h1>
      <div className="products-row">
        {cakes.map((item) => (
          <div className="product-card" key={item.id}>
            <img src={item.image} alt={item.name} width="150" />
            <p>{item.name}</p>
            <p>${item.price}</p>
            <input type="number" min="1" defaultValue="1" />
            <button
              onClick={(e) => {
                const input = e.target.parentElement.querySelector("input");

                const quantity = Number(input.value) || 1;

                setCart((prev) => [...prev, { ...item, quantity }]);
                setAddedId(item.id);
                input.value = 1;
                setTimeout(() => {
                  setAddedId(null);
                }, 1500);
              }}
            >
              {addedId === item.id ? "✅ Added!" : "Add to Cart"}
            </button>
          </div>
        ))}
      </div>

      <div className="products-row">
        {cupcakes.map((item) => (
          <div className="product-card" key={item.id}>
            <img src={item.image} alt={item.name} width="150" />
            <p>{item.name}</p>
            <p>${item.price}</p>
            <input type="number" min="1" defaultValue="1" />
            <button
              onClick={(e) => {
                const input = e.target.parentElement.querySelector("input");

                const quantity = Number(input.value) || 1;

                setCart((prev) => [...prev, { ...item, quantity }]);
                setAddedId(item.id);
                
                input.value = 1;
                setTimeout(() => {
                  setAddedId(null);
                }, 1500);
              }}
            >
              {addedId === item.id ? "✅ Added!" : "Add to Cart"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cakes;
