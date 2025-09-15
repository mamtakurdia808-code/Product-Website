import React from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data/products";

function ProductDetails() {
  const { prodid } = useParams();
  const product = products.find((p) => p.id.toString() === prodid);

  if (!product) {
    return <h2 className="product-not-found">Product not found!</h2>;
  }

  return (
    <div className="product-details-container">
      <img src={product.image} alt={product.name} className="product-details-img" />
      <div className="product-details-info">
        <h2>{product.name}</h2>
        <p className="price">Price: ₹{product.price}</p>
        <p>{product.description}</p>
        <p><strong>Manufacturer:</strong> {product.manufacturer}</p>
        <Link to="/" className="back-btn">← Back to Products</Link>
      </div>
    </div>
  );
}

export default ProductDetails;
