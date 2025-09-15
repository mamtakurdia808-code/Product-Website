// src/components/ShoppingCart.jsx

import React, { useContext } from "react";
import CartContext from "../context/CartContext";

function ShoppingCart() {
  const { cartTotal, setCartTotal } = useContext(CartContext);

  const handleCheckout = () => {
    alert(`Proceeding to checkout with ${cartTotal} items!`);
    setCartTotal(0); // reset cart
  };
  return (
    <div className="shopping-cart">
      <h2>🛍 Shopping Cart</h2>
      <p>Total items: {cartTotal}</p>
      {cartTotal > 0 && (
        <button className="checkout-btn" onClick={handleCheckout}>
          Checkout
        </button>
      )}
    </div>
  );
}
export default ShoppingCart;