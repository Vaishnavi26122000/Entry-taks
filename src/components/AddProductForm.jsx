import React, { useState } from "react";

const AddProductForm = ({ addProduct }) => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !price.trim()) {
      alert("Please fill both fields");
      return;
    }
    if (isNaN(price) || Number(price) <= 0) {
      alert("Price must be a positive number");
      return;
    }
    const success = addProduct({ name: name.trim(), price: Number(price) });
    if (success) {
      setName("");
      setPrice("");
    }
  };

  return (
    <form onSubmit={onSubmit} className="add-product-form">
      <input
        type="text"
        placeholder="Product name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
};

export default AddProductForm;
