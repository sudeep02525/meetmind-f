"use client";

// 1. external libraries
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, CheckCircle2, Clock, MessageSquareWarning } from "lucide-react";

// 3. hooks
import useReducedMotion from "@/hooks/useReducedMotion";

// 6. utils
import { apply3DTilt, reset3DTilt } from "@/utils/tilt3d";

gsap.registerPlugin(ScrollTrigger);

const PROBLEM_CARDS = [
  {
    num: "01",
    icon: Clock,
    problem: "Decisions are forgotten by the next standup.",
    problemDetail: "Verbal commitments vanish when no single record ties them to who agreed.",
    solution: "Every decision locked to the exact transcript second.",
    solutionDetail: "Click any approved decision in the MoM and jump straight to the spoken audio quote.",
    metric: "100% cited",
  },
  {
    num: "02",
    icon: MessageSquareWarning,
    problem: "Responsibilities get misunderstood.",
    problemDetail: "Mixed Hindi, Marathi and English handoffs turn vague without mapped speakers.",
    solution: "Code-mixed STT + human speaker-to-member mapping.",
    solutionDetail: "Speaker 1 and Speaker 2 resolve to real project teammates with explicit due dates.",
    metric: "hi · mr · en",
  },
  {
    num: "03",
    icon: CheckCircle2,
    problem: "Notes are written by nobody, or written late.",
    problemDetail: "Manual MoMs arrive days later without timestamps or human approval.",
    solution: "Draft MoM ready in minutes; tasks created on sign-off.",
    solutionDetail: "Managers review, edit owners, and approve once — tasks land cleanly on the board.",
    metric: "0 duplicates",
  },
];

export default function ProblemSection() {
  const sectionRef = useRef(null);
  const reduced = useReducedMotion();
  const [solvedMode, setSolvedMode] = useState(false);
  const [flippedIndices, setFlippedIndices] = useState({});

  useGSAP(
    () => {
      if (reduced || !sectionRef.current) return undefined;
      const cards = sectionRef.current.querySelectorAll("[data-problem-card]");
      gsap.fromTo(
        cards,
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.62,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
      return undefined;
    },
    { scope: sectionRef, dependencies: [reduced] }
  );

  const toggleCard = (idx) => {
    setFlippedIndices((prev) => ({ ...prev, [idx]: !(prev[idx] ?? solvedMode) }));
  };

  return (
    <section
      ref={sectionRef}
      className="mx-auto max-w-[1180px] px-4 py-14 sm:px-6 sm:py-20 lg:py-24"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slateink/50">
            Why meetings lose value
          </p>
          <h2 className="mt-2 font-display text-[28px] font-semibold tracking-tight text-slateink sm:text-[34px]">
            {solvedMode ? "How MeetMind closes every gap" : "Three things that break right after a call"}
          </h2>
        </div>

        <div className="inline-flex rounded-full border border-slate-200 bg-white/85 p-1 shadow-sm">
          <button
            type="button"
            onClick={() => {
              setSolvedMode(false);
              setFlippedIndices({});
            }}
            className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-all ${
              !solvedMode ? "bg-slateink text-white shadow-sm" : "text-slateink/70 hover:text-slateink"
            }`}
          >
            Without MeetMind
          </button>
          <button
            type="button"
            onClick={() => {
              setSolvedMode(true);
              setFlippedIndices({});
            }}
            className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-all ${
              solvedMode ? "bg-brand text-white shadow-sm" : "text-slateink/70 hover:text-slateink"
            }`}
          >
            With MeetMind
          </button>
        </div>
      </div>

      <div className="mt-7 grid gap-5 sm:mt-9 sm:grid-cols-2 lg:grid-cols-3">
        {PROBLEM_CARDS.map((item, idx) => {
          const isSolved = flippedIndices[idx] ?? solvedMode;
          const Icon = item.icon;
          return (
            <button
              key={item.num}
              type="button"
              data-problem-card
              onClick={() => toggleCard(idx)}
              onMouseMove={(e) => apply3DTilt(e, 5.5)}
              onMouseLeave={reset3DTilt}
              className={`tilt-card sheen-card glass group flex h-full flex-col justify-between rounded-[24px] p-5 text-left transition-colors duration-300 sm:p-6 ${
                isSolved ? "border-evidence/40 bg-white/95" : "hover:border-brand/30"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold transition-colors ${
                      isSolved
                        ? "bg-[#E8F6F3] text-evidence"
                        : "bg-brand-soft text-brand-dark"
                    }`}
                  >
                    <Icon className="h-3 w-3" />
                    {item.num}
                  </span>
                  <span className="rounded-full bg-cream px-2.5 py-0.5 text-[10px] font-semibold text-muted">
                    {isSolved ? item.metric : "Click to fix"}
                  </span>
                </div>

                <p
                  key={isSolved ? item.solution : item.problem}
                  className="animate-fadeIn mt-4 font-display text-[20px] font-semibold leading-[1.28] text-slateink sm:text-[22px]"
                >
                  {isSolved ? item.solution : item.problem}
                </p>
                <p className="mt-2.5 text-[13px] leading-6 text-slateink/65">
                  {isSolved ? item.solutionDetail : item.problemDetail}
                </p>
              </div>

              <span className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-brand transition-transform duration-200 group-hover:translate-x-0.5">
                {isSolved ? "View original problem" : "See MeetMind fix"}
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
