"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  MessageCircle,
  Sparkles,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { useCart, CheckoutDetails } from "@/context/CartContext";
import { DISPLAY_PHONE, formatPrice } from "@/lib/utils";

type DrawerStep = "cart" | "checkout";

interface FormErrors {
  fullName?: string;
  phone?: string;
  address?: string;
  city?: string;
  pincode?: string;
}

export function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    setDrawerOpen,
    updateQuantity,
    removeItem,
    clearCart,
    showToast,
    totalItems,
    subtotal,
    buildWhatsAppOrderUrl,
  } = useCart();

  const [step, setStep] = useState<DrawerStep>("cart");
  const [form, setForm] = useState<CheckoutDetails>({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    specialInstructions: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (!isDrawerOpen) {
      setStep("cart");
      setErrors({});
    }
  }, [isDrawerOpen]);

  useEffect(() => {
    if (items.length === 0 && step === "checkout") {
      setStep("cart");
    }
  }, [items.length, step]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    }
    const digits = form.phone.replace(/\D/g, "");
    if (!form.phone.trim()) {
      nextErrors.phone = "Please enter your phone number.";
    } else if (digits.length < 10) {
      nextErrors.phone = "Please enter a valid 10-digit phone number.";
    }
    if (!form.address.trim()) {
      nextErrors.address = "Please enter your delivery address.";
    }
    if (!form.city.trim()) {
      nextErrors.city = "Please enter your city.";
    }
    if (form.pincode?.trim() && !/^\d{6}$/.test(form.pincode.trim())) {
      nextErrors.pincode = "Pincode should be 6 digits.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!validate()) return;

    const url = buildWhatsAppOrderUrl(form);
    window.open(url, "_blank", "noopener,noreferrer");
    clearCart();
    setForm({
      fullName: "",
      phone: "",
      address: "",
      city: "",
      pincode: "",
      specialInstructions: "",
    });
    setErrors({});
    setStep("cart");
    setDrawerOpen(false);
    showToast("Order opened in WhatsApp! Your cart has been cleared.");
  };

  const updateField = (field: keyof CheckoutDetails, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed top-0 right-0 z-50 h-dvh w-full max-w-md bg-card border-l border-border shadow-2xl flex flex-col"
            role="dialog"
            aria-label="Order Cart Drawer"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 sm:py-4 border-b border-border bg-[#6D1D26] dark:bg-[#220B0E] text-[#FDF8F0]">
              <div className="flex items-center gap-2.5">
                {step === "checkout" ? (
                  <button
                    type="button"
                    onClick={() => setStep("cart")}
                    aria-label="Back to Order Cart"
                    className="p-1.5 -ml-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-5 h-5 text-amber-300" />
                  </button>
                ) : (
                  <ShoppingBag className="w-5 h-5 text-amber-300" />
                )}
                <div>
                  <h2 className="font-serif text-lg font-bold leading-tight">
                    {step === "checkout" ? "Delivery Details" : "Your Order"}
                  </h2>
                  <p className="text-xs text-amber-200/80">
                    {totalItems} {totalItems === 1 ? "item" : "items"} • Direct
                    Family Kitchen Order
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close order cart"
                className="p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
                  <div className="w-16 h-16 rounded-full bg-amber-500/15 border border-amber-500/30 flex items-center justify-center mb-4">
                    <Sparkles className="w-7 h-7 text-amber-600 dark:text-amber-400" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                    Your order is empty
                  </h3>
                  <p className="text-sm text-muted-foreground mb-6 max-w-xs">
                    Explore our freshly prepared Andhra sweets &amp; crispy
                    snacks and select your items to place an order directly with
                    our family kitchen on WhatsApp.
                  </p>
                  <Link
                    href="/products"
                    onClick={() => setDrawerOpen(false)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#6D1D26] dark:bg-amber-500 text-[#FDF8F0] dark:text-[#1A0B0C] font-semibold text-sm shadow-sm hover:opacity-95 transition"
                  >
                    Browse Sweets &amp; Snacks
                  </Link>
                </div>
              ) : step === "cart" ? (
                /* STEP 1: ORDER CART ITEMS */
                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Selected Delicacies
                    </span>
                    <button
                      type="button"
                      onClick={clearCart}
                      className="text-xs text-muted-foreground hover:text-red-600 underline cursor-pointer"
                    >
                      Clear All
                    </button>
                  </div>

                  {items.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="flex gap-3.5 p-3 rounded-xl border border-border bg-background/70"
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={72}
                        height={72}
                        className="w-18 h-18 rounded-lg object-cover shrink-0 border border-border"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            <h4 className="font-serif font-semibold text-sm text-foreground truncate">
                              {product.name}
                            </h4>
                            <p className="text-xs text-muted-foreground">
                              {product.weight} • {formatPrice(product.price)}
                              {product.unit ? `/${product.unit}` : ""}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(product.id)}
                            aria-label={`Remove ${product.name}`}
                            className="p-1 shrink-0 text-muted-foreground hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-border bg-card">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(product.id, quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="p-1.5 hover:bg-secondary rounded-l-full transition-colors cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 text-xs font-bold tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(product.id, quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="p-1.5 hover:bg-secondary rounded-r-full transition-colors cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="font-semibold text-sm text-[#6D1D26] dark:text-amber-400">
                            {formatPrice(product.price * quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* STEP 2: CHECKOUT FORM */
                <form
                  id="whatsapp-checkout-form"
                  onSubmit={handleCheckoutSubmit}
                  noValidate
                  className="space-y-4"
                >
                  {/* Compact Order Summary Strip */}
                  <div className="p-3.5 rounded-xl bg-secondary/60 border border-amber-500/30 text-xs space-y-1">
                    <div className="flex items-center justify-between font-semibold text-foreground">
                      <span>Order Summary ({totalItems} {totalItems === 1 ? "item" : "items"})</span>
                      <span className="text-[#6D1D26] dark:text-amber-400 font-bold">
                        {formatPrice(subtotal)}
                      </span>
                    </div>
                    <p className="text-muted-foreground line-clamp-2">
                      {items
                        .map((i) => `${i.product.name} × ${i.quantity}`)
                        .join(", ")}
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-fullName"
                      className="block text-xs font-semibold text-foreground mb-1"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="checkout-fullName"
                      type="text"
                      required
                      placeholder="e.g., Ramesh Kumar"
                      value={form.fullName}
                      onChange={(e) => updateField("fullName", e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-xl border bg-background text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-amber-500/50 ${
                        errors.fullName ? "border-red-500" : "border-border"
                      }`}
                    />
                    {errors.fullName && (
                      <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-xs font-semibold text-foreground mb-1"
                    >
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      required
                      placeholder="e.g., +91 98765 43210"
                      value={form.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-xl border bg-background text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-amber-500/50 ${
                        errors.phone ? "border-red-500" : "border-border"
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block text-xs font-semibold text-foreground mb-1"
                    >
                      Delivery Address <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="checkout-address"
                      rows={2}
                      required
                      placeholder="House No., Street, Area & Landmark"
                      value={form.address}
                      onChange={(e) => updateField("address", e.target.value)}
                      className={`w-full px-3.5 py-2.5 text-sm rounded-xl border bg-background text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-amber-500/50 resize-none ${
                        errors.address ? "border-red-500" : "border-border"
                      }`}
                    />
                    {errors.address && (
                      <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                        {errors.address}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="checkout-city"
                        className="block text-xs font-semibold text-foreground mb-1"
                      >
                        City <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="checkout-city"
                        type="text"
                        required
                        placeholder="e.g., Nellore"
                        value={form.city}
                        onChange={(e) => updateField("city", e.target.value)}
                        className={`w-full px-3.5 py-2.5 text-sm rounded-xl border bg-background text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-amber-500/50 ${
                          errors.city ? "border-red-500" : "border-border"
                        }`}
                      />
                      {errors.city && (
                        <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                          {errors.city}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-pincode"
                        className="block text-xs font-semibold text-foreground mb-1"
                      >
                        Pincode{" "}
                        <span className="text-muted-foreground font-normal">
                          (Optional)
                        </span>
                      </label>
                      <input
                        id="checkout-pincode"
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        placeholder="524001"
                        value={form.pincode}
                        onChange={(e) => updateField("pincode", e.target.value)}
                        className={`w-full px-3.5 py-2.5 text-sm rounded-xl border bg-background text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-amber-500/50 ${
                          errors.pincode ? "border-red-500" : "border-border"
                        }`}
                      />
                      {errors.pincode && (
                        <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                          {errors.pincode}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-instructions"
                      className="block text-xs font-semibold text-foreground mb-1"
                    >
                      Special Instructions{" "}
                      <span className="text-muted-foreground font-normal">
                        (Optional)
                      </span>
                    </label>
                    <textarea
                      id="checkout-instructions"
                      rows={2}
                      placeholder="Festival gift packing, mild spice, preferred delivery date..."
                      value={form.specialInstructions}
                      onChange={(e) =>
                        updateField("specialInstructions", e.target.value)
                      }
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-amber-500/50 resize-none"
                    />
                  </div>
                </form>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-4 sm:p-5 border-t border-border bg-background/90 space-y-3">
                <div className="flex items-center justify-between text-base">
                  <span className="font-medium text-muted-foreground">
                    Estimated Total
                  </span>
                  <span className="font-serif text-xl font-bold text-[#6D1D26] dark:text-amber-400">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                {step === "cart" ? (
                  <>
                    <p className="text-[11px] text-muted-foreground">
                      Review your items, then enter delivery details to send
                      your order summary directly to our family kitchen on
                      WhatsApp.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStep("checkout")}
                      className="w-full flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-full bg-[#6D1D26] hover:bg-[#55141C] dark:bg-amber-500 dark:hover:bg-amber-400 text-[#FDF8F0] dark:text-[#1A0B0C] font-semibold text-sm shadow-lg border border-amber-400/40 transition-all cursor-pointer"
                    >
                      <span>Proceed to Order</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <>
                    <p className="text-[11px] text-muted-foreground">
                      No online payment needed. Sends your complete order
                      summary directly to WhatsApp ({DISPLAY_PHONE}).
                    </p>
                    <button
                      type="submit"
                      form="whatsapp-checkout-form"
                      className="w-full flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-full bg-[#128C7E] hover:bg-[#0F766A] text-white font-semibold text-sm shadow-lg border border-emerald-400/30 transition-all cursor-pointer"
                    >
                      <MessageCircle className="w-5 h-5" />
                      Confirm &amp; Send Order on WhatsApp
                    </button>
                  </>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
