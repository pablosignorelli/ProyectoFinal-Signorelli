import React from "react";
import { Link } from "react-router-dom";
import "../CSS/EmptyCart.css";

const EmptyCart = () => {
  return (
    <span className="EmptyC1">
      <div>
        <h1 className="EmptyC2">Tu carrito esta vacio!</h1>

        <h3 className="EmptyC3">Te invitamos a ver nuestra tienda!!</h3>
        <Link
          style={{ marginLeft: "640px", marginBottom: "50px" }}
          className="btn btn-dark"
          to="/"
        >
          Ir a Compra
        </Link>
      </div>
    </span>
  );
};

export default EmptyCart;
