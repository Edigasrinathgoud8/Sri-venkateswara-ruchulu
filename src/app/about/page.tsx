import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Flame,
  Sprout,
  Heart,
  ShieldCheck,
  ArrowRight,
  UtensilsCrossed,
} from "lucide-react";
import { TempleDivider } from "@/components/TemplePattern";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the family tradition, homemade preparation, farm-fresh ingredients, and authentic Andhra recipes behind Sri Venkateswara Ruchulu.",
};

const CRAFT_PILLARS = [
  {
    icon: Heart,
    title: "Family Tradition",
    description:
      "Rooted in devout Telugu hospitality, our recipes have been lovingly preserved across three generations — prepared with the same care we offer during family festivals and temple naivedyam.",
  },
  {
    icon: UtensilsCrossed,
    title: "Homemade Preparation",
    description:
      "Every batch is cooked in small, spotless home-kitchen brass and heavy iron vessels. We soak raw rice overnight for Arisalu, hand-roll Gavvalu on wooden boards, and shape every Laddu by hand.",
  },
  {
    icon: Sprout,
    title: "Fresh, Honest Ingredients",
    description:
      "We source unrefined Godavari palm & cane jaggery, aromatic A2 cow ghee, freshly milled chana dal & rice flour, crisp Guntur chillies, and handpicked Nuzvid cashews.",
  },
  {
    icon: ShieldCheck,
    title: "Authentic Andhra Recipes",
    description:
      "Zero artificial essences, zero liquid glucose, and zero chemical preservatives. Only genuine cardamom, saffron, roasted sesame, curry leaves, and pure ghee.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-temple-pattern pb-16">
      {/* Banner */}
      <section className="bg-[#230B0E] text-[#FDF8F0] py-10 sm:py-20 border-b border-amber-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
            Our Heritage &amp; Kitchen
          </span>
          <h1 className="font-serif text-2xl min-[375px]:text-3xl sm:text-5xl font-bold mt-2">
            Crafted with Devotion, Served with Blessings
          </h1>
          <TempleDivider />
          <p className="text-sm sm:text-base text-[#E5D3B3]/85 max-w-2xl mx-auto leading-relaxed">
            At Sri Venkateswara Ruchulu, sweets are never factory-made — they are
            sacred memories of home, festivals, and shared joy.
          </p>
        </div>
      </section>

      {/* Story Split Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-14 items-center">
          <div className="relative h-64 sm:h-[420px] rounded-3xl overflow-hidden border border-amber-500/35 temple-card-shadow">
            <Image
              src="/images/hero-banner.jpg"
              alt="Traditional Andhra sweets prepared in pure ghee on brass platters"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#1D090C]/90 backdrop-blur-xs p-4 border border-amber-400/30 text-[#FDF8F0]">
              <p className="font-serif italic text-base sm:text-lg text-amber-300">
                &ldquo;Taste the Tradition... Feel the Blessings...&rdquo;
              </p>
              <p className="text-xs text-[#E5D3B3]/85 mt-1">
                Pure Homemade Delicious • Traditional Goodness in Every Bite...
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#6D1D26] dark:text-amber-400">
              <Flame className="w-4 h-4" />
              From Our Family Kitchen to Yours
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-foreground leading-snug">
              Preserving Authentic Telugu Flavors Without Shortcuts
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              In traditional Andhra households, festival mornings begin with the
              soothing aroma of warm jaggery syrup, freshly pounded cardamom,
              and bubbling cow ghee. Over the years, busy schedules made
              authentic homemade delicacies harder to find without commercial
              preservatives.
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              <strong>Sri Venkateswara Ruchulu</strong> was born to bring that
              unmistakable home-kitchen warmth back to your dining table. Whether
              it is soft, ghee-drenched <em>Bobbatlu</em>, crispy{" "}
              <em>Pappu Chekkalu</em>, or golden <em>Boondi Laddu</em>, every
              order is freshly prepared in small batches using time-honored
              Andhra methods.
            </p>
            <div className="pt-2">
              <Link
                href="/products"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#6D1D26] hover:bg-[#54131A] dark:bg-amber-500 dark:hover:bg-amber-400 text-[#FDF8F0] dark:text-[#1A0B0C] font-semibold text-sm shadow-md transition"
              >
                Explore Our Kitchen Menu
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {CRAFT_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="p-5 sm:p-7 rounded-2xl bg-card border border-border temple-card-shadow flex flex-col min-[380px]:flex-row gap-4 sm:gap-5"
              >
                <div className="w-12 h-12 rounded-xl bg-[#6D1D26]/10 dark:bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 text-[#6D1D26] dark:text-amber-400" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
