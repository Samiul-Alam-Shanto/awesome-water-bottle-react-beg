import React from "react";
import "./bottle.css";
const Bottle = ({ bottle, handleAddToCart }) => {
  const { img, name, price, stock } = bottle;
  return (
    <div className="card">
      <img src={img} alt="" />
      <div className="bottle-text">
        <h3>{name}</h3>
        <p>${price}</p>
        <p>{stock} remaining</p>
        <button onClick={() => handleAddToCart(bottle)}>Buy Now</button>
      </div>
    </div>
  );
};

export default Bottle;
