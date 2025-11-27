import React from "react";

const ProductList = ({ products, deleteProduct }) => (
  <div className="product-list">
    {products.length === 0 ? (
      <p>No Product Found</p>
    ) : (
      products.map(({ name, price }) => (
        <div key={name} className="product-item">
          <span>
            {name} ${price}
          </span>
          <button onClick={() => deleteProduct(name)}>X</button>
        </div>
      ))
    )}
  </div>
);

export default ProductList;
