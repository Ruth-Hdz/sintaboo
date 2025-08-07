import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product) => {
    // Asegurar que el precio sea número
    const productWithNumericPrice = {
      ...product,
      precio: parseFloat(product.precio) || 0
    };

    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === productWithNumericPrice.id);
      
      // Verificar stock disponible
      if (existingItem) {
        if (existingItem.cantidad >= productWithNumericPrice.stock) {
          alert('No hay suficiente stock disponible');
          return prevItems;
        }
        return prevItems.map(item =>
          item.id === productWithNumericPrice.id 
            ? { ...item, cantidad: item.cantidad + 1 } 
            : item
        );
      } else {
        // Si es nuevo producto, verificar que haya stock
        if (productWithNumericPrice.stock < 1) {
          alert('Producto agotado');
          return prevItems;
        }
        return [...prevItems, { 
          ...productWithNumericPrice, 
          cantidad: 1 
        }];
      }
    });
  };

  const removeFromCart = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const updateQuantity = (id, newQuantity) => {
    setCartItems(prevItems => 
      prevItems.map(item => {
        if (item.id === id) {
          // Validar que no supere el stock
          const quantity = Math.min(Math.max(newQuantity, 1), item.stock);
          return { ...item, cantidad: quantity };
        }
        return item;
      })
    );
  };

  const clearCart = () => setCartItems([]);

  const cartCount = cartItems.reduce((total, item) => total + item.cantidad, 0);
  const cartTotal = cartItems.reduce((total, item) => total + (item.precio * item.cantidad), 0);

  return (
    <CartContext.Provider value={{ 
      cartItems, 
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      clearCart,
      cartCount,
      cartTotal
    }}>
      {children}
    </CartContext.Provider>
  );
};