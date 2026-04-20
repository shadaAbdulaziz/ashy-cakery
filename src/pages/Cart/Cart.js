import React from "react";
import "./Cart.css";

const Cart = ({ cart, setCart }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart-text" >
      <h1>Your Cart 🛒 </h1>
      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          <div className="cart-box">
            {cart.map((item, index) => (
              <div key={index} className="cart-row">
                <span>
                  <b>{item.name}</b>
                </span>
                <span>Price: ${item.price}</span>
                <span>Qty: {item.quantity}</span>
                <span>Total: ${item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <h2>Grand Total: ${total}</h2>
          <button onClick={() => setCart([])} className="clear-btn">
            Clear Cart
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
