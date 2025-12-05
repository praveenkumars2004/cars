import React, { useState, useEffect } from "react";
import "./testcart.css";

function Cart() {
  const [cart, setCart] = useState([]);

  // Load cart from localStorage on first render
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const increaseQty = (index) => {
    const updatedCart = [...cart];
    updatedCart[index].qty += 1;
    setCart(updatedCart);
  };

  const decreaseQty = (index) => {
    const updatedCart = [...cart];
    if (updatedCart[index].qty > 1) {
      updatedCart[index].qty -= 1;
      setCart(updatedCart);
    }
  };

  const removeItem = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);
    setCart(updatedCart);
  };

  const totalPrice = cart.reduce((total, item) => total + item.price * item.qty, 0);

  return (
    <div className="cart-container">
      <h2>Your Cart 🛒</h2>
      {cart.length === 0 ? (
        <p className="empty-msg">Your cart is empty</p>
      ) : (
        cart.map((item, index) => (
          <div className="cart-item" key={index}>
            <div>
              <h4>{item.name}</h4>
              <p>₹{item.price}</p>
            </div>
            <div className="cart-actions">
              <button onClick={() => decreaseQty(index)}>-</button>
              <span>{item.qty}</span>
              <button onClick={() => increaseQty(index)}>+</button>
            </div>
            <button className="remove-btn" onClick={() => removeItem(index)}>❌</button>
          </div>
        ))
      )}
      {cart.length > 0 && (
        <div className="total-section">
          <h3>Total: ₹{totalPrice}</h3>
        </div>
      )}
    </div>
  );
}

export default Cart;
