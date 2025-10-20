import React from "react";
import { FaBeer } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
const Cart = ({ size }) => {
  return (
    <>
      <span className={`text-${size}`}>
        <FaShoppingCart />
      </span>
    </>
  );
};
export default Cart;
