"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { useCart } from "@/components/cart/CartContext";
import Logo from "@/components/Logo";
import {
  ArrowIcon,
  CartIcon,
  CloseIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
} from "@/components/Icons";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Shop Memorabilia", href: "/shop" },
  { label: "AFL / VFL", href: "/shop?category=afl-memorabilia" },
  { label: "Cricket", href: "/shop?category=cricket-memorabilia" },
  { label: "Other Sporting Memories", href: "/shop?category=other-sporting-memories" },
  { label: "Custom Framing", href: "/framing" },
  { label: "About Fancave", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const MOBILE_NAV = [
  { label: "Home", href: "/" },
  { label: "Shop Memorabilia", href: "/shop" },
  { label: "AFL Memorabilia", href: "/shop?category=afl-memorabilia" },
  { label: "VFL Heritage", href: "/shop?category=vfl-heritage" },
  { label: "Cricket Memorabilia", href: "/shop?category=cricket-memorabilia" },
  { label: "Framed Memorabilia", href: "/shop?category=framed-memorabilia" },
  { label: "Sporting Collectibles", href: "/shop?category=sporting-collectibles" },
  { label: "Other Sporting Memories", href: "/shop?category=other-sporting-memories" },
  { label: "Custom Framing", href: "/framing" },
  { label: "About Fancave", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const { count, open, toast } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [term, setTerm] = useState("");
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, searchOpen]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = term.trim();
    setSearchOpen(false);
    setTerm("");
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/shop");
  };

  const isActive = (href: string) => {
    const path = href.split("?")[0];
    return path === "/" ? pathname === "/" : pathname.startsWith(path);
  };

  return (
    <>
      <div className="bg-charcoal text-cream">
        <div className="mx-auto flex max-w-[1400px] items-center justify-center gap-3 px-4 py-2 text-center">
          <span className="hidden h-px w-8 bg-burnt sm:block" />
          <p className="text-[11px] uppercase tracking-[0.24em] text-cream/85">
            Celebrating the sporting memories that never get old
          </p>
          <span className="hidden h-px w-8 bg-burnt sm:block" />
        </div>
      </div>

      <header
        className={`sticky top-0 z-[80] transition-all duration-300 ${
          scrolled
            ? "bg-offwhite/95 shadow-[0_10px_30px_-18px_rgba(23,20,18,0.55)] backdrop-blur"
            : "bg-offwhite"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-4 py-3 sm:px-6 lg:px-10">
          <Link
            href="/"
            className="flex shrink-0 items-center"
            aria-label="Fancave home"
          >
            <Logo size="md" showTagline className="hidden sm:inline-flex" />
            <Logo size="sm" showTagline={false} className="sm:hidden" />
          </Link>

          <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary">
            {NAV.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`relative py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                  isActive(item.href)
                    ? "text-burnt"
                    : "text-charcoal/75 hover:text-charcoal"
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-px bg-burnt transition-all duration-300 ${
                    isActive(item.href) ? "w-full" : "w-0"
                  }`}
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2.5 text-charcoal/80 transition hover:text-burnt"
              aria-label="Search products"
            >
              <SearchIcon className="h-[18px] w-[18px]" />
            </button>
            <Link
              href="/account"
              className="hidden p-2.5 text-charcoal/80 transition hover:text-burnt sm:block"
              aria-label="Customer account"
            >
              <UserIcon className="h-[18px] w-[18px]" />
            </Link>
            <button
              onClick={open}
              className="relative p-2.5 text-charcoal/80 transition hover:text-burnt"
              aria-label={`Open cart, ${count} items`}
            >
              <CartIcon className="h-[18px] w-[18px]" />
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-burnt px-1 text-[10px] font-semibold text-offwhite">
                  {count}
                </span>
              )}
            </button>
            <button
              onClick={() => setMenuOpen(true)}
              className="p-2.5 text-charcoal transition hover:text-burnt xl:hidden"
              aria-label="Open menu"
            >
              <MenuIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="h-px w-full bg-gradient-to-r from-transparent via-oak/45 to-transparent" />
      </header>

      {/* Mobile / tablet navigation */}
      <div
        className={`fixed inset-0 z-[95] xl:hidden ${menuOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!menuOpen}
      >
        <div
          className={`absolute inset-0 bg-charcoal/70 transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMenuOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-offwhite transition-transform duration-400 ease-out ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b hairline px-6 py-5">
            <Logo size="sm" showTagline={false} />
            <button
              onClick={() => setMenuOpen(false)}
              className="p-2 text-charcoal/70 transition hover:text-burnt"
              aria-label="Close menu"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto px-6 py-6" aria-label="Mobile">
            <ul className="space-y-1">
              {MOBILE_NAV.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="flex items-center justify-between border-b hairline py-3 font-display text-xl font-semibold text-charcoal transition hover:text-burnt"
                  >
                    {item.label}
                    <ArrowIcon className="h-4 w-4 text-oak" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 space-y-2 border-t hairline pt-6 text-sm text-charcoal/70">
              <p className="eyebrow text-burnt">Talk to James</p>
              <a href="tel:0437572527" className="block hover:text-burnt">
                0437 572 527
              </a>
              <a
                href="mailto:Fancave@outlook.com.au"
                className="block hover:text-burnt"
              >
                Fancave@outlook.com.au
              </a>
            </div>
          </nav>
        </div>
      </div>

      {/* Search overlay */}
      <div
        className={`fixed inset-0 z-[95] ${searchOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!searchOpen}
      >
        <div
          className={`absolute inset-0 bg-charcoal/80 backdrop-blur-sm transition-opacity duration-300 ${
            searchOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setSearchOpen(false)}
        />
        <div className="relative flex h-full items-start justify-center px-4 pt-24 sm:pt-32">
          <div
            className={`w-full max-w-2xl transition-all duration-300 ${
              searchOpen ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
            }`}
          >
            <p className="eyebrow text-center text-oak">Search the collection</p>
            <form onSubmit={submitSearch} className="mt-4 flex items-center gap-3 border-b border-cream/40 pb-3">
              <SearchIcon className="h-6 w-6 text-cream/70" />
              <input
                autoFocus={searchOpen}
                value={term}
                onChange={(e) => setTerm(e.target.value)}
                placeholder="AFL, VFL, cricket, framed jersey..."
                className="w-full bg-transparent font-display text-2xl text-cream placeholder:text-cream/40 focus:outline-none sm:text-4xl"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-2 text-cream/70 transition hover:text-cream"
                aria-label="Close search"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </form>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {["AFL", "VFL heritage", "Cricket", "Framed jersey", "Collectibles"].map((chip) => (
                <button
                  key={chip}
                  onClick={() => {
                    setSearchOpen(false);
                    router.push(`/search?q=${encodeURIComponent(chip)}`);
                  }}
                  className="rounded-full border border-cream/25 px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] text-cream/80 transition hover:border-burnt hover:text-cream"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Toast */}
      <div
        className={`pointer-events-none fixed bottom-6 left-1/2 z-[96] -translate-x-1/2 transition-all duration-300 ${
          toast ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        <div className="flex items-center gap-3 bg-charcoal px-5 py-3 text-cream shadow-xl">
          <span className="h-1.5 w-1.5 rounded-full bg-burnt" />
          <span className="text-sm">{toast ?? ""}</span>
        </div>
      </div>
    </>
  );
}
