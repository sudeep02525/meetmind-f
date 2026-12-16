"use client";

// 1. external libraries
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Lock, ShieldCheck, Volume2 } from "lucide-react";

// 2. components
import Security3DOrb from "@/components/marketing/Security3DOrb";

// 3. hooks
import useReducedMotion from "@/hooks/useReducedMotion";

// 6. utils
import { apply3DTilt, reset3DTilt } from "@/utils/tilt3d";

gsap.registerPlugin(ScrollTrigger);

const FACTS = [
  {
    title: "Consent before recording",
    line: "Every meeting stores participant consent confirmation, and approved PDFs print it on the record.",
    icon: Volume2,
  },
  {
    title: "Audio stays project-scoped",
    line: "Recordings stream through an authenticated route, never a public link. Only project members can listen.",
    icon: Lock,
  },
  {
    title: "Never used as training data",
    line: "Transcripts and decisions power your company workspace only — no model is ever trained on your calls.",
    icon: ShieldCheck,
  },
];

const PILLS = [
  "Consent recorded",
  "Private audio",
  "Project-scoped access",
  "Human approval",
];

export default function EvidenceBand() {
  const sectionRef = useRef(null);
  const spotlightRef = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !sectionRef.current) return undefined;
      const items = sectionRef.current.querySelectorAll("[data-vault-item]");
      if (!items.length) return undefined;

      gsap.fromTo(
        items,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
        }
      );
      return undefined;
    },
    { scope: sectionRef, dependencies: [reduced] }
  );

  const handleSectionMove = (event) => {
    const el = sectionRef.current;
    if (!el || !spotlightRef.current) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    spotlightRef.current.style.setProperty("--spot-x", `${x}px`);
    spotlightRef.current.style.setProperty("--spot-y", `${y}px`);
    spotlightRef.current.style.opacity = "1";
  };

  const handleSectionLeave = () => {
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = "0";
    }
  };

  return (
    <section
      id="evidence"
      ref={sectionRef}
      onMouseMove={handleSectionMove}
      onMouseLeave={handleSectionLeave}
      className="relative scroll-mt-20 overflow-x-clip py-12 text-white sm:py-28"
    >
      {/* Clean architectural vault grid tightly masked around the orb so edges never clip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:52px_52px] [mask-image:radial-gradient(320px_230px_at_72%_52%,#000_0%,rgba(0,0,0,0.35)_50%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.12)_0%,rgba(56,189,248,0.08)_42%,transparent_72%)] blur-3xl"
      />
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="evidence-spotlight pointer-events-none absolute inset-0 opacity-0"
      />

      <div className="relative mx-auto grid max-w-[1240px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        {/* Left: Privacy guarantees */}
        <div>
          <div data-vault-item>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FDBA74]">
              Private by design
            </p>
            <h2 className="font-editorial mt-3 text-[28px] font-normal leading-[1.14] sm:text-[46px] sm:leading-[1.12]">
              Your private meeting record
            </h2>
            <p className="mt-3 max-w-[52ch] text-[15px] leading-7 text-white/70">
              Decisions, who said what, and overdue items stay protected behind project permissions and a
              human signature before anything turns into work.
            </p>
          </div>

          <div className="mt-8 space-y-3">
            {FACTS.map((fact) => {
              const Icon = fact.icon;
              return (
                <div
                  key={fact.title}
                  data-vault-item
                  onMouseMove={(e) => apply3DTilt(e, 4)}
                  onMouseLeave={reset3DTilt}
                  className="tilt-card sheen-card flex items-start gap-4 rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-md transition-colors hover:border-white/25"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E85D2F]/20 text-[#FDBA74]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[15px] font-semibold text-white">{fact.title}</p>
                    <p className="mt-1 text-[13px] leading-6 text-white/65">{fact.line}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div data-vault-item className="mt-7 flex flex-wrap gap-2">
            {PILLS.map((label) => (
              <span
                key={label}
                className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[12px] font-medium text-white/85"
              >
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Interactive 3D Glowing Constellation Sphere */}
        <div data-vault-item className="relative h-[270px] w-full sm:h-[420px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[210px] w-[210px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06] sm:h-[340px] sm:w-[340px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[258px] w-[258px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky-300/[0.06] sm:h-[410px] sm:w-[410px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-10 rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.18),rgba(56,189,248,0.08)_50%,transparent_75%)] blur-2xl"
          />
          <Security3DOrb containerRef={sectionRef} />
        </div>
      </div>
    </section>
  );
}
