import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item) => {
    setCart((prevCart) => {
      const itemKey = `${item.id}-${item.size}`;
      const existingItem = prevCart.find((i) => `${i.id}-${i.size}` === itemKey);
      if (existingItem) {
        return prevCart.map((i) =>
          `${i.id}-${i.size}` === itemKey ? { ...i, quantity: i.quantity + item.quantity } : i
        );
      }
      return [...prevCart, { ...item, quantity: item.quantity || 1 }];
    });
  };

  const removeFromCart = (id, size) => {
    setCart((prevCart) => prevCart.filter((item) => `${item.id}-${item.size}` !== `${id}-${size}`));
  };

  const updateQuantity = (id, size, newQuantity) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        `${item.id}-${item.size}` === `${id}-${size}`
          ? { ...item, quantity: Math.max(1, newQuantity) }
          : item
      )
    );
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity }}>
      {children}
    </CartContext.Provider>
  );
};