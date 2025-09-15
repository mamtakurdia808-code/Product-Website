import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductPanel from "./components/ProductPanel";
import UserChat from "./components/UserChat";
import CheckoutForm from "./components/CheckoutForm";
import ProductDetails from "./components/ProductDetails";
import CartContext from "./context/CartContext";
import "./App.css";

function App() {
  const [cartTotal, setCartTotal] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);

  const addToCart = (product) => {
    setCartTotal((prevCart) => [...prevCart, product]);
  };

  return (
    <CartContext.Provider value={{ cartTotal, setCartTotal }}>
      <BrowserRouter>
        <div className="app-container">
          <h1 className="app-title">My Stylish Shop</h1>

          <Routes>
            <Route path="/" element={<ProductPanel onAddToCart={addToCart} />} />
            <Route path="/product/:prodid" element={<ProductDetails onAddToCart={addToCart} />} />
          </Routes>

          <div className="shopping-cart">
            <h2>🛒 Checkout</h2>
            {cartTotal.length === 0 ? (
              <p>No items added yet.</p>
            ) : (
              cartTotal.map((item, i) => (
                <p key={i}>
                  {item.name} - ₹{item.price}
                </p>
              ))
            )}
            <button
              className="checkout-btn"
              onClick={() => {
                if (cartTotal.length > 0) setShowCheckout(true);
              }}
            >
              Checkout
            </button>
          </div>

          {showCheckout && <CheckoutForm onClose={() => setShowCheckout(false)} />}

          <UserChat />
        </div>
      </BrowserRouter>
    </CartContext.Provider>
  );
}

export default App;
