import { createContext, useContext, useState } from "react";


export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);



  const addToCart = (product) => {
    setCart(() => {

      // checking of item already exist in cart: 
      const isExist = preview.find(() => item.id === product.id)
      if (isExist) {
        return preview.map((item) => item.id === product.id
          ? { ...item, qty: item.qty + 1 } : item);
      }

      return [...preview, { ...product, qty: 1 }]
    })
  }

  return (
    <CartContext.Provider value={{ cart, addToCart }}>
      {children}
    </CartContext.Provider>
  );

}


export function useCart() {
  return useContext(CartContext);
}


