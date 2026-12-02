"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Plus, Minus, ShoppingBag, Check } from "lucide-react";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";

export function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (!validationError) return;
    const timer = setTimeout(() => setValidationError(null), 3000);
    return () => clearTimeout(timer);
  }, [validationError]);

  const handleAdd = () => {
    if (qty <= 0) {
      setValidationError("Please increase quantity to at least 1 before adding to cart.");
      return;
    }
    setValidationError(null);
    addItem(product, qty);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
    setQty(0);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.25) }}
      className="group flex flex-col rounded-2xl border border-border bg-card overflow-hidden temple-card-shadow hover:border-amber-500/60 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative aspect-square w-full overflow-hidden bg-muted">
        <Image
          src={product.image}
          alt={`${product.name} - Traditional Andhra ${product.category}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          loading="lazy"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-70" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#261310]/85 text-amber-200 backdrop-blur-xs border border-amber-400/30">
            {product.category === "Traditional Sweets" ? "Sweet" : "Crispy Snack"}
          </span>
          {product.badge && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-500 text-[#1E0D0A] shadow-xs">
              {product.badge}
            </span>
          )}
        </div>

        {/* Telugu Name Overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
          <span className="text-xs font-medium text-amber-200 tracking-wide">
            {product.teluguName}
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-black/50 backdrop-blur-xs border border-white/15">
            {product.weight}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="font-serif text-lg sm:text-xl font-bold text-foreground group-hover:text-[#6D1D26] dark:group-hover:text-amber-300 transition-colors min-w-0">
            {product.name}
          </h3>
          <span className="font-serif text-lg font-bold text-[#6D1D26] dark:text-amber-400 shrink-0">
            {formatPrice(product.price)}
            {product.unit && (
              <span className="text-xs font-sans font-medium text-muted-foreground">
                /{product.unit}
              </span>
            )}
          </span>
        </div>

        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-4 flex-1">
          {product.shortDescription}
        </p>

        {/* Quantity Selector + Add to Cart */}
        <div className="pt-3 border-t border-border/70">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <div
              className="inline-flex items-center rounded-full border border-border bg-background shrink-0"
              aria-label={`Quantity for ${product.name}`}
            >
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(0, q - 1))}
                disabled={qty === 0}
                aria-label="Decrease quantity"
                className="p-1.5 sm:p-2 hover:bg-secondary disabled:opacity-40 disabled:hover:bg-transparent disabled:cursor-not-allowed rounded-l-full transition-colors cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-7 sm:w-8 text-center text-xs sm:text-sm font-bold tabular-nums">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => {
                  setQty((q) => q + 1);
                  if (validationError) setValidationError(null);
                }}
                aria-label="Increase quantity"
                className="p-1.5 sm:p-2 hover:bg-secondary rounded-r-full transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              aria-disabled={qty === 0}
              className={`flex-1 min-w-0 inline-flex items-center justify-center gap-1.5 sm:gap-2 py-2 sm:py-2.5 px-3 sm:px-4 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                justAdded
                  ? "bg-amber-500 text-[#1E0D0A] border border-amber-300 shadow-sm"
                  : "bg-[#6D1D26] hover:bg-[#55141C] dark:bg-amber-500 dark:hover:bg-amber-400 text-[#FDF8F0] dark:text-[#1A0B0C] shadow-xs"
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  Added
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  Add to Cart
                </>
              )}
            </button>
          </div>
          {validationError && (
            <p
              role="alert"
              className="mt-2 text-xs font-medium text-red-600 dark:text-red-400"
            >
              {validationError}
            </p>
          )}
        </div>
      </div>
    </motion.article>
  );
}
