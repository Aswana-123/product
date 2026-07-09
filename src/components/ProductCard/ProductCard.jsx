import React from "react";
import "./ProductCard.css";

function ProductCard({ product }) {
    
  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.title}
        className="product-image"
      />

      <div className="product-info">
        <h3 className="product-title">
          {product.title.length > 40
            ? product.title.substring(0, 40) + "..."
            : product.title}
        </h3>

        <p className="product-category">
          {product.category}
        </p>

        <h4 className="product-price">
          ${product.price}
        </h4>

        <p className="product-rating">
          ⭐ {product.rating?.rate} ({product.rating?.count} Reviews)
        </p>

        <button className="view-btn">
          View Details
        </button>
      </div>
    </div>
  );
}

export default ProductCard;