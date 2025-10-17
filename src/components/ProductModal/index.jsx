import React from "react";
import { IoIosClose } from "react-icons/io";

const ProductModal = () => {
  return (
    <div className="prodcut-moodal">
      <div className="modal-content">
        <button className="close-button">
          <IoIosClose />
        </button>
        <div className="product-details">
          <h2>prodct name</h2>
          <p>pdct desc</p>
          <p>pdct price</p>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
