"use client";

// 1. external libraries
import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

// 2. components
import ScrollLink from "@/components/marketing/ScrollLink";
import BrandLogo from "@/components/ui/BrandLogo";

const LINKS = [
  { id: "how", label: "How it works" },
  { id: "story", label: "Interactive Demo" },
  { id: "evidence", label: "Privacy" },
  { id: "faq", label: "FAQ" },
];

export default function MarketingNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 ${
        scrolled
          ? "border-white/60 bg-white/65 shadow-[0_10px_32px_-12px_rgba(15,38,66,0.2),inset_0_1px_0_rgba(255,255,255,0.75)]"
          : "border-white/45 bg-white/30 shadow-[0_8px_28px_-12px_rgba(15,38,66,0.1),inset_0_1px_0_rgba(255,255,255,0.65)]"
      }`}
    >
      <nav
        aria-label="Main"
        className="relative flex h-16 w-full items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8 lg:px-12"
      >
        <Link href="/" className="flex shrink-0 items-center">
          <BrandLogo height={28} priority />
        </Link>

        <div className="hidden items-center gap-6 md:flex lg:gap-8">
          {LINKS.map((link) => (
            <ScrollLink
              key={link.id}
              targetId={link.id}
              className="whitespace-nowrap text-[13px] font-medium text-slate-900/80 transition-colors duration-200 hover:text-slate-950"
            >
              {link.label}
            </ScrollLink>
          ))}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <Link
            href="/login"
            className="hidden whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-medium text-slate-900/85 transition-colors duration-200 hover:bg-white/40 hover:text-slate-950 sm:block"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="whitespace-nowrap rounded-full bg-[#E85D2F] px-4 py-2 text-[12px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#D54E21] active:scale-[0.98] sm:px-5 sm:text-[13px]"
          >
            Try for free
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-slate-900 transition-colors hover:bg-white/50 md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {menuOpen ? (
          <div className="absolute right-4 top-[68px] w-56 rounded-2xl border border-white/60 bg-white/80 p-2 shadow-glass backdrop-blur-2xl backdrop-saturate-150 md:hidden">
            {LINKS.map((link) => (
              <ScrollLink
                key={link.id}
                targetId={link.id}
                onNavigate={() => setMenuOpen(false)}
                className="block w-full rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-slate-800 transition-colors hover:bg-white/70"
              >
                {link.label}
              </ScrollLink>
            ))}
            <div className="mt-1 border-t border-slate-200/70 pt-1 sm:hidden">
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-800 hover:bg-white/70"
              >
                Login
              </Link>
            </div>
          </div>
        ) : null}
      </nav>
    </header>
  );
}
