import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import CartDrawer from "@/components/cart/CartDrawer";
import { CartProvider } from "@/components/cart/CartContext";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Fancave — Sports Framing & Memorabilia",
    template: "%s | Fancave",
  },
  description:
    "Pre-millennial sports memorabilia, nostalgia and framing. Classic AFL, VFL and cricket collectibles worth remembering. Let's get the ball rolling.",
  keywords: [
    "sports memorabilia Australia",
    "AFL memorabilia",
    "VFL heritage",
    "cricket memorabilia",
    "sports framing",
    "framed jersey",
  ],
};

export const viewport: Viewport = {
  themeColor: "#171412",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-AU">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600;700&family=Kaushan+Script&display=swap"
          rel="stylesheet"
        />
        <link
          rel="icon"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 46 30'%3E%3Cellipse cx='23' cy='15' rx='21' ry='13' fill='%23c95a2e' transform='rotate(-16 23 15)'/%3E%3Cg stroke='%23171412' stroke-width='2.6' stroke-linecap='round'%3E%3Cline x1='18' y1='9' x2='20' y2='15'/%3E%3Cline x1='23' y1='8' x2='25' y2='14'/%3E%3Cline x1='28' y1='7' x2='30' y2='13'/%3E%3C/g%3E%3C/svg%3E"
        />
      </head>
      <body className="bg-offwhite text-charcoal antialiased">
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
