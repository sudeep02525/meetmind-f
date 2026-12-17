"use client";

// 1. external libraries
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Menu, Play, X } from "lucide-react";

// 2. components
import ScrollLink from "@/components/marketing/ScrollLink";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const ACCENT_CLASSES = {
  orange: "text-[#f28c28]",
  blue: "text-[#1e6fd9]",
};

const NAV_LINKS = [
  { id: "how", label: "How it works" },
  { id: "story", label: "Interactive Demo" },
  { id: "evidence", label: "Privacy" },
  { id: "faq", label: "FAQ" },
];

const BADGE_TEXT = "Listening · Hindi, Marathi & English";

const STATEMENT_LINES = [
  {
    segments: [{ text: "Meetings should end" }],
  },
  {
    segments: [
      { text: "with " },
      { text: "decisions,", highlight: true, accent: "orange" },
      { text: " not " },
      { text: "notes.", highlight: true, accent: "blue" },
    ],
  },
];

const SUBCOPY =
  "Record team calls in Hindi, Marathi, or English. Get clear minutes linked to exact audio timestamps, and turn approved action items into assigned tasks.";

function LaurelSprig({ flip = false }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={`h-4 w-4 shrink-0 text-[#f28c28] ${flip ? "-scale-x-100" : ""}`}
    >
      <path
        d="M15.5 20C10.5 18 7 13.5 6.5 7.5C6.3 5.8 6.6 4.2 7.2 3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M6.8 6.8C4.4 6.4 3.4 4.7 4 2.8C5.9 3.3 7.1 4.8 6.8 6.8Z"
        fill="currentColor"
        fillOpacity="0.85"
      />
      <path
        d="M7.3 11.2C4.7 11.2 3.3 9.7 3.7 7.6C5.7 7.8 7.2 9.1 7.3 11.2Z"
        fill="currentColor"
        fillOpacity="0.85"
      />
      <path
        d="M9.4 15.2C6.9 15.7 5.2 14.5 5.2 12.4C7.2 12.2 8.9 13.2 9.4 15.2Z"
        fill="currentColor"
        fillOpacity="0.85"
      />
      <path
        d="M12.7 18.2C10.5 19.2 8.6 18.5 8.1 16.5C9.9 15.9 11.8 16.5 12.7 18.2Z"
        fill="currentColor"
        fillOpacity="0.85"
      />
    </svg>
  );
}

function TopographicBackground() {
  const bgRef = useRef(null);
  const farLayerRef = useRef(null);
  const nearLayerRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const ctx = gsap.context(() => {
      if (farLayerRef.current) {
        gsap.to(farLayerRef.current, {
          yPercent: -10,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });
      }

      if (nearLayerRef.current) {
        gsap.to(nearLayerRef.current, {
          yPercent: -18,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });
      }
    }, bgRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={bgRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Far topographic contour layer */}
      <svg
        ref={farLayerRef}
        viewBox="0 0 1600 1800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="absolute -left-[60vw] -top-[20vh] h-[320vh] w-[220vw] opacity-[0.10]"
      >
        <g stroke="#0b1f3a" strokeWidth="1.2">
          <path d="M-120 260C180 140 420 340 720 220C1020 100 1280 280 1720 180" />
          <path d="M-100 340C200 210 450 420 760 290C1070 160 1310 360 1740 250" />
          <path d="M-80 430C230 290 490 510 810 370C1130 230 1350 440 1760 330" />
          <path d="M-60 540C260 390 540 610 870 460C1190 320 1400 530 1780 430" />
          <path d="M220 760C440 640 700 660 880 780C1060 900 940 1120 700 1140C460 1160 100 960 220 760Z" />
          <path d="M290 790C470 690 680 710 830 810C980 910 880 1080 680 1095C480 1110 190 950 290 790Z" />
          <path d="M365 825C500 750 660 765 775 840C890 915 815 1035 665 1045C515 1055 290 940 365 825Z" />
          <path d="M-120 1320C210 1180 490 1420 820 1280C1150 1140 1390 1360 1740 1230" />
          <path d="M-100 1430C240 1280 530 1520 860 1380C1190 1240 1420 1460 1760 1340" />
          <path d="M-80 1560C270 1410 570 1640 900 1500C1230 1360 1450 1580 1780 1470" />
        </g>
      </svg>

      {/* Near topographic contour layer (desktop only) */}
      <svg
        ref={nearLayerRef}
        viewBox="0 0 1600 1800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="absolute -left-[55vw] -top-[35vh] hidden h-[320vh] w-[220vw] opacity-[0.16] md:block"
      >
        <g stroke="#0b1f3a" strokeWidth="1.05" strokeDasharray="6 6">
          <path d="M880 180C1120 120 1380 240 1440 420C1500 600 1260 740 1030 690C800 640 720 380 880 180Z" />
          <path d="M940 240C1130 190 1330 290 1375 430C1420 570 1230 675 1050 635C870 595 810 395 940 240Z" />
          <path d="M-140 940C180 820 460 1060 790 920C1120 780 1390 990 1740 870" />
          <path d="M-120 1040C210 910 500 1150 830 1010C1160 870 1420 1080 1760 970" />
          <path d="M740 1280C980 1190 1240 1260 1340 1430C1440 1600 1220 1740 960 1700C700 1660 580 1420 740 1280Z" />
        </g>
      </svg>
    </div>
  );
}

