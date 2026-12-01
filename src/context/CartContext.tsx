"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Product } from "@/data/products";
import { WHATSAPP_URL } from "@/lib/utils";

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CheckoutDetails {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  pincode?: string;
  specialInstructions?: string;
}

interface CartContextValue {
  items: CartItem[];
  isHydrated: boolean;
  isDrawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  addItem: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  showToast: (message: string) => void;
  totalItems: number;
  subtotal: number;
  toastMessage: string | null;
  buildWhatsAppOrderUrl: (customer: CheckoutDetails) => string;
}

const LEGACY_CART_STORAGE_KEY = "svr_cart_v1";

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Ensure any stale cart data from previous visits is purged and never restored
  useEffect(() => {
    try {
      window.localStorage.removeItem(LEGACY_CART_STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const addItem = (product: Product, quantity = 0) => {
    const safeQty = Math.floor(quantity);
    if (safeQty <= 0) return;
    setItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + safeQty }
            : item
        );
      }
      return [...prev, { product, quantity: safeQty }];
    });
    setToastMessage(`Added ${safeQty} × ${product.name} to Your Order`);
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => {
    setItems([]);
  };

  const showToast = (message: string) => {
    setToastMessage(message);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const buildWhatsAppOrderUrl = (customer: CheckoutDetails) => {
    const productLines = items
      .map(
        (item, index) =>
          `${index + 1}. ${item.product.name} (${item.product.weight}) × ${item.quantity} = ₹${item.product.price * item.quantity}`
      )
      .join("\n");

    const addressBlock = [
      customer.address.trim(),
      customer.city.trim(),
      customer.pincode?.trim() ? `Pincode: ${customer.pincode.trim()}` : "",
    ]
      .filter(Boolean)
      .join(", ");

    const lines = [
      "Namaskaram Sri Venkateswara Ruchulu,",
      "",
      "I would like to place the following order:",
      "",
      "*ORDER ITEMS*",
      productLines,
      "",
      `*Total Amount:* ₹${subtotal}`,
      "",
      "*CUSTOMER DETAILS*",
      `Name: ${customer.fullName.trim()}`,
      `Phone: ${customer.phone.trim()}`,
      `Delivery Address: ${addressBlock}`,
    ];

    if (customer.specialInstructions?.trim()) {
      lines.push("", `*Special Instructions:* ${customer.specialInstructions.trim()}`);
    }

    lines.push("", "Please confirm availability, packing time, and total amount. Thank you!");

    return `${WHATSAPP_URL}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  return (
    <CartContext.Provider
      value={{
        items,
        isHydrated: true,
        isDrawerOpen,
        setDrawerOpen,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        showToast,
        totalItems,
        subtotal,
        toastMessage,
        buildWhatsAppOrderUrl,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
