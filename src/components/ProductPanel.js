import React from "react";
import { Link } from "react-router-dom";
import products from "../data/products";

function ProductPanel({ onAddToCart }) {
  return (
    <div>
      <h2 className="section-title">Our Products</h2>
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>

            <button className="btn-buy" onClick={() => onAddToCart(product)}>
              Buy Now
            </button><br></br>

            <Link to={`/product/${product.id}`} className="btn-link">
              View Product Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
export default ProductPanel;
