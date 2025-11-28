import React, { useState } from "react";
import "./App.css";

function GroceryApp() {
  const items = [
    { name: "Apples", price: 50 },
    { name: "Bananas", price: 30 },
    { name: "Tomatoes", price: 40 }
  ];

  const paymentOptions = ["GPay", "Tap to Pay", "Cash On Delivery"];

  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [showPayment, setShowPayment] = useState(false);
  const [currentPaymentIndex, setCurrentPaymentIndex] = useState(0);

  const addToCart = (item) => {
    setCart([...cart, item]);
    setTotal(total + item.price);
  };

  const handleBuy = () => {
    if (cart.length === 0) {
      alert("Your cart is empty! Add items first.");
    } else {
      setShowPayment(true);
    }
  };

  const nextPayment = () => {
    setCurrentPaymentIndex((prev) => (prev + 1) % paymentOptions.length);
  };

  const confirmPayment = () => {
    const selectedMethod = paymentOptions[currentPaymentIndex];
    alert(`✅ Payment Successful! \nMethod: ${selectedMethod}`);

    setCart([]);
    setTotal(0);
    setShowPayment(false);
    setCurrentPaymentIndex(0);
  };

  return (
    <div className="container">
      <h2 className="title">🛍️ Grocery Delivery App</h2>

      <div className="items">
        {items.map((item, i) => (
          <div key={i} className="item-card">
            <p className="item-name">{item.name}</p>
            <p className="item-price">₹{item.price}</p>
            <button className="add-btn" onClick={() => addToCart(item)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h3>🛒 Total: ₹{total}</h3>
        <p>{cart.length} items in cart</p>
        <button className="buy-btn" onClick={handleBuy}>Proceed to Payment</button>
      </div>

      {showPayment && (
        <div className="payment-box">
          <h4>Select Payment Method</h4>

          <div className="payment-option">
            {paymentOptions[currentPaymentIndex]}
          </div>

          <button className="next-btn" onClick={nextPayment}>
            Next ➡
          </button>

          <button className="confirm-btn" onClick={confirmPayment}>
            Pay ✅
          </button>
        </div>
      )}
    </div>
  );
}

export default GroceryApp;
