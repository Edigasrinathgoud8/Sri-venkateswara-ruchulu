"use client";

import React, { useMemo, useState } from "react";
import { Search, SlidersHorizontal, ShoppingBag, Sparkles, X } from "lucide-react";
import { PRODUCTS, ProductCategory } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { TempleDivider } from "@/components/TemplePattern";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";

type FilterOption = "All" | ProductCategory | "Festive Specials";
type SortOption = "featured" | "price-asc" | "price-desc" | "name-asc";

const FILTERS: FilterOption[] = [
  "All",
  "Traditional Sweets",
  "Crispy Snacks",
  "Festive Specials",
];

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const { totalItems, subtotal, setDrawerOpen, isHydrated } = useCart();

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesFilter =
        activeFilter === "All"
          ? true
          : activeFilter === "Festive Specials"
          ? Boolean(product.festiveSpecial)
          : product.category === activeFilter;

      if (!matchesFilter) return false;
      if (!query) return true;

      return (
        product.name.toLowerCase().includes(query) ||
        product.teluguName.includes(query) ||
        product.shortDescription.toLowerCase().includes(query) ||
        product.ingredients.some((ing) => ing.toLowerCase().includes(query))
      );
    });

    const sorted = [...list];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name-asc") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    }
    return sorted;
  }, [searchQuery, activeFilter, sortBy]);

  return (
    <div className="bg-temple-pattern min-h-screen pb-16">
      {/* Header Banner */}
      <section className="bg-[#230B0E] text-[#FDF8F0] py-10 sm:py-16 border-b border-amber-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            Fresh Homemade Catalogue
          </span>
          <h1 className="font-serif text-2xl min-[375px]:text-3xl sm:text-5xl font-bold mt-2">
            Traditional Sweets &amp; Crispy Snacks
          </h1>
          <TempleDivider />
          <p className="text-sm sm:text-base text-[#E5D3B3]/85 max-w-2xl mx-auto">
            Choose quantities across all {PRODUCTS.length} authentic Andhra varieties and place
            your order directly on WhatsApp in one click.
          </p>
        </div>
      </section>

      {/* Search & Filter Toolbar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="rounded-2xl bg-card border border-border p-4 sm:p-5 temple-card-shadow space-y-4">
          <div className="flex flex-col md:flex-row gap-3.5 items-stretch md:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Arisalu, Laddu, Mysore Pak, Chekkalu, jaggery..."
                aria-label="Search products"
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 shrink-0 w-full md:w-auto">
              <SlidersHorizontal className="w-4 h-4 text-muted-foreground shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="w-full md:w-auto px-3.5 py-2.5 rounded-xl border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              >
                <option value="featured">Sort: Heritage Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </div>
          </div>

          {/* Filter Pills + Quick Basket Summary */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Product categories">
              {FILTERS.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-[#6D1D26] dark:bg-amber-500 text-[#FDF8F0] dark:text-[#1A0B0C] shadow-xs"
                        : "bg-secondary hover:bg-secondary/80 text-foreground border border-border"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>

            {isHydrated && totalItems > 0 && (
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 sm:py-1.5 rounded-full bg-[#6D1D26] hover:bg-[#55141C] dark:bg-amber-500 dark:hover:bg-amber-400 text-[#FDF8F0] dark:text-[#1A0B0C] border border-amber-400/50 text-xs sm:text-sm font-semibold shadow-xs transition cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  {totalItems} in Your Order • {formatPrice(subtotal)}
                </span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="flex items-center justify-between mb-6 text-xs sm:text-sm text-muted-foreground">
          <p>
            Showing <strong className="text-foreground">{filteredProducts.length}</strong>{" "}
            {filteredProducts.length === 1 ? "delicacy" : "delicacies"}
          </p>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-12 text-center">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-2">
              No matching sweets or snacks found
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              Try clearing your search or switching back to &ldquo;All&rdquo; varieties.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveFilter("All");
              }}
              className="px-6 py-2.5 rounded-full bg-[#6D1D26] dark:bg-amber-500 text-[#FDF8F0] dark:text-[#1A0B0C] text-sm font-semibold cursor-pointer"
            >
              Show All {PRODUCTS.length} Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
