import React, { useState, useEffect } from "react";
import products from "../../data/script";
import ProductCard from "../../components/ProductCard";
import ProductModal from "../../components/ProductModal";
import Header from "../../components/Header";
const Home = () => {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [selected, setSelected] = useState("");
  const [modalProduct, setModalProduct] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;
  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (selected ? p.category === selected : true)
  );
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart), [cart]);
  });
  const paginated = filtered.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );
  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };
  return (
    <div className="home">
      <Header search={search} setSearch={setSearch} cartCount="6" />
      <div className="container">
        <div className="product-list">
          {/* <FilterSidebar /> */}
          <main>
            {paginated.map((p) => (
              <ProductCard key={p.id} product={p} onAdd={addToCart} />
            ))}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Home;
