import React from "react";
import { Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../CSS/Item.css";

const Item = ({ prod }) => {
  return (
    <Card className="iTem1">
      <Card.Img className="iTem2" variant="top" src={prod.img} />
      <Card.Body>
        <Card.Title className="iTem3">{prod.name}</Card.Title>
        <Card.Text className="iTem4">${prod.price},00</Card.Text>
        <Link to={"/Item/" + prod.id} className="iTem5" variant="primary">
          Ver Más
        </Link>
      </Card.Body>
    </Card>
  );
};

export default Item;
