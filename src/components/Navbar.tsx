"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { ShoppingBag, Sun, Moon, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { BrandCrest } from "@/components/TemplePattern";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { totalItems, setDrawerOpen, isHydrated } = useCart();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300 border-b",
        scrolled
          ? "bg-background/95 backdrop-blur-md border-border shadow-md"
          : "bg-background/90 backdrop-blur-sm border-border/60"
      )}
    >
      {/* Top Heritage Brand Strip */}
      <div className="bg-[#6D1D26] dark:bg-[#230B0E] text-[#FDF8F0] text-[10px] sm:text-xs py-1 sm:py-1.5 px-2.5 sm:px-4 text-center border-b border-amber-500/30">
        <p className="max-w-7xl mx-auto inline-flex items-center justify-center gap-1.5 sm:gap-2 tracking-normal sm:tracking-wider text-amber-200 font-medium leading-snug">
          <span className="text-amber-300 shrink-0" aria-hidden="true">✦</span>
          <span>100% Pure &amp; Fresh • Homemade with Love • Traditional Taste</span>
          <span className="text-amber-300 hidden sm:inline shrink-0" aria-hidden="true">✦</span>
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8">
        <div className="flex min-h-15 sm:h-20 py-1.5 sm:py-0 items-center justify-between gap-1.5 sm:gap-4">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-1.5 sm:gap-3 group min-w-0 flex-1 lg:flex-initial">
            <BrandCrest className="w-8 h-8 sm:w-11 sm:h-11 shrink-0 transition-transform duration-300 group-hover:scale-105" />
            <div className="flex flex-col min-w-0">
              <span className="font-serif text-[13px] min-[375px]:text-sm sm:text-xl font-bold tracking-tight text-foreground leading-[1.15]">
                Sri Venkateswara{" "}
                <span className="text-[#6D1D26] dark:text-amber-400 whitespace-nowrap">Ruchulu</span>
              </span>
              <span className="text-[9px] min-[375px]:text-[10px] sm:text-xs tracking-[0.03em] sm:tracking-[0.1em] uppercase text-muted-foreground font-medium leading-tight">
                Traditional Sweets &amp; Snacks
                <span className="hidden xl:inline"> • Pure Homemade Delicious</span>
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 shrink-0" aria-label="Main Navigation">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-4 py-2 text-sm font-medium rounded-full transition-colors",
                    active
                      ? "text-[#6D1D26] dark:text-amber-300 font-semibold"
                      : "text-foreground/80 hover:text-[#6D1D26] dark:hover:text-amber-300"
                  )}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-amber-500/15 border border-amber-500/35 -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Dark Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-border bg-card hover:bg-secondary text-foreground transition-colors cursor-pointer shrink-0"
            >
              {mounted && resolvedTheme === "dark" ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-[#6D1D26]" />
              )}
            </button>

            {/* Order Cart Button */}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={`Open order cart (${isHydrated ? totalItems : 0} items)`}
              className="relative inline-flex items-center justify-center gap-1 sm:gap-2 h-8 sm:h-10 px-2 sm:px-4 rounded-full bg-[#6D1D26] hover:bg-[#55141C] dark:bg-amber-500 dark:hover:bg-amber-400 text-[#FDF8F0] dark:text-[#1A0B0C] font-semibold text-xs sm:text-sm shadow-sm border border-amber-400/35 transition-all cursor-pointer shrink-0"
            >
              <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="hidden sm:inline whitespace-nowrap">Order Cart</span>
              <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] sm:min-w-5 sm:h-5 px-1 sm:px-1.5 text-[11px] sm:text-xs font-bold tabular-nums rounded-full bg-amber-400 text-[#261310] dark:bg-[#261310] dark:text-amber-300">
                {isHydrated ? totalItems : 0}
              </span>
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-border bg-card text-foreground cursor-pointer shrink-0"
            >
              {mobileOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden border-t border-border bg-card"
          >
              <div className="px-4 py-4 space-y-1.5">
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "block px-4 py-3 rounded-xl text-base font-medium transition-colors",
                      active
                        ? "bg-[#6D1D26] text-[#FDF8F0] dark:bg-amber-500/20 dark:text-amber-300 dark:border dark:border-amber-500/40"
                        : "text-foreground hover:bg-secondary"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
