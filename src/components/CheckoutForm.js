import React, { useState, useContext } from "react";
import CartContext from "../context/CartContext";

function CheckoutForm({ onClose }) {
  const { cartTotal, setCartTotal } = useContext(CartContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    paymentMethod: "Card",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePayment = (e) => {
    e.preventDefault();

    if (cartTotal.length === 0) {
      alert("Your cart is empty! Please add items before checking out.");
      onClose();
      return;
    }

    alert("✅ Payment Successful! Thank you for shopping.");

    // ✅ Clear the cart
    setCartTotal([]);

    // ✅ Reset form fields
    setFormData({
      name: "",
      email: "",
      address: "",
      paymentMethod: "Card",
    });

    // ✅ Close the form/modal
    onClose();
  };

  return (
    <div className="checkout-modal">
      <div className="checkout-box">
        <h2>Checkout</h2>
        <form onSubmit={handlePayment}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="address"
            placeholder="Shipping Address"
            value={formData.address}
            onChange={handleChange}
            required
          />
          <select
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleChange}
          >
            <option value="Card">Card</option>
            <option value="UPI">UPI</option>
            <option value="COD">Cash on Delivery</option>
          </select>

          <button type="submit" className="btn-pay">
            Pay Now
          </button>
          <button
            type="button"
            className="btn-cancel"
            onClick={onClose}
          >Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

export default CheckoutForm;
