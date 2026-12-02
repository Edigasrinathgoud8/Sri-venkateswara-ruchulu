"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  MessageCircle,
  Sparkles,
  Award,
  HeartHandshake,
  Leaf,
  Flame,
  Star,
  Quote,
  Phone,
  Mail,
  CheckCircle2,
  CalendarHeart,
  Crown,
  Home,
  Landmark,
  Gift,
  PackageCheck,
} from "lucide-react";
import { PRODUCTS, TESTIMONIALS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import {
  HeritageCornerMotif,
  TempleArchBorder,
  TempleDivider,
} from "@/components/TemplePattern";
import { BUSINESS_EMAIL, DISPLAY_PHONE, WHATSAPP_URL } from "@/lib/utils";

const PURITY_BADGES = [
  "100% Pure & Fresh",
  "Homemade with Love",
  "Traditional Taste",
  "Authentic Andhra Recipes",
];

const WHY_CHOOSE_US = [
  {
    icon: Flame,
    title: "Pure Cow Ghee & Organic Jaggery",
    description:
      "Every Arisalu, Mysore Pak, and Laddu is crafted with farm-fresh cow ghee and unrefined Godavari jaggery — Pure Homemade Delicious without shortcuts.",
  },
  {
    icon: HeartHandshake,
    title: "Three Generations of Heritage",
    description:
      "Traditional temple-town family recipes passed down with devotion, preserving the authentic slow-roasted aroma of classic Telugu kitchens.",
  },
  {
    icon: Leaf,
    title: "100% Pure & Fresh Batches",
    description:
      "Zero preservatives, zero artificial colors. Handcrafted daily in small batches so every bite delivers Traditional Goodness in Every Bite.",
  },
  {
    icon: Award,
    title: "Personal Family WhatsApp Care",
    description:
      "Order just like messaging a trusted family kitchen — confirm batch freshness, festival assortments, and delivery directly on WhatsApp.",
  },
];

const OCCASIONS = [
  {
    icon: CalendarHeart,
    title: "Family Functions",
    description:
      "Warm homemade sweets & crunchy savouries tailored for naming ceremonies, birthdays, and family get-togethers.",
  },
  {
    icon: Crown,
    title: "Weddings",
    description:
      "Auspicious Kaja, Boondi Laddu, Arisalu, and custom return-gift hampers packed with traditional elegance.",
  },
  {
    icon: Home,
    title: "Housewarming Ceremonies",
    description:
      "Sacred Gruhapravesham sweet trays and pooja prasadams prepared fresh with pure cow ghee and devotion.",
  },
  {
    icon: Landmark,
    title: "Temple Events",
    description:
      "Authentic naivedyam-grade Laddus, Poornalu, and Bobbatlu prepared under strict kitchen purity standards.",
  },
  {
    icon: Gift,
    title: "Festival Orders",
    description:
      "Sankranti, Ugadi, Vinayaka Chavithi, Dasara, and Diwali special boxes filled with timeless Andhra classics.",
  },
  {
    icon: PackageCheck,
    title: "Bulk Orders",
    description:
      "Reliable, freshly made bulk quantities for corporate gifting, community feasts, and family celebrations.",
  },
];

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.featured);

  return (
    <div className="bg-temple-pattern">
      {/* 1. LUXURY HERO BANNER */}
      <section className="relative overflow-hidden bg-[#1D090C] text-[#FDF8F0]">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-banner.jpg"
            alt="Sri Venkateswara Ruchulu traditional Andhra sweets and snacks spread on brass platters"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#190609]/95 via-[#2C0B10]/85 to-[#190609]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#190609] via-transparent to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-24 lg:py-28">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-200 text-[11px] sm:text-sm font-medium mb-5 sm:mb-6 backdrop-blur-xs max-w-full"
            >
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 shrink-0" />
              <span className="leading-snug">Traditional Sweets &amp; Snacks • Pure Homemade Delicious</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-serif text-3xl min-[375px]:text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.12] mb-4"
            >
              Sri Venkateswara{" "}
              <span className="text-amber-300">Ruchulu</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="font-serif italic text-lg sm:text-2xl text-amber-200/95 mb-2"
            >
              &ldquo;Taste the Tradition... Feel the Blessings...&rdquo;
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.17 }}
              className="text-xs sm:text-base font-semibold tracking-wide text-amber-300/95 mb-4 sm:mb-5"
            >
              Traditional Goodness in Every Bite... • 100% Pure &amp; Fresh
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="text-sm sm:text-base text-[#F2E5D0]/85 leading-relaxed mb-7 sm:mb-8 max-w-xl"
            >
              Homemade with Love for authentic Traditional Taste — from sacred
              temple-style Boondi Laddus and sesame-crusted Arisalu to golden
              crispy Chekkalu and spicy Andhra Mixture, handcrafted in our
              family kitchen with pure cow ghee.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.26 }}
              className="flex flex-col min-[420px]:flex-row flex-wrap items-stretch min-[420px]:items-center gap-3 sm:gap-3.5"
            >
              <Link
                href="/products"
                className="w-full min-[420px]:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-amber-400 hover:bg-amber-300 text-[#1E0B0D] font-bold text-sm sm:text-base shadow-lg shadow-amber-950/40 transition-all hover:scale-[1.02]"
              >
                Explore All {PRODUCTS.length} Delicacies
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
              <a
                href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                  "Hello Sri Venkateswara Ruchulu, I would like to place an order."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-[420px]:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 sm:py-3.5 rounded-full bg-[#128C7E] hover:bg-[#0F766A] text-white font-semibold text-sm sm:text-base border border-emerald-300/30 shadow-lg transition-all"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                Order via WhatsApp
              </a>
            </motion.div>

            {/* Trust Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-amber-400/20 grid grid-cols-3 gap-2 sm:gap-4 max-w-lg"
            >
              <div>
                <p className="font-serif text-sm min-[375px]:text-base sm:text-2xl font-bold text-amber-300">
                  100% Pure
                </p>
                <p className="text-[11px] sm:text-xs text-[#E5D3B3]/80">&amp; Fresh Daily</p>
              </div>
              <div>
                <p className="font-serif text-sm min-[375px]:text-base sm:text-2xl font-bold text-amber-300">
                  Homemade
                </p>
                <p className="text-[11px] sm:text-xs text-[#E5D3B3]/80">with Love</p>
              </div>
              <div>
                <p className="font-serif text-sm min-[375px]:text-base sm:text-2xl font-bold text-amber-300">
                  Traditional
                </p>
                <p className="text-[11px] sm:text-xs text-[#E5D3B3]/80">Andhra Taste</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PURITY & HERITAGE HIGHLIGHTS STRIP */}
      <section className="bg-[#6D1D26] dark:bg-[#230B0E] text-[#FDF8F0] border-y border-amber-500/40">
        <TempleArchBorder />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4">
          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-6">
            {PURITY_BADGES.map((badge) => (
              <div
                key={badge}
                className="flex items-center justify-start min-[360px]:justify-center gap-2 py-1 text-[11px] sm:text-sm font-semibold tracking-wide text-amber-100"
              >
                <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                <span>{badge}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. FEATURED PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-9 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#6D1D26] dark:text-amber-400">
            Pure Homemade Delicious
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-foreground mt-2">
            Signature Andhra Delicacies
          </h2>
          <TempleDivider />
          <p className="text-sm sm:text-base text-muted-foreground">
            Traditional Goodness in Every Bite — handpicked bestsellers prepared
            fresh in our family kitchen for festivals, poojas, and daily joy.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
          {featuredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <div className="mt-10 sm:mt-12 text-center">
          <Link
            href="/products"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full border-2 border-[#6D1D26] dark:border-amber-400 text-[#6D1D26] dark:text-amber-300 hover:bg-[#6D1D26] hover:text-[#FDF8F0] dark:hover:bg-amber-400 dark:hover:text-[#1A0B0C] font-semibold text-sm transition-all"
          >
            View Complete Menu (All {PRODUCTS.length} Items)
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
        </div>
      </section>

      {/* 3. FAMILY-BUSINESS STORYTELLING SECTION */}
      <section className="py-12 sm:py-20 bg-secondary/55 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-card border border-amber-500/35 p-5 sm:p-10 lg:p-12 temple-card-shadow overflow-hidden">
            <HeritageCornerMotif position="top-left" />
            <HeritageCornerMotif position="top-right" />
            <HeritageCornerMotif position="bottom-left" />
            <HeritageCornerMotif position="bottom-right" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 relative h-60 sm:h-88 rounded-2xl overflow-hidden border border-amber-500/35">
                <Image
                  src="/images/products/arisalu.jpg"
                  alt="Homemade Andhra Arisalu and Boondi Laddu prepared with traditional recipes"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1D090C]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-[#FDF8F0]">
                  <p className="font-serif italic text-base text-amber-300">
                    &ldquo;Homemade with Love&rdquo;
                  </p>
                  <p className="text-xs text-[#E5D3B3]/90">
                    Small-batch Telugu craftsmanship in every pack
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#6D1D26] dark:text-amber-400">
                  Our Family Tradition
                </span>
                <h2 className="font-serif text-2xl sm:text-4xl font-bold text-foreground leading-snug">
                  A Family Kitchen Rooted in Sacred Andhra Hospitality
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  <strong>Sri Venkateswara Ruchulu</strong> began with a simple
                  family conviction: authentic Andhra sweets and snacks belong
                  in a home kitchen, never on a factory conveyor belt. Inspired
                  by generations of Telugu grandmothers who prepared Sankranti{" "}
                  <em>Arisalu</em>, wedding <em>Kaja</em>, and temple{" "}
                  <em>Boondi Laddu</em> with patience and prayer, we craft every
                  order by hand.
                </p>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  From sun-dried rice flour and unrefined Godavari jaggery to
                  fragrant pure cow ghee and fresh curry leaves, every
                  ingredient is chosen for <strong>Traditional Taste</strong>{" "}
                  and <strong>Traditional Goodness in Every Bite...</strong>
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
                  <Link
                    href="/about"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#6D1D26] hover:bg-[#55141C] dark:bg-amber-500 dark:hover:bg-amber-400 text-[#FDF8F0] dark:text-[#1A0B0C] font-semibold text-sm transition"
                  >
                    Read Our Family Story
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </Link>
                  <span className="font-serif italic text-sm text-[#6D1D26] dark:text-amber-300">
                    &ldquo;Taste the Tradition... Feel the Blessings...&rdquo;
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-9 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#6D1D26] dark:text-amber-400">
            Our Sacred Promise
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-foreground mt-2">
            Why Families Trust Sri Venkateswara Ruchulu
          </h2>
          <TempleDivider />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="relative p-5 sm:p-6 rounded-2xl bg-card border border-border temple-card-shadow flex flex-col"
              >
                <HeritageCornerMotif position="top-right" />
                <div className="w-12 h-12 rounded-xl bg-[#6D1D26]/10 dark:bg-amber-500/15 border border-amber-500/35 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-[#6D1D26] dark:text-amber-400" />
                </div>
                <h3 className="font-serif text-lg font-bold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 5. OCCASIONS & BULK CELEBRATIONS TRUST BUILDER */}
      <section className="py-12 sm:py-20 bg-secondary/55 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-9 sm:mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#6D1D26] dark:text-amber-400">
              Celebrations &amp; Custom Trays
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-foreground mt-2">
              Crafted for Every Auspicious Occasion
            </h2>
            <TempleDivider />
            <p className="text-sm sm:text-base text-muted-foreground">
              From intimate home poojas to grand wedding return-gift hampers, we
              prepare fresh custom orders with traditional care.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {OCCASIONS.map((occ, idx) => {
              const Icon = occ.icon;
              return (
                <motion.div
                  key={occ.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="p-5 sm:p-6 rounded-2xl bg-card border border-border hover:border-amber-500/60 temple-card-shadow transition-all flex gap-3.5 sm:gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#6D1D26] dark:bg-amber-500/20 text-amber-300 dark:text-amber-400 border border-amber-500/40 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-foreground mb-1">
                      {occ.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {occ.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-9 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#6D1D26] dark:text-amber-400">
            Loved Across Homes
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-foreground mt-2">
            Words of Blessing &amp; Delight
          </h2>
          <TempleDivider />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative p-5 sm:p-7 rounded-2xl bg-card border border-border temple-card-shadow flex flex-col justify-between"
            >
              <HeritageCornerMotif position="bottom-right" />
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-1 text-amber-500">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-amber-500/40" />
                </div>
                <p className="text-sm sm:text-base text-foreground/90 leading-relaxed italic mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="pt-4 border-t border-border/70">
                <p className="font-serif font-bold text-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground">
                  {t.location} • {t.occasion}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 7. WHATSAPP ORDER & CONTACT CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#6D1D26] via-[#53121A] to-[#2C080D] text-[#FDF8F0] p-5 sm:p-12 lg:p-16 border border-amber-400/45 shadow-2xl">
          <HeritageCornerMotif position="top-left" />
          <HeritageCornerMotif position="top-right" />
          <HeritageCornerMotif position="bottom-left" />
          <HeritageCornerMotif position="bottom-right" />

          <div className="relative z-10 max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-[11px] sm:text-xs font-semibold uppercase tracking-wider sm:tracking-widest mb-4">
              Festivals • Weddings • Temple &amp; Family Events
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold leading-tight mb-4">
              Order Directly From Our Family Kitchen
            </h2>
            <p className="text-sm sm:text-base text-[#F2E5D0]/85 leading-relaxed mb-7 sm:mb-8">
              Select your favorite sweets &amp; snacks in Your Order Cart or
              message us on WhatsApp for custom assorted gift boxes, fresh batch
              scheduling, and doorstep delivery.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-3.5 mb-7 sm:mb-8">
              <a
                href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                  "Hello Sri Venkateswara Ruchulu, I would like to inquire about a festive/bulk sweet order."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-2.5 px-5 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#128C7E] hover:bg-[#0F766A] text-white font-bold text-xs min-[375px]:text-sm sm:text-base shadow-lg border border-emerald-300/30 transition-all"
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                <span>WhatsApp Orders: {DISPLAY_PHONE}</span>
              </a>
              <Link
                href="/products"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full border border-amber-300/60 text-amber-100 hover:bg-amber-400/15 font-semibold text-sm sm:text-base transition-all"
              >
                Build Your Order
              </Link>
            </div>

            <div className="pt-6 border-t border-amber-400/25 flex flex-wrap gap-x-6 gap-y-2.5 text-xs sm:text-sm text-amber-100/90">
              <a
                href={`tel:${DISPLAY_PHONE.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 hover:text-amber-300 transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-300" />
                <span>Phone: {DISPLAY_PHONE}</span>
              </a>
              <a
                href={`mailto:${BUSINESS_EMAIL}`}
                className="inline-flex items-center gap-2 hover:text-amber-300 transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-amber-300" />
                <span>Email: {BUSINESS_EMAIL}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
