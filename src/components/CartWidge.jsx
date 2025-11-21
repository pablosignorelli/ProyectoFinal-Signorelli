import { useContext } from "react";
import "../CSS/CartWidge.css";
import { Link } from "react-router-dom";

import { CartContext } from "../context/CartContext";

const CartWidge = () => {
  const { cartQuantity, cart } = useContext(CartContext);
  return (
    <div>
      <Link to="/cart">🛒</Link>
      <span className="numero">{cartQuantity()}</span>
    </div>
  );
};

export default CartWidge;
