import React from "react";
import ProductCard from "./ProductCard";
import "./ProductGrid.css";

function ProductGrid({ products }) {
  return (
    <div className="product-grid">
      {products.length > 0 ? (
        products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))
      ) : (
        <div className="no-products">
          <h2>No Products Found</h2>
          <p>Try changing your search or filter.</p>
        </div>
      )}
    </div>
  );
}

export default ProductGrid;