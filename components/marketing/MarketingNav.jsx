"use client";

// 1. external libraries
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

// 2. components
import ScrollLink from "@/components/marketing/ScrollLink";

const LINKS = [
  { id: "how", label: "How it works" },
  { id: "story", label: "Interactive Demo" },
  { id: "evidence", label: "Privacy" },
  { id: "faq", label: "FAQ" },
];

export default function MarketingNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Main"
        className="relative mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-2 rounded-full border border-white/80 bg-white/90 px-4 shadow-glass backdrop-blur-xl sm:gap-3 sm:px-5"
      >

        <Link href="/" className="flex shrink-0 items-center gap-2 pl-1 sm:gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E85D2F] text-[13px] font-bold text-white shadow-sm">
            M
          </span>
          <span className="font-editorial text-[20px] font-medium text-slate-900">MeetMind</span>
        </Link>

        <div className="hidden items-center gap-5 md:flex lg:gap-7">
          {LINKS.map((link) => (
            <ScrollLink
              key={link.id}
              targetId={link.id}
              className="whitespace-nowrap text-[13px] font-medium text-slate-800/80 transition-colors duration-200 hover:text-slate-950"
            >
              {link.label}
            </ScrollLink>
          ))}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <Link
            href="/login"
            className="hidden whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium text-slate-800/80 transition-colors duration-200 hover:text-slate-950 sm:block sm:px-3.5"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="whitespace-nowrap rounded-full bg-[#E85D2F] px-3.5 py-2 text-[12px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#D54E21] active:scale-[0.98] sm:px-4 sm:text-[13px]"
          >
            Try for free
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-slate-800 transition-colors hover:bg-white/70 md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {menuOpen ? (
          <div className="absolute right-0 top-16 w-56 rounded-3xl border border-white/80 bg-white/95 p-2 shadow-glass backdrop-blur md:hidden">
            {LINKS.map((link) => (
              <ScrollLink
                key={link.id}
                targetId={link.id}
                onNavigate={() => setMenuOpen(false)}
                className="block w-full rounded-2xl px-3.5 py-2.5 text-left text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100"
              >
                {link.label}
              </ScrollLink>
            ))}
            <div className="mt-1 border-t border-slate-200 pt-1 sm:hidden">
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="block rounded-2xl px-3.5 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-100"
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
