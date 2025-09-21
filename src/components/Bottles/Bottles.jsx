import React, { use, useState } from "react";
import Bottle from "../Bottle/Bottle";
import "./bottles.css";

const Bottles = ({ bottlePromise }) => {
  const bottles = use(bottlePromise);

  const [cart, setCart] = useState([]);
  const handleAddToCart = (bottle) => {
    // console.log("added cart", bottle.name);
    const newCart = [...cart, bottle];
    setCart(newCart);
  };
  return (
    <div>
      <h4>Bottles : {bottles.length}</h4>
      <p>Added To Cart : {cart.length}</p>
      <div className="bottles">
        {bottles.map((bottle) => (
          <Bottle
            key={bottle.id}
            handleAddToCart={handleAddToCart}
            bottle={bottle}
          ></Bottle>
        ))}
      </div>
    </div>
  );
};

export default Bottles;
