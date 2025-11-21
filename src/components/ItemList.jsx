import React from "react";
import Item from "../components/Item";
import "../CSS/ItemList.css";

const ItemList = ({ data }) => {
  return (
    <div className="ItemL">
      {data.map((prod) => (
        <Item key={prod.id} prod={prod} />
      ))}
    </div>
  );
};

export default ItemList;
