import Link from "next/link";

import Logo from "@/components/Logo";
import {
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
  PinterestIcon,
} from "@/components/Icons";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Fancave", href: "/about" },
  { label: "Shop", href: "/shop" },
  { label: "Custom Framing", href: "/framing" },
  { label: "Contact", href: "/contact" },
];

const SHOP_CATEGORIES = [
  { label: "AFL Memorabilia", href: "/shop?category=afl-memorabilia" },
  { label: "VFL Heritage", href: "/shop?category=vfl-heritage" },
  { label: "Cricket Memorabilia", href: "/shop?category=cricket-memorabilia" },
  { label: "Framed Memorabilia", href: "/shop?category=framed-memorabilia" },
  { label: "Sporting Collectibles", href: "/shop?category=sporting-collectibles" },
  { label: "Other Sporting Memories", href: "/shop?category=other-sporting-memories" },
];

const CUSTOMER_INFO = [
  { label: "Shipping Information", href: "/info/shipping" },
  { label: "Returns Policy", href: "/info/returns" },
  { label: "Privacy Policy", href: "/info/privacy" },
  { label: "Terms & Conditions", href: "/info/terms" },
  { label: "Frequently Asked Questions", href: "/info/faq" },
];

export default function Footer() {
  return (
    <footer className="relative bg-charcoal text-cream">
      <div className="h-1.5 w-full bg-burnt" />
      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
          <div>
            <Logo variant="light" size="lg" />
            <p className="mt-6 font-display text-lg italic text-cream/75">
              Sports Framing &amp; Memorabilia
            </p>
            <p className="mt-4 font-script text-2xl text-oak">Let&apos;s get the ball rolling...</p>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-cream/55">
              Pre-millennial sports memorabilia, classic AFL and VFL heritage, cricket
              collectibles and framing for the memories worth keeping.
            </p>
            <div className="mt-6 flex gap-3">
              {[InstagramIcon, FacebookIcon, PinterestIcon].map((Icon, i) => (
                <span
                  key={i}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-cream/60"
                  title="Social link placeholder"
                >
                  <Icon className="h-4 w-4" />
                </span>
              ))}
            </div>
          </div>

          <nav aria-label="Quick links">
            <h3 className="eyebrow text-oak">Quick Links</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-cream/70 transition hover:text-burnt"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Shop categories">
            <h3 className="eyebrow text-oak">Shop Categories</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {SHOP_CATEGORIES.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-cream/70 transition hover:text-burnt"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Customer information">
            <h3 className="eyebrow text-oak">Customer Information</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {CUSTOMER_INFO.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="text-cream/70 transition hover:text-burnt"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="eyebrow text-oak">Contact Information</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="text-cream/85">James — Fancave</li>
              <li>
                <a
                  href="tel:0437572527"
                  className="flex items-center gap-3 text-cream/70 transition hover:text-burnt"
                >
                  <PhoneIcon className="h-4 w-4 text-burnt" />
                  0437 572 527
                </a>
              </li>
              <li>
                <a
                  href="mailto:Fancave@outlook.com.au"
                  className="flex items-center gap-3 break-all text-cream/70 transition hover:text-burnt"
                >
                  <MailIcon className="h-4 w-4 text-burnt" />
                  Fancave@outlook.com.au
                </a>
              </li>
            </ul>
            <Link href="/framing" className="btn btn-primary mt-7 w-full">
              Enquire about framing
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream/12 pt-7 text-xs text-cream/50 sm:flex-row">
          <p>© 2026 Fancave. All Rights Reserved.</p>
          <p className="uppercase tracking-[0.24em] text-cream/40">
            Memorabilia • Nostalgia • Framing
          </p>
        </div>
      </div>
    </footer>
  );
}
