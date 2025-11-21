import React from "react";
import "../CSS/ItemDetail.css";
import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import ItemCount from "./ItemCount";
import { CartContext } from "../context/CartContext";
import Swal from "sweetalert2";

const ItemDetail = ({ detalle }) => {
  const { cart, addItem, ItemQuantity } = useContext(CartContext);

  const [purchase, setPurchase] = useState(false);

  const onAdd = (cantidad) => {
    console.log(`Agregaste ${cantidad} al carrito`);
    setPurchase(true);
    addItem(detalle, cantidad);
    Swal.fire({
      title: "Usted agrego al carrito!",
      icon: "success",
      draggable: true,
    });
  };

  const stockActualizado = detalle.stock - ItemQuantity(detalle.id);

  return (
    <div>
      <h1 className="iTemD1">Detalle de:{detalle.name}</h1>
      <img src={detalle.img} alt={detalle.name} className="iTemD2" />
      <p className="iTemD3">{detalle.description}</p>
      <p className="iTemD4">${detalle.price},00</p>

      <p className="iTemD5">Stock Disponible:{stockActualizado}</p>
      {purchase ? (
        <Link to="/cart" className="iTemD6">
          Terminar Compra
        </Link>
      ) : (
        <ItemCount stock={stockActualizado} onAdd={onAdd} />
      )}
    </div>
  );
};

export default ItemDetail;
