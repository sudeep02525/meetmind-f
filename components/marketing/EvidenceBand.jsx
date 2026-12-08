"use client";

// 1. external libraries
import { useEffect, useRef } from "react";
import { Lock, ShieldCheck, Volume2 } from "lucide-react";

// 2. components
import ParticleField from "@/components/marketing/ParticleField";

// 5. hooks
import useInView from "@/hooks/useInView";

const FACTS = [
  {
    title: "Consent before recording",
    line: "Every meeting stores the consent confirmation, and the minutes show it. Participants know the meeting is being recorded.",
    icon: Volume2,
    delay: "delay-0",
  },
  {
    title: "Audio stays private",
    line: "Recordings are served through an authenticated route, never a public link. Only members of that project can open them.",
    icon: Lock,
    delay: "delay-150",
  },
  {
    title: "Your data is not training data",
    line: "Transcripts and decisions are used to run your workspace, nothing else. No model is trained on your meetings.",
    icon: ShieldCheck,
    delay: "delay-300",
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
  const mouseRef = useRef({ x: 0, y: 0, active: false });
  const { ref: inViewRef, inView } = useInView({ threshold: 0.12, once: true });

  const setRefs = (node) => {
    sectionRef.current = node;
    inViewRef.current = node;
  };

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined;

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const mid = rect.top + rect.height * 0.5;
        const viewportMid = window.innerHeight * 0.5;
        const normalized = Math.max(-1, Math.min(1, (viewportMid - mid) / window.innerHeight));
        el.style.setProperty("--scroll-p", normalized.toFixed(3));
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const handleSectionMove = (event) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    mouseRef.current = { x, y, active: true };
    if (spotlightRef.current) {
      spotlightRef.current.style.setProperty("--spot-x", `${x}px`);
      spotlightRef.current.style.setProperty("--spot-y", `${y}px`);
    }
  };

  const handleSectionLeave = () => {
    mouseRef.current.active = false;
  };

  const handleCardMove = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rx = ((rect.height / 2 - y) / rect.height) * 8;
    const ry = ((x - rect.width / 2) / rect.width) * 8;
    card.style.setProperty("--card-mx", `${x}px`);
    card.style.setProperty("--card-my", `${y}px`);
    card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
  };

  const handleCardLeave = (event) => {
    const card = event.currentTarget;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  };

  return (
    <section
      id="evidence"
      ref={setRefs}
      onMouseMove={handleSectionMove}
      onMouseLeave={handleSectionLeave}
      className="relative scroll-mt-20 overflow-hidden bg-navy text-white"
    >
      <ParticleField mouseRef={mouseRef} />

      {/* interactive cursor spotlight overlay */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="evidence-spotlight pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-[1180px] px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
        <div
          className={`scroll-parallax-slow max-w-2xl transition-all duration-700 ease-enter ${
            inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
            Private by design
          </p>
          <h2 className="mt-3 font-display text-[32px] leading-[1.14] sm:text-[40px] lg:text-[46px]">
            A meeting record is a company record
          </h2>
          <p className="mt-4 max-w-[54ch] text-[15px] leading-7 text-white/65">
            Decisions, who said what, what is late — this is sensitive material. MeetMind treats it that way:
            scoped access, private audio, and a human signature before anything becomes official.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-14 sm:gap-5 md:grid-cols-3">
          {FACTS.map((fact) => {
            const Icon = fact.icon;
            return (
              <div
                key={fact.title}
                className={`transition-all duration-700 ease-enter ${fact.delay} ${
                  inView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
                }`}
              >
                <div
                  onMouseMove={handleCardMove}
                  onMouseLeave={handleCardLeave}
                  className="glass-dark tilt-card group h-full rounded-[26px] p-6"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-all duration-320 group-hover:scale-110 group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-4 w-4 text-white/85 transition-colors duration-320 group-hover:text-white" />
                  </span>
                  <p className="mt-4 font-display text-[22px] leading-[1.24]">{fact.title}</p>
                  <p className="mt-2 text-[13px] leading-6 text-white/65 transition-colors duration-320 group-hover:text-white/85">
                    {fact.line}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div
          className={`scroll-parallax-pills mt-10 flex flex-wrap items-center gap-2.5 transition-all duration-700 delay-300 ease-enter sm:mt-12 sm:gap-3.5 ${
            inView ? "opacity-100" : "opacity-0"
          }`}
        >
          {PILLS.map((label) => (
            <span
              key={label}
              className="label-pill cursor-default px-4 py-2 text-[12px] font-medium transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:bg-brand hover:text-white hover:shadow-pill"
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
