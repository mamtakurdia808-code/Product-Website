// src/components/Product.jsx
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import CartContext from "../context/CartContext";

function Product({ product }) {
  const { cartTotal, setCartTotal } = useContext(CartContext);

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-img" />
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <button className="btn-buy" onClick={() => setCartTotal(cartTotal + 1)}>
        Buy
      </button>
      <Link to={`/product/${product.id}`} className="btn-link">
        View Details
      </Link>
    </div>
  );
}

export default Product;
