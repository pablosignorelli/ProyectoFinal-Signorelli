import React from "react";
import { Spinner } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "../CSS/LoaderComponent.css";

function LoaderComponent() {
  return (
    <div className="LoaderC1">
      <Spinner
        className="LoaderC2"
        animation="border"
        variant="success"
      ></Spinner>

      <h1 className="LoaderC3">Cargando...</h1>
    </div>
  );
}

export default LoaderComponent;
