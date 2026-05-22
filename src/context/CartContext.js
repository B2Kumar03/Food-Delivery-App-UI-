import React, { createContext, useContext, useState, useCallback } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState({});
  const [restaurant, setRestaurant] = useState(null);
  const [orders, setOrders] = useState([]);

  const addItem = useCallback((item, rest) => {
    if (restaurant && restaurant.id !== rest.id) {
      // Different restaurant — clear cart first
      setItems({ [item.id]: { item, qty: 1 } });
      setRestaurant(rest);
      return;
    }
    if (!restaurant) setRestaurant(rest);
    setItems(prev => {
      const existing = prev[item.id];
      return {
        ...prev,
        [item.id]: { item, qty: existing ? existing.qty + 1 : 1 },
      };
    });
  }, [restaurant]);

  const removeItem = useCallback((itemId) => {
    setItems(prev => {
      const existing = prev[itemId];
      if (!existing || existing.qty <= 1) {
        const next = { ...prev };
        delete next[itemId];
        if (Object.keys(next).length === 0) setRestaurant(null);
        return next;
      }
      return { ...prev, [itemId]: { ...existing, qty: existing.qty - 1 } };
    });
  }, []);

  const clearCart = useCallback(() => {
    setItems({});
    setRestaurant(null);
  }, []);

  const placeOrder = useCallback((address, paymentMethod = 'UPI') => {
    const cartItems = Object.values(items);
    const subtotal = cartItems.reduce((s, { item, qty }) => s + item.price * qty, 0);
    const delivery = restaurant?.deliveryFee ?? 29;
    const discount = Math.round(subtotal * 0.1);
    const total = subtotal + delivery - discount;

    const order = {
      id: `ORD-${Date.now().toString().slice(-4)}`,
      restaurantId: restaurant?.id,
      restaurantName: restaurant?.name,
      restaurantImage: restaurant?.image,
      items: cartItems.map(({ item, qty }) => ({ name: item.name, qty, price: item.price })),
      subtotal,
      delivery,
      discount,
      total,
      date: 'Just now',
      status: 'Preparing',
      step: 2,
      address,
      paymentMethod,
      riderName: 'Arjun Patil',
      riderPhone: '+91 98765 43210',
      riderImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80&auto=format&fit=crop',
      estimatedTime: restaurant?.time ?? '30–40',
      placedAt: new Date().toISOString(),
    };

    setOrders(prev => [order, ...prev]);
    clearCart();
    return order;
  }, [items, restaurant, clearCart]);

  const updateOrderStep = useCallback((orderId, step) => {
    setOrders(prev =>
      prev.map(o =>
        o.id === orderId
          ? { ...o, step, status: ['', 'Order Placed', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered'][step] }
          : o
      )
    );
  }, []);

  const totalItems = Object.values(items).reduce((s, { qty }) => s + qty, 0);
  const totalPrice = Object.values(items).reduce((s, { item, qty }) => s + item.price * qty, 0);

  return (
    <CartContext.Provider value={{
      items,
      restaurant,
      orders,
      addItem,
      removeItem,
      clearCart,
      placeOrder,
      updateOrderStep,
      totalItems,
      totalPrice,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
