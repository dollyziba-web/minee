import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, DBProduct, DeliveryZone, Promotion } from '../types/database';
import { storeService, DEFAULT_DELIVERY_ZONES } from '../services/storeService';

interface CartContextType {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  discountAmount: number;
  total: number;
  selectedZone: DeliveryZone;
  appliedPromo: Promotion | null;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addItem: (product: DBProduct, size: string, color: string, quantity?: number) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  setSelectedZone: (zone: DeliveryZone) => void;
  applyPromoCode: (code: string) => Promise<{ success: boolean; message: string }>;
  removePromoCode: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'zinat_luxe_cart_v2';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [selectedZone, setSelectedZone] = useState<DeliveryZone>(DEFAULT_DELIVERY_ZONES[0]);
  const [appliedPromo, setAppliedPromo] = useState<Promotion | null>(null);
  const [discountAmount, setDiscountAmount] = useState<number>(0);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch {
        setItems([]);
      }
    }
  }, []);

  // Save to local storage on change
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const subtotal = items.reduce((sum, item) => sum + (item.price_ngn * item.quantity), 0);
  const deliveryFee = subtotal >= 250000 ? 0 : (selectedZone?.delivery_fee_ngn || 4500);
  const total = Math.max(0, subtotal + deliveryFee - discountAmount);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const addItem = (product: DBProduct, size: string, color: string, quantity: number = 1) => {
    const existingIndex = items.findIndex(
      item => item.product_id === product.id && 
              item.selected_size === size && 
              item.selected_color === color
    );

    if (existingIndex > -1) {
      const updated = [...items];
      updated[existingIndex].quantity += quantity;
      setItems(updated);
    } else {
      const newItem: CartItem = {
        id: `cart-${product.id}-${size}-${color}-${Date.now()}`,
        product_id: product.id,
        product,
        selected_size: size,
        selected_color: color,
        quantity,
        price_ngn: product.price_ngn
      };
      setItems(prev => [newItem, ...prev]);
    }

    setIsCartOpen(true);
  };

  const removeItem = (itemId: string) => {
    setItems(prev => prev.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }
    setItems(prev => prev.map(item => item.id === itemId ? { ...item, quantity } : item));
  };

  const clearCart = () => {
    setItems([]);
    setAppliedPromo(null);
    setDiscountAmount(0);
    localStorage.removeItem(CART_STORAGE_KEY);
  };

  const applyPromoCode = async (code: string): Promise<{ success: boolean; message: string }> => {
    const res = await storeService.validatePromoCode(code, subtotal);
    if (res.valid) {
      const promos = await storeService.getPromotions();
      const match = promos.find(p => p.code.toUpperCase() === code.trim().toUpperCase());
      if (match) {
        setAppliedPromo(match);
        setDiscountAmount(res.discountAmount);
      }
      return { success: true, message: res.message };
    }
    return { success: false, message: res.message };
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
    setDiscountAmount(0);
  };

  return (
    <CartContext.Provider value={{
      items,
      itemCount,
      subtotal,
      deliveryFee,
      discountAmount,
      total,
      selectedZone,
      appliedPromo,
      isCartOpen,
      setIsCartOpen,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      setSelectedZone,
      applyPromoCode,
      removePromoCode
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
