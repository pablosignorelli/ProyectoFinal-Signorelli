import "./CSS/App.css";
import "./components/Narvbar";
import Navbar from "./components/Narvbar";
import ItemListContainer from "./components/ItemListContainer";
import ItemDetailContainer from "./components/ItemDetailContainer";
import CartContainer from "./components/CartContainer";
import Error from "./components/Error";
import Checkout from "./components/checkout";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <div>
          <Navbar />
          <Routes>
            <Route
              path="/"
              element={<ItemListContainer saludos="Bienvenido a la tienda!!" />}
            />
            <Route
              path="/category/:type"
              element={<ItemListContainer saludos="Bienvenido a la tienda!!" />}
            />
            <Route path="/Item/:id" element={<ItemDetailContainer />} />
            <Route path="/cart" element={<CartContainer />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="*" element={<Error />} />
          </Routes>
        </div>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
