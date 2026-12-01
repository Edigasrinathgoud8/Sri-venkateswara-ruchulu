"use client";

import React from "react";
import { MessageCircle, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { DISPLAY_PHONE, WHATSAPP_URL } from "@/lib/utils";

export function StickyWhatsApp() {
  const { toastMessage, setDrawerOpen, totalItems } = useCart();

  return (
    <>
      {/* Added to Cart Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-20 sm:bottom-24 left-4 right-4 sm:left-auto sm:right-5 z-40 sm:max-w-sm bg-[#261310] dark:bg-amber-400 text-[#FDF8F0] dark:text-[#1A0B0C] px-3.5 sm:px-4 py-3 rounded-2xl shadow-xl border border-amber-500/40 flex items-center gap-2.5 sm:gap-3"
          >
            <CheckCircle2 className="w-5 h-5 text-amber-400 dark:text-[#6D1D26] shrink-0" />
            <p className="text-xs sm:text-sm font-medium flex-1 min-w-0">{toastMessage}</p>
            {totalItems > 0 && (
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="text-xs font-bold underline underline-offset-2 shrink-0 cursor-pointer"
              >
                Your Order
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Sticky WhatsApp Button */}
      <a
        href={`${WHATSAPP_URL}?text=${encodeURIComponent(
          "Hello Sri Venkateswara Ruchulu, I would like to inquire about your fresh sweets and snacks."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with Sri Venkateswara Ruchulu on WhatsApp (${DISPLAY_PHONE})`}
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 group flex items-center gap-2 sm:gap-2.5 bg-[#128C7E] hover:bg-[#0F766A] text-white px-3.5 py-3 sm:px-4 sm:py-3.5 rounded-full shadow-xl shadow-black/25 border border-amber-300/35 transition-all hover:scale-105"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
        </span>
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline text-sm font-semibold pr-1">
          WhatsApp: {DISPLAY_PHONE}
        </span>
      </a>
    </>
  );
}