export default function HeroSection() {
  const heroStageRef = useRef(null);
  const startRef = useRef(null);
  const slotRef = useRef(null);
  const logoRef = useRef(null);
  const navRef = useRef(null);
  const contentRef = useRef(null);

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

  useIsomorphicLayoutEffect(() => {
    const heroStage = heroStageRef.current;
    const startEl = startRef.current;
    const slotEl = slotRef.current;
    const logo = logoRef.current;
    const nav = navRef.current;
    const content = contentRef.current;

    if (!heroStage || !startEl || !slotEl || !logo || !nav || !content) {
      return undefined;
    }

    // Move logo from initial SSR centering classes into FLIP top-left coordinate space before paint
    logo.classList.remove("left-1/2", "top-[44vh]", "-translate-x-1/2", "-translate-y-1/2");
    logo.classList.add("left-0", "top-0");

    const computeFlip = () => {
      const heroRect = heroStage.getBoundingClientRect();
      const sRect = startEl.getBoundingClientRect();
      const eRect = slotEl.getBoundingClientRect();

      const startX = sRect.left - heroRect.left;
      const startY = sRect.top - heroRect.top;
      const startW = sRect.width || 1;
      const endX = eRect.left;
      const endY = eRect.top;
      const endScale = eRect.width / startW;

      return { startX, startY, endX, endY, endScale };
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealItems = content.querySelectorAll("[data-hero-reveal]");

    if (reducedMotion) {
      const applyDocked = () => {
        const { endX, endY, endScale } = computeFlip();
        gsap.set(logo, { xPercent: 0, yPercent: 0, x: endX, y: endY, scale: endScale, opacity: 1 });
      };

      applyDocked();
      gsap.set(nav, { opacity: 1, pointerEvents: "auto" });
      gsap.set(revealItems, { opacity: 1, y: 0 });

      window.addEventListener("resize", applyDocked);
      return () => window.removeEventListener("resize", applyDocked);
    }

    let cancelled = false;
    let flip = computeFlip();

    const ctx = gsap.context(() => {
      gsap.set(logo, {
        xPercent: 0,
        yPercent: 0,
        x: flip.startX,
        y: flip.startY,
        scale: 1,
        opacity: 1,
      });
      gsap.set(nav, { opacity: 0, pointerEvents: "none" });
      gsap.set(revealItems, { opacity: 0, y: 40 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroStage,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight)}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefreshInit: () => {
            flip = computeFlip();
          },
          onUpdate: (self) => {
            nav.style.pointerEvents = self.progress >= 0.6 ? "auto" : "none";
          },
        },
      });

      // Single logo travels from hero center into fixed navbar left slot via FLIP
      tl.fromTo(
        logo,
        {
          x: () => flip.startX,
          y: () => flip.startY,
          scale: 1,
        },
        {
          x: () => flip.endX,
          y: () => flip.endY,
          scale: () => flip.endScale,
          duration: 1,
          ease: "power2.inOut",
        },
        0
      );

      // Hero badge, clean black headline, subcopy & CTAs rise in as logo docks
      tl.fromTo(
        revealItems,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: "power2.out",
        },
        0.3
      );

      // Full-width glassmorphic navbar fades in during the last 40% of the scroll dock phase
      tl.fromTo(
        nav,
        { opacity: 0 },
        { opacity: 1, duration: 0.4, ease: "none" },
        0.6
      );
    }, heroStageRef);

    const onResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          ScrollTrigger.refresh();
        }
      });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("resize", onResize);
      ctx.revert();
    };
  }, []);

  const handleLogoClick = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <TopographicBackground />

      {/* Full-width glassmorphic navbar (hidden initially, fades in as logo docks) */}
      <header
        ref={navRef}
        className={`fixed inset-x-0 top-0 z-50 h-16 w-full border-b opacity-0 pointer-events-none backdrop-blur-2xl backdrop-saturate-150 transition-colors duration-300 ${
          scrolled
            ? "border-white/60 bg-white/65 shadow-[0_10px_32px_-12px_rgba(15,38,66,0.2),inset_0_1px_0_rgba(255,255,255,0.75)]"
            : "border-white/45 bg-white/30 shadow-[0_8px_28px_-12px_rgba(15,38,66,0.1),inset_0_1px_0_rgba(255,255,255,0.65)]"
        }`}
      >
        <nav
          aria-label="Main"
          className="relative flex h-full w-full items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8 lg:px-12"
        >
          {/* Left placeholder slot where the single hero logo docks */}
          <div
            ref={slotRef}
            aria-hidden="true"
            className="pointer-events-none invisible w-[140px] shrink-0 md:w-[190px]"
            style={{ aspectRatio: "932 / 160" }}
          />

          <div className="hidden items-center gap-6 md:flex lg:gap-8">
            {NAV_LINKS.map((link) => (
              <ScrollLink
                key={link.id}
                targetId={link.id}
                className="whitespace-nowrap text-[13px] font-medium text-slate-900/80 transition-colors duration-200 hover:text-slate-950"
              >
                {link.label}
              </ScrollLink>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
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
              {NAV_LINKS.map((link) => (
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

      {/* Single Logo Element (travels via FLIP from hero into navbar slot, z-index above navbar) */}
      <a
        ref={logoRef}
        href="#top"
        onClick={handleLogoClick}
        aria-label="Verbexa — Back to top"
        className="fixed left-1/2 top-[44vh] z-[60] block w-[70vw] -translate-x-1/2 -translate-y-1/2 origin-top-left cursor-pointer will-change-transform md:w-[clamp(240px,25vw,480px)]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/verbexa-logo.png"
          alt="Verbexa"
          width={932}
          height={160}
          className="block h-auto w-full select-none"
        />
      </a>

      {/* Pinned 100vh Hero Stage on original sky-blue atmosphere */}
      <section
        id="top"
        ref={heroStageRef}
        className="relative h-screen w-full overflow-hidden bg-transparent"
      >
        {/* Invisible start-position target for FLIP */}
        <div
          ref={startRef}
          aria-hidden="true"
          className="pointer-events-none invisible absolute left-1/2 top-[44vh] w-[70vw] -translate-x-1/2 -translate-y-1/2 md:w-[clamp(240px,25vw,480px)]"
          style={{ aspectRatio: "932 / 160" }}
        />

        <div
          ref={contentRef}
          className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-center gap-6 px-5 pt-16 text-center sm:gap-9 sm:px-10"
        >
          {/* Top Pill Badge */}
          <div
            data-hero-reveal
            className="inline-flex items-center gap-2.5 rounded-full border border-black/15 bg-white/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-black backdrop-blur-sm"
          >
            <LaurelSprig />
            <span>{BADGE_TEXT}</span>
            <LaurelSprig flip />
          </div>

          {/* Clean Black + Accent Serif Headline */}
          <h1
            data-hero-reveal
            className="text-[clamp(1.5rem,6vw,3.5rem)] leading-[1.1] tracking-tight lg:text-[clamp(2rem,5.2vw,4.5rem)] lg:leading-[1.08]"
          >
            {STATEMENT_LINES.map((line, lineIdx) => (
              <span key={lineIdx} className="block">
                {line.segments.map((segment, segIdx) => {
                  const parts = segment.text.split(/(\s+)/);
                  const wordClass = segment.highlight
                    ? `inline-block font-editorial italic font-normal tracking-normal ${
                        ACCENT_CLASSES[segment.accent || "orange"]
                      }`
                    : "inline-block font-sans font-bold text-black";

                  return parts.map((part, partIdx) => {
                    if (!part) return null;
                    if (/^\s+$/.test(part)) {
                      return <span key={`${segIdx}-${partIdx}`}>{part}</span>;
                    }
                    return (
                      <span key={`${segIdx}-${partIdx}`} className={wordClass}>
                        {part}
                      </span>
                    );
                  });
                })}
              </span>
            ))}
          </h1>

          {/* Subcopy */}
          <p
            data-hero-reveal
            className="max-w-2xl text-base leading-relaxed text-black/85 sm:text-lg lg:text-xl"
          >
            {SUBCOPY}
          </p>

          {/* Original Primary & Secondary CTAs */}
          <div
            data-hero-reveal
            className="flex w-full max-w-[320px] flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center"
          >
            <Link
              href="/register"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#E85D2F] px-7 text-[14px] font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D54E21] active:scale-[0.98]"
            >
              Create your workspace
              <ArrowRight className="h-4 w-4" />
            </Link>
            <ScrollLink
              targetId="how"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/75 bg-white/65 px-6 text-[14px] font-medium text-black backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/90"
            >
              <Play className="h-3.5 w-3.5 fill-[#E85D2F] text-[#E85D2F]" />
              See how it works
            </ScrollLink>
          </div>
        </div>
      </section>
    </>
  );
}
