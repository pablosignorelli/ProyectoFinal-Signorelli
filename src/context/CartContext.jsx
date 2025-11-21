import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addItem = (item, qty) => {
    if (isInCart(item.id)) {
      setCart(
        cart.map((prod) => {
          if (prod.id === item.id) {
            return { ...prod, quantity: prod.quantity + qty };
          } else {
            return prod;
          }
        })
      );
    } else {
      setCart([...cart, { ...item, quantity: qty }]);
    }
  };

  const removeItem = (id) => {
    setCart(cart.filter((prod) => prod.id !== id));
  };

  const isInCart = (id) => {
    return cart.some((prod) => prod.id === id);
  };

  const clear = () => {
    setCart([]);
  };

  const total = () => {
    return cart.reduce((acc, item) => acc + item.quantity * item.price, 0);
  };

  const cartQuantity = () => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  };

  const ItemQuantity = (id) => {
    const itemInCart = cart.find((prod) => prod.id === id);

    if (itemInCart) {
      return itemInCart.quantity;
    } else {
      return 0;
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        removeItem,
        clear,
        total,
        cartQuantity,
        ItemQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
