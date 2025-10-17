import React from "react";

const ProductCard = ({ product, onAdd }) => {
  return (
    <div className="product-crd">
      <img src="product-image" alt="product-name" />
      <h3>{product.name}</h3>
      <p>{product.price}</p>
      <span>instock</span>
      <button>add to cart</button>
    </div>
  );
};

export default ProductCard;
