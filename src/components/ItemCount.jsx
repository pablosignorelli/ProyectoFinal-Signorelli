import { useState, useEffect } from "react";
import "../CSS/ItemCount.css";

const ItemCount = ({ stock, onAdd }) => {
  const [count, setCount] = useState(1);

  const sumar = () => {
    if (count < stock) {
      setCount(count + 1);
    }
  };

  const restar = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };
  const ejecutarCompra = () => {
    onAdd(count);
  };
  console.log("ItemCount");

  return (
    <>
      {stock > 0 ? (
        <>
          <div>
            <button
              className="ItemCou1"
              onClick={restar}
              disabled={count === 0}
            >
              -
            </button>
            <span className="ItemCou2">{count}</span>
            <button className="ItemCou3" onClick={sumar}>
              +
            </button>
          </div>
          <button
            className="ItemCou4"
            onClick={ejecutarCompra}
            disabled={count === 0 || stock === 0}
          >
            Comprar
          </button>
        </>
      ) : (
        <p className="ItemCou5">Por el momento no contamos con stock</p>
      )}
    </>
  );
};

export default ItemCount;
