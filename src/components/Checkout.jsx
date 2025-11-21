import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../service/firebase";
import { Link } from "react-router-dom";
import EmptyCart from "./EmptyCart";
import "../CSS/Checkout.css";

const Checkout = () => {
  const [buyer, setBuyer] = useState({});
  const [secondMail, setSecondMail] = useState(" ");
  const [error, setError] = useState(null);
  const [orderId, setOrderId] = useState(null);
  const { cart, total, clear } = useContext(CartContext);

  const buyerData = (e) => {
    setBuyer({
      ...buyer,
      [e.target.name]: e.target.value,
    });
  };

  const finalizarCompra = (e) => {
    e.preventDefault();

    if (!buyer.name || !buyer.lastname || !buyer.mail || !buyer.address) {
      setError("Complete todos los campos");
    } else if (buyer.mail !== secondMail) {
      setError("Los correos no son coherentes");
    } else {
      setError(null);
      let order = {
        comprador: buyer,
        compras: cart,
        total: total(),
        fecha: serverTimestamp(),
      };

      const ventas = collection(db, "orders");

      addDoc(ventas, order)
        .then((res) => {
          setOrderId(res.id);
          clear();
        })
        .catch((error) => console.log(error));
    }
  };

  if (!cart.length && !orderId) {
    return <EmptyCart />;
  }

  return (
    <>
      {orderId ? (
        <div className="Check1">
          <h2 className="Check2">Muchas Gracias</h2>
          <h4 className="Check3">Su Orden es:{orderId}</h4>
          <Link
            style={{ marginTop: "40px", marginLeft: "30px" }}
            className="btn btn-dark"
            to="/"
          >
            Volver a Home
          </Link>
        </div>
      ) : (
        <div className="Check4">
          <h1 className="Check5">Completar los Datos</h1>
          {error && <span className="Check6">{error}</span>}

          <form onSubmit={finalizarCompra}>
            <input
              style={{
                marginTop: "40px",
                width: "500px",
              }}
              className="form-control"
              name="name"
              type="text"
              placeholder="Ingresa tu nombre"
              onChange={buyerData}
            />
            <input
              className="form-control"
              name="lastname"
              type="text"
              placeholder="Ingresa tu apellido"
              onChange={buyerData}
            />
            <input
              className="form-control"
              name="address"
              type="text"
              placeholder="Ingresa tu dirección"
              onChange={buyerData}
            />
            <input
              className="form-control"
              name="mail"
              type="email"
              placeholder="Ingresa tu correo"
              onChange={buyerData}
            />
            <input
              className="form-control"
              name="secondmail"
              type="email"
              placeholder="Repeti tu correo"
              onChange={(e) => setSecondMail(e.target.value)}
            />
            <button
              type="submit"
              style={{ marginBottom: "-120px" }}
              className="btn btn-success"
            >
              Completar compra
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default Checkout;
