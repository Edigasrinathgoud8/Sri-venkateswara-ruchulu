import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { BrandCrest, TempleArchBorder } from "@/components/TemplePattern";
import {
  BUSINESS_EMAIL,
  BUSINESS_LOCATION,
  DISPLAY_PHONE,
  WHATSAPP_URL,
} from "@/lib/utils";
import { PRODUCTS } from "@/data/products";

export function Footer() {
  return (
    <footer className="bg-[#230B0E] text-[#F7EFE2] border-t border-amber-500/30 mt-14 sm:mt-20">
      <TempleArchBorder />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <BrandCrest className="w-10 h-10" />
              <div>
                <h3 className="font-serif text-lg font-bold text-amber-200">
                  Sri Venkateswara Ruchulu
                </h3>
                <p className="text-xs text-amber-300/80">
                  Traditional Sweets &amp; Snacks
                </p>
              </div>
            </div>
            <p className="text-sm text-[#E2D4C0]/85 leading-relaxed">
              &ldquo;Taste the Tradition... Feel the Blessings...&rdquo; Pure
              Homemade Delicious... 100% Pure &amp; Fresh, Homemade with Love —
              Traditional Goodness in Every Bite.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-base font-semibold text-amber-300 mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-[#E2D4C0]/85">
              <li>
                <Link href="/" className="hover:text-amber-300 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="hover:text-amber-300 transition-colors"
                >
                  All {PRODUCTS.length} Sweets & Snacks
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-amber-300 transition-colors"
                >
                  Our Family Tradition
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-amber-300 transition-colors"
                >
                  Contact & Bulk Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Delicacies */}
          <div>
            <h4 className="font-serif text-base font-semibold text-amber-300 mb-4">
              Festive Favorites
            </h4>
            <ul className="space-y-2.5 text-sm text-[#E2D4C0]/85">
              <li>Arisalu &amp; Bobbatlu</li>
              <li>Boondi &amp; Dry Fruits Laddu</li>
              <li>Pure Ghee Mysore Pak</li>
              <li>Madatha Kaja &amp; Poornalu</li>
              <li>Chekkalu, Murukulu &amp; Mixture</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h4 className="font-serif text-base font-semibold text-amber-300 mb-4">
              Order &amp; Support
            </h4>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-sm text-emerald-300 hover:text-emerald-200 font-medium"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>WhatsApp Orders: {DISPLAY_PHONE}</span>
            </a>
            <a
              href={`tel:${DISPLAY_PHONE.replace(/\s+/g, "")}`}
              className="flex items-center gap-2.5 text-sm text-[#E2D4C0]/90 hover:text-amber-300"
            >
              <Phone className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Phone: {DISPLAY_PHONE}</span>
            </a>
            <a
              href={`mailto:${BUSINESS_EMAIL}`}
              className="flex items-center gap-2.5 text-sm text-[#E2D4C0]/90 hover:text-amber-300 break-all"
            >
              <Mail className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{BUSINESS_EMAIL}</span>
            </a>
            <div className="flex items-start gap-2.5 text-sm text-[#E2D4C0]/90">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Family Kitchen, {BUSINESS_LOCATION}</span>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-2 px-4 py-2 rounded-full bg-[#128C7E] hover:bg-[#0F766A] text-white text-xs font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Order on WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-amber-500/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E2D4C0]/65">
          <p>
            © {new Date().getFullYear()} Sri Venkateswara Ruchulu. All rights
            reserved.
          </p>
          <p>100% Pure &amp; Fresh • Traditional Goodness in Every Bite</p>
        </div>
      </div>
    </footer>
  );
}
