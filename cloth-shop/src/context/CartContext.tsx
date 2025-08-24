'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { CartItem } from '@/lib/types';

type CartContextValue = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  removeItem: (productId: string, variant?: { size?: string; color?: string }) => void;
  updateQuantity: (
    productId: string,
    quantity: number,
    variant?: { size?: string; color?: string }
  ) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

const STORAGE_KEY = 'cloth_shop_cart_v1';

function loadFromStorage(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

function saveToStorage(items: CartItem[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => loadFromStorage());

  useEffect(() => {
    saveToStorage(items);
  }, [items]);

  const addItem: CartContextValue['addItem'] = useCallback((item) => {
    setItems((prev) => {
      const { productId, size, color } = item;
      const quantity = item.quantity ?? 1;
      const index = prev.findIndex(
        (ci) => ci.productId === productId && ci.size === size && ci.color === color
      );
      if (index >= 0) {
        const next = [...prev];
        next[index] = { ...next[index], quantity: next[index].quantity + quantity };
        return next;
      }
      return [...prev, { productId, size, color, quantity }];
    });
  }, []);

  const removeItem: CartContextValue['removeItem'] = useCallback((productId, variant) => {
    setItems((prev) =>
      prev.filter(
        (ci) =>
          !(ci.productId === productId && ci.size === variant?.size && ci.color === variant?.color)
      )
    );
  }, []);

  const updateQuantity: CartContextValue['updateQuantity'] = useCallback(
    (productId, quantity, variant) => {
      setItems((prev) => {
        const index = prev.findIndex(
          (ci) => ci.productId === productId && ci.size === variant?.size && ci.color === variant?.color
        );
        if (index === -1) return prev;
        const next = [...prev];
        if (quantity <= 0) {
          next.splice(index, 1);
          return next;
        }
        next[index] = { ...next[index], quantity };
        return next;
      });
    },
    []
  );

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({ items, addItem, removeItem, updateQuantity, clear }),
    [items, addItem, removeItem, updateQuantity, clear]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

