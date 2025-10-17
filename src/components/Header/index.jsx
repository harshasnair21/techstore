import React from "react";
import { CiShoppingCart } from "react-icons/ci";
import "./index.css";
const Header = ({ search, setSearch, cartCount }) => {
  return (
    <div className="header">
      <h1>
        <CiShoppingCart />
        Tech Store
      </h1>
      <input
        className="search"
        type="text"
        placeholder="Search Products..."
        value={search}
        onChange={(e) => (setSearch = e.target.value)}
      />
      <div className="cart">
        <CiShoppingCart /> <span>{cartCount}</span>
      </div>
    </div>
  );
};

export default Header;
