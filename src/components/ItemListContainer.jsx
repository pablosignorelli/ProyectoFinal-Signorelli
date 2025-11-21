import { useEffect, useState } from "react";

import ItemList from "./ItemList";
import { useParams } from "react-router-dom";
import LoaderComponent from "./LoaderComponent";

import { collection, getDocs, where, query, addDoc } from "firebase/firestore";
import { db } from "../service/firebase";

const ItemListContainer = (props) => {
  const [data, setData] = useState([]);
  const { type } = useParams();
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    setLoader(true);

    const productsCollection = type
      ? query(collection(db, "productos"), where("category", "==", type))
      : collection(db, "productos");

    getDocs(productsCollection)
      .then((res) => {
        const list = res.docs.map((doc) => {
          console.log(res.docs);
          return {
            id: doc.id,
            ...doc.data(),
          };
        });
        setData(list);
      })
      .catch((error) => console.log(error))
      .finally(() => setLoader(false));
  }, [type]);

  return (
    <>
      {loader ? (
        <LoaderComponent />
      ) : (
        <div style={{ backgroundColor: "white" }}>
          <h1 className="text-success">{props.saludo}</h1>
          <ItemList data={data} />
        </div>
      )}
    </>
  );
};

export default ItemListContainer;
