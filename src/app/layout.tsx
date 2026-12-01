import type { Metadata } from "next";
import {
  Playfair_Display,
  Plus_Jakarta_Sans,
  Noto_Serif_Telugu,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { StickyWhatsApp } from "@/components/StickyWhatsApp";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const teluguSerif = Noto_Serif_Telugu({
  subsets: ["telugu"],
  weight: ["500", "700"],
  variable: "--font-telugu",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://srivenkateswararuchulu.com"),
  title: {
    default:
      "Sri Venkateswara Ruchulu | Traditional Andhra Homemade Sweets & Snacks",
    template: "%s | Sri Venkateswara Ruchulu",
  },
  description:
    "Taste the Tradition, Feel the Blessings. Order authentic Andhra homemade sweets and crispy snacks — Arisalu, Boondi Laddu, Mysore Pak, Bobbatlu, Chekkalu, Mixture & more — directly on WhatsApp.",
  keywords: [
    "Sri Venkateswara Ruchulu",
    "Andhra sweets",
    "traditional Telugu sweets",
    "homemade snacks",
    "Arisalu",
    "Boondi Laddu",
    "Mysore Pak",
    "Bobbatlu",
    "Chekkalu",
    "Tirupati sweets",
  ],
  openGraph: {
    title: "Sri Venkateswara Ruchulu — Traditional Andhra Sweets & Snacks",
    description:
      "Taste the Tradition, Feel the Blessings. Pure cow ghee & organic jaggery Andhra delicacies delivered fresh.",
    type: "website",
    locale: "en_IN",
    images: ["/images/hero-banner.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfair.variable} ${jakarta.variable} ${teluguSerif.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground antialiased selection:bg-amber-500/30">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <CartProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <CartDrawer />
            <StickyWhatsApp />
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
