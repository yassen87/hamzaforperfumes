"use client";

import { useState, useEffect, useCallback } from "react";
import { Perfume } from "@/types";
import { CartItem } from "@/components/CartDrawer";

const CART_KEY = "hamza_perfumes_cart";
const WISHLIST_KEY = "hamza_perfumes_wishlist";

export function useCart() {
  const [cartItems, setCartItemsState] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIdsState] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const storedCart = localStorage.getItem(CART_KEY);
      if (storedCart) {
        setCartItemsState(JSON.parse(storedCart));
      }
      const storedWishlist = localStorage.getItem(WISHLIST_KEY);
      if (storedWishlist) {
        setWishlistIdsState(JSON.parse(storedWishlist));
      }
    } catch (e) {
      console.error("Failed to load cart from storage", e);
    }
    setIsLoaded(true);

    const handleSync = () => {
      try {
        const storedCart = localStorage.getItem(CART_KEY);
        if (storedCart) setCartItemsState(JSON.parse(storedCart));
        const storedWishlist = localStorage.getItem(WISHLIST_KEY);
        if (storedWishlist) setWishlistIdsState(JSON.parse(storedWishlist));
      } catch (e) {}
    };

    window.addEventListener("hamza_cart_sync", handleSync);
    window.addEventListener("storage", handleSync);
    return () => {
      window.removeEventListener("hamza_cart_sync", handleSync);
      window.removeEventListener("storage", handleSync);
    };
  }, []);

  const saveCart = useCallback((items: CartItem[]) => {
    setCartItemsState(items);
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
      window.dispatchEvent(new Event("hamza_cart_sync"));
    } catch (e) {}
  }, []);

  const saveWishlist = useCallback((ids: string[]) => {
    setWishlistIdsState(ids);
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(ids));
      window.dispatchEvent(new Event("hamza_cart_sync"));
    } catch (e) {}
  }, []);

  const addToCart = useCallback(
    (perfume: Perfume, quantity = 1) => {
      setCartItemsState((prev) => {
        let next: CartItem[];
        const existing = prev.find((i) => i.perfume.id === perfume.id);
        if (existing) {
          next = prev.map((i) =>
            i.perfume.id === perfume.id ? { ...i, quantity: i.quantity + quantity } : i
          );
        } else {
          next = [...prev, { perfume, quantity }];
        }
        try {
          localStorage.setItem(CART_KEY, JSON.stringify(next));
          window.dispatchEvent(new Event("hamza_cart_sync"));
        } catch (e) {}
        return next;
      });
    },
    []
  );

  const updateQuantity = useCallback((id: string, delta: number) => {
    setCartItemsState((prev) => {
      const next = prev
        .map((item) => {
          if (item.perfume.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
      try {
        localStorage.setItem(CART_KEY, JSON.stringify(next));
        window.dispatchEvent(new Event("hamza_cart_sync"));
      } catch (e) {}
      return next;
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setCartItemsState((prev) => {
      const next = prev.filter((i) => i.perfume.id !== id);
      try {
        localStorage.setItem(CART_KEY, JSON.stringify(next));
        window.dispatchEvent(new Event("hamza_cart_sync"));
      } catch (e) {}
      return next;
    });
  }, []);

  const clearCart = useCallback(() => {
    saveCart([]);
  }, [saveCart]);

  const toggleWishlist = useCallback((perfume: Perfume) => {
    let status = false;
    setWishlistIdsState((prev) => {
      const exists = prev.includes(perfume.id);
      status = !exists;
      const next = exists ? prev.filter((id) => id !== perfume.id) : [...prev, perfume.id];
      try {
        localStorage.setItem(WISHLIST_KEY, JSON.stringify(next));
        window.dispatchEvent(new Event("hamza_cart_sync"));
      } catch (e) {}
      return next;
    });
    return status;
  }, []);

  return {
    cartItems,
    wishlistIds,
    isLoaded,
    addToCart,
    updateQuantity,
    removeItem,
    clearCart,
    toggleWishlist,
    setCartItems: saveCart,
  };
}
