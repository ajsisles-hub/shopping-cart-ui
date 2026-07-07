import { createContext, useContext, useState, useEffect } from "react";


export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const stored = localStorage.getItem('cart');
    return stored ? JSON.parse(stored) : [];
  });


  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])




  const addToCart = (product) => {
    setCart((prevCart) => {

      // checking of item already exist in cart: 
      const isExist = prevCart.find((item) => item.id === product.id)
      if (isExist) {
        return prevCart.map((item) => item.id === product.id
          ? { ...item, qty: item.qty + 1 } : item);
      }

      return [...prevCart, { ...product, qty: 1 }]
    })
  };


  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id))
  };

  const clearCart = () => {
    setCart([]);
  }

  return (
    <CartContext.Provider value={{
      cart, addToCart,
      removeFromCart, clearCart
    }}>
      {children}
    </CartContext.Provider>
  );

}


export function useCart() {
  return useContext(CartContext);
}


