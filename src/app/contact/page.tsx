"use client";

import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  Send,
} from "lucide-react";
import { TempleDivider } from "@/components/TemplePattern";
import {
  BUSINESS_EMAIL,
  BUSINESS_LOCATION,
  DISPLAY_PHONE,
  WHATSAPP_URL,
} from "@/lib/utils";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [inquiry, setInquiry] = useState("");

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      "Hello Sri Venkateswara Ruchulu,",
      "",
      "I have an inquiry:",
      inquiry.trim() || "I would like to know more about your fresh sweets & snacks.",
      "",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
    ].join("\n");

    window.open(
      `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="bg-temple-pattern pb-16">
      {/* Header */}
      <section className="bg-[#230B0E] text-[#FDF8F0] py-10 sm:py-18 border-b border-amber-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
            Reach Our Kitchen
          </span>
          <h1 className="font-serif text-2xl min-[375px]:text-3xl sm:text-5xl font-bold mt-2">
            Contact Us &amp; Festive Bulk Orders
          </h1>
          <TempleDivider />
          <p className="text-sm sm:text-base text-[#E5D3B3]/85 max-w-2xl mx-auto">
            Have a question about ingredients, wedding return-gift hampers, or
            delivery timelines? Reach us directly on WhatsApp, phone, or email.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-12 space-y-8 sm:space-y-12">
        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 rounded-2xl bg-card border border-border hover:border-emerald-500/60 temple-card-shadow transition-all group"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-600/15 border border-emerald-500/30 flex items-center justify-center mb-4">
              <MessageCircle className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h2 className="font-serif text-lg font-bold text-foreground mb-1">
              WhatsApp Orders
            </h2>
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              {DISPLAY_PHONE}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Instant order confirmation &amp; gift box quotes
            </p>
          </a>

          <a
            href={`tel:${DISPLAY_PHONE.replace(/\s+/g, "")}`}
            className="p-6 rounded-2xl bg-card border border-border hover:border-amber-500/60 temple-card-shadow transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-[#6D1D26]/10 dark:bg-amber-500/15 border border-amber-500/30 flex items-center justify-center mb-4">
              <Phone className="w-6 h-6 text-[#6D1D26] dark:text-amber-400" />
            </div>
            <h2 className="font-serif text-lg font-bold text-foreground mb-1">
              Phone Number
            </h2>
            <p className="text-sm font-semibold text-foreground">
              {DISPLAY_PHONE}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Call us directly for urgent festive bookings
            </p>
          </a>

          <a
            href={`mailto:${BUSINESS_EMAIL}`}
            className="p-6 rounded-2xl bg-card border border-border hover:border-amber-500/60 temple-card-shadow transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-[#6D1D26]/10 dark:bg-amber-500/15 border border-amber-500/30 flex items-center justify-center mb-4">
              <Mail className="w-6 h-6 text-[#6D1D26] dark:text-amber-400" />
            </div>
            <h2 className="font-serif text-lg font-bold text-foreground mb-1">
              Email
            </h2>
            <p className="text-sm font-semibold text-foreground break-all">
              {BUSINESS_EMAIL}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              For corporate &amp; wedding inquiries
            </p>
          </a>

          <div className="p-6 rounded-2xl bg-card border border-border temple-card-shadow">
            <div className="w-12 h-12 rounded-xl bg-[#6D1D26]/10 dark:bg-amber-500/15 border border-amber-500/30 flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-[#6D1D26] dark:text-amber-400" />
            </div>
            <h2 className="font-serif text-lg font-bold text-foreground mb-1">
              Kitchen Hours
            </h2>
            <p className="text-sm font-semibold text-foreground">
              Daily: 8:00 AM – 9:00 PM
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {BUSINESS_LOCATION} • Pan-India Shipping
            </p>
          </div>
        </div>

        {/* Form + Google Maps Embed */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Quick WhatsApp Inquiry Form */}
          <form
            onSubmit={handleSendWhatsApp}
            className="p-5 sm:p-8 rounded-3xl bg-card border border-border temple-card-shadow flex flex-col justify-between space-y-5"
          >
            <div>
              <h2 className="font-serif text-2xl font-bold text-foreground mb-2">
                Send a Quick WhatsApp Message
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                Looking for custom sweet boxes, corporate hampers, or specific
                festival trays? Send us your note directly on WhatsApp.
              </p>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5"
                  >
                    Order Inquiry / Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={inquiry}
                    onChange={(e) => setInquiry(e.target.value)}
                    placeholder="E.g. Looking for 20 assorted Diwali gift boxes with Arisalu, Boondi Laddu, and Chekkalu..."
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500/50 resize-none"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-full bg-[#128C7E] hover:bg-[#0F766A] text-white font-semibold text-sm shadow-md transition cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Send Inquiry via WhatsApp
            </button>
          </form>

          {/* Google Maps Embed */}
          <div className="rounded-3xl overflow-hidden border border-border bg-card temple-card-shadow flex flex-col">
            <div className="px-6 py-4 border-b border-border flex items-center gap-2.5">
              <MapPin className="w-5 h-5 text-[#6D1D26] dark:text-amber-400" />
              <div>
                <h2 className="font-serif text-lg font-bold text-foreground">
                  Sri Venkateswara Ruchulu Kitchen
                </h2>
                <p className="text-xs text-muted-foreground">
                  {BUSINESS_LOCATION}
                </p>
              </div>
            </div>
            <div className="flex-1 min-h-[260px] sm:min-h-[340px]">
              <iframe
                title={`Sri Venkateswara Ruchulu Location - ${BUSINESS_LOCATION}`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  BUSINESS_LOCATION
                )}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                className="w-full h-full min-h-[260px] sm:min-h-[340px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
