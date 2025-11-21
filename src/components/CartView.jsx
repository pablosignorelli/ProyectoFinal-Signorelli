import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import "../CSS/CartView.css";
import Swal from "sweetalert2";

const CartView = () => {
  const { cart, removeItem, clear, total, cartQuantity } =
    useContext(CartContext);

  const confirmacion = () => {
    Swal.fire({
      title: "Estas seguro de vaciar el producto?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Si, vaciar el carrito!!",
    }).then((result) => {
      if (result.isConfirmed) {
        clear();
        Swal.fire({
          title: "Eliminado!",
          text: "Has vaciado el carrito de manera exitosa.",
          icon: "success",
        });
      }
    });
  };

  return (
    <div>
      <h1 className="CartV1">Tu carrito</h1>
      <div className="CartV2">
        {cart.map((compra) => (
          <div key={compra.id}>
            <img src={compra.img} alt={compra.name} className="CartV3" />

            <span className="CartV4">{compra.name}</span>
            <span className="CartV5"> ${compra.price},00</span>
            <span className="CartV6">Cantidad: {compra.quantity}</span>
            <span className="CartV7">
              Precio final: ${compra.quantity * compra.price},00
            </span>

            <button
              style={{ marginLeft: "280px" }}
              className="btn btn-danger"
              onClick={() => removeItem(compra.id)}
            >
              X
            </button>
          </div>
        ))}
        <h4 className="CartV8">Productos: {cartQuantity()}</h4>
        <h4 className="CartV9">Total: ${total()},00</h4>
      </div>

      <div>
        <button className="CartV10" onClick={confirmacion}>
          Vaciar Carrito
        </button>

        <Link className="CartV11" to="/checkout">
          Terminar compra
        </Link>
      </div>
    </div>
  );
};

export default CartView;
