// pages/HomePage.jsx
import React, { useState } from "react";
import AddProductForm from "../components/AddProductForm";
import SearchBar from "../components/SearchBar";
import ProductList from "../components/ProductList";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const addProduct = (product) => {
    const exists = products.some(
      (p) => p.name.toLowerCase() === product.name.toLowerCase()
    );
    if (exists) {
      alert("Product already exists");
      return false;
    }
    setProducts([...products, product]);
    return true;
  };

  const deleteProduct = (name) => {
    setProducts(products.filter((p) => p.name !== name));
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="home-container">
      <header>
        <h2>Product Management</h2>
        <button onClick={logout} className="logout-btn">
          Logout
        </button>
      </header>
      <AddProductForm addProduct={addProduct} />
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <ProductList products={filteredProducts} deleteProduct={deleteProduct} />
    </div>
  );
};

export default HomePage;
