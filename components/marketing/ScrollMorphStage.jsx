
"use client";

// 1. external libraries
import { useCallback, useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  FileCheck,
  FileText,
  Layers,
  Mic,
  Play,
  ShieldCheck,
  Users,
} from "lucide-react";

// 3. hooks
import useReducedMotion from "@/hooks/useReducedMotion";

const STAGES = [
  {
    key: "record",
    num: "01",
    label: "1. Record Meeting",
    badge: "Live Mic or Upload",
    accentColor: "#ff6600",
    icon: Mic,
    title: "Speak naturally in Hindi, Marathi, or English",
    line: "Hit record in your browser or upload a call recording. Everyone's consent is confirmed upfront so the team knows minutes are being captured.",
    sampleLabel: "Saved automatically",
    sample: "Meeting audio + 4 participants' consent logged cleanly before transcription.",
    visualTag: "04:12 · Consent confirmed",
  },
  {
    key: "speakers",
    num: "02",
    label: "2. Identify Speakers",
    badge: "Who Said What",
    accentColor: "#00c2ff",
    icon: Users,
    title: "Know exactly who promised what",
    line: "MeetMind separates voices into individual speakers and turns mixed-language talk into clean, readable lines mapped to real teammates.",
    sampleLabel: "Teammate mapping",
    sample: "Link Speaker 1 → Riya and Speaker 2 → Aman with one click.",
    visualTag: "2 Speakers identified",
  },
  {
    key: "verify",
    num: "03",
    label: "3. Check Audio Proof",
    badge: "Zero Guesswork",
    accentColor: "#10b981",
    icon: FileCheck,
    title: "Click any decision to hear when it was said",
    line: "Every decision and action item in your draft minutes carries a clickable timestamp and exact quote — nothing is made up.",
    sampleLabel: "Why teams trust it",
    sample: "Anyone can click 03:02 to jump straight to Riya's spoken words.",
    visualTag: "03:02 · Audio verified",
  },
  {
    key: "approve",
    num: "04",
    label: "4. Assign Tasks",
    badge: "Manager Sign-Off",
    accentColor: "#f59e0b",
    icon: CheckCircle2,
    title: "One approval puts tasks on the team board",
    line: "A project manager confirms owners and due dates before tasks go live. One click assigns work cleanly and generates the official MoM PDF.",
    sampleLabel: "Team result",
    sample: "2 tasks pushed to the project board with zero duplicates.",
    visualTag: "Approved · PDF exported",
  },
];

// ─── Stage Visual Preview inside Each Card ────────────────────────────────────
function StageVisualOverlay({ stageIndex }) {
  if (stageIndex === 0) {
    return (
      <div className="flex flex-col items-center justify-center space-y-2 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-slate-950/80 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
          <span className="h-2 w-2 animate-ping rounded-full bg-[#ff6600]" />
          Recording Meeting Audio · 04:12
        </div>
        <div className="max-w-[260px] rounded-2xl border border-white/20 bg-white/95 px-3.5 py-2.5 text-left text-[11px] text-slate-800 shadow-lg">
          <p className="font-semibold text-[#E85D2F]">Spoken live (hi + en):</p>
          <p className="mt-0.5 italic">
            &ldquo;Login page almost complete hai, Riya Wednesday tak finish karegi.&rdquo;
          </p>
        </div>
      </div>
    );
  }

  if (stageIndex === 1) {
    return (
      <div className="flex max-w-full flex-col items-start gap-2">
        <div className="flex items-center gap-2 rounded-xl border border-white/25 bg-white/95 px-3 py-2 text-[11px] text-slate-900 shadow-lg">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#E85D2F]" />
          <span>
            <strong>Riya:</strong> &ldquo;Login page almost complete hai…&rdquo;
          </span>
        </div>
        <div className="ml-3 flex items-center gap-2 rounded-xl border border-white/25 bg-white/95 px-3 py-2 text-[11px] text-slate-900 shadow-lg sm:ml-6">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#0D9488]" />
          <span>
            <strong>Aman:</strong> &ldquo;Main QA testing start karunga.&rdquo;
          </span>
        </div>
      </div>
    );
  }

  if (stageIndex === 2) {
    return (
      <div className="max-w-[280px] rounded-2xl border border-white/25 bg-white/95 p-3.5 text-left text-slate-900 shadow-xl">
        <div className="flex items-center justify-between gap-2 text-[10px]">
          <span className="font-semibold uppercase tracking-[0.12em] text-slate-400">
            Decision in Minutes
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F6F3] px-2 py-0.5 font-mono font-semibold text-[#0D9488]">
            <Play className="h-2.5 w-2.5 fill-current" /> 03:02
          </span>
        </div>
        <p className="mt-1 text-[12px] font-semibold">
          Riya finishes login page by Wednesday
        </p>
        <p className="mt-1 text-[11px] text-slate-500">
          Linked directly to Riya&apos;s spoken quote
        </p>
      </div>
    );
  }

  return (
    <div className="flex w-full max-w-[285px] flex-col gap-2 text-left">
      <div className="flex items-center justify-between rounded-xl border border-emerald-300/40 bg-white/95 px-3 py-2 text-[11px] text-slate-900 shadow-lg">
        <div>
          <p className="font-semibold">Complete login page</p>
          <p className="text-[10px] text-slate-500">Owner: Riya · Due Wednesday</p>
        </div>
        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
          Assigned
        </span>
      </div>
      <div className="flex items-center justify-between rounded-xl border border-white/25 bg-slate-950/85 px-3 py-2 text-[11px] text-white backdrop-blur-md">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
          Approved by Manager
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-[#FDBA74]">
          <FileText className="h-3 w-3" /> MoM PDF
        </span>
      </div>
    </div>
  );
}

// ─── Stage Showcase Card in 3D Stack (Right Side) ─────────────────────────────
function StageCard({ stage, index, isActive }) {
  const accent = stage.accentColor ?? "#ff6600";
  const StageIcon = stage.icon;

  return (
    <div
      className={`flex w-full select-none flex-col justify-between rounded-2xl p-3.5 transition-all duration-500 sm:p-5 ${
        isActive ? "ring-1 ring-white/20" : ""
      }`}
      style={{
        minHeight: "240px",
        backgroundColor: "#0a162f",
        backgroundImage: isActive
          ? "linear-gradient(160deg, #11234c 0%, #071226 100%)"
          : "linear-gradient(160deg, #0d1b3b 0%, #050e1f 100%)",
        border: `1px solid ${isActive ? accent : "rgba(255,255,255,0.14)"}`,
        boxShadow: isActive
          ? `0 0 0 1px ${accent}35, 0 20px 50px rgba(0,0,0,0.85), 0 0 30px ${accent}25`
          : "0 12px 35px rgba(0,0,0,0.7)",
      }}
    >
      {/* Visual Proof Showcase Stage */}
      <div className="relative mb-1.5 flex h-36 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#0e1f42] via-[#102650] to-[#061022] p-3 sm:h-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background: `radial-gradient(circle at 50% 45%, ${accent}22 0%, transparent 68%)`,
          }}
        />
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/15 bg-black/50 px-2.5 py-0.5 text-[10px] font-medium text-white/85 backdrop-blur-sm">
            {stage.visualTag}
          </span>
          <span
            className="rounded-full px-2 py-0.5 font-mono text-[10px] font-bold"
            style={{
              backgroundColor: `${accent}20`,
              color: accent,
              border: `1px solid ${accent}45`,
            }}
          >
            STEP {stage.num}
          </span>
        </div>

        <div className="relative z-10 flex flex-1 items-center justify-center py-1">
          <StageVisualOverlay stageIndex={index} />
        </div>
      </div>

      {/* Card footer: Step Name + Badge */}
      <div
        className="mt-1 flex items-center justify-between gap-3 pt-2.5"
        style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <div
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl sm:h-9 sm:w-9"
            style={{
              background: `linear-gradient(135deg, ${accent}25, ${accent}50)`,
              border: `1px solid ${accent}60`,
              boxShadow: `0 0 10px ${accent}25`,
            }}
          >
            <StageIcon className="h-4 w-4 text-white" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-bold leading-tight text-white sm:text-sm">
              {stage.label}
            </p>
            <p className="mt-0.5 truncate text-[10.5px] text-white/55">{stage.badge}</p>
          </div>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10.5px] font-medium text-white/85">
          <Layers className="h-3 w-3 text-[#00c2ff]" />
          <span>{stage.num} / 04</span>
        </span>
      </div>
    </div>
  );
}

// ─── Main How MeetMind Works Section ──────────────────────────────────────────
export default function ScrollMorphStage() {
  const total = STAGES.length;
  const reduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const timerRef = useRef(null);
  const containerRef = useRef(null);

  const handleNext = useCallback(() => {
    setActiveIdx((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setActiveIdx((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto-advance every 3.5 seconds when in view, paused on hover or reduced motion
  useEffect(() => {
    if (reduced || !isInView || isHovered) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return undefined;
    }

    timerRef.current = setInterval(() => {
      handleNext();
    }, 3500);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [reduced, isInView, isHovered, handleNext, activeIdx]);

  const handleSelect = (idx) => {
    setActiveIdx(idx);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  const activeStage = STAGES[activeIdx] || STAGES[0];
  const activeAccent = activeStage.accentColor ?? "#ff6600";
  const ActiveIcon = activeStage.icon;

  return (
    <section
      id="how"
      className="relative mx-auto max-w-[1240px] scroll-mt-16 px-4 py-8 sm:px-6 lg:py-12"
    >
      <div className="relative flex items-center justify-center overflow-hidden rounded-[24px] border border-white/15 bg-[#08153a] px-5 py-10 text-white shadow-2xl sm:rounded-[36px] sm:px-8 sm:py-14 lg:px-12 lg:py-16">
        {/* Background radial glow */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,194,255,0.08) 0%, transparent 70%)",
          }}
        />

        <div
          ref={containerRef}
          className="relative z-10 grid w-full select-none grid-cols-1 items-center gap-8 focus:outline-none lg:grid-cols-12 lg:gap-12"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-label="How MeetMind Works Interactive Steps"
        >
          {/* ── LEFT COLUMN: Headline & Synchronized Active Stage Details ── */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="mb-4 lg:mb-5">
              <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.2em] text-[#ff6600]">
                How MeetMind Works · Step {activeStage.num} of 04
              </span>
              <h2
                key={activeStage.title}
                className="font-editorial animate-riseIn text-2xl font-normal leading-[1.15] tracking-tight text-white sm:text-3xl md:text-4xl lg:text-[40px]"
              >
                {activeStage.title}
              </h2>
            </div>

            {/* Synchronized Active Stage Text Container */}
            <div className="relative flex min-h-[210px] flex-col justify-center sm:min-h-[230px]">
              {/* Index Indicator & Badge */}
              <div className="mb-4 flex flex-wrap items-center gap-2.5">
                <span
                  className="rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-widest transition-all duration-500"
                  style={{
                    borderColor: `${activeAccent}50`,
                    backgroundColor: `${activeAccent}18`,
                    color: activeAccent,
                  }}
                >
                  0{activeIdx + 1} / 0{total}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-0.5 text-[11px] font-semibold text-white/90">
                  <ActiveIcon className="h-3.5 w-3.5" style={{ color: activeAccent }} />
                  {activeStage.badge}
                </span>
              </div>

              {/* Animated Details Container */}
              <div key={activeStage.key} className="animate-riseIn">
                {/* Main step explanation */}
                <p className="mb-4 text-sm font-light leading-relaxed text-white/90 sm:text-base lg:text-[17px]">
                  {activeStage.line}
                </p>

                {/* Sample callout */}
                <div
                  className="mb-4 border-l-2 pl-3.5 transition-colors duration-500"
                  style={{ borderColor: activeAccent }}
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55">
                    {activeStage.sampleLabel}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-white/85 sm:text-sm">
                    {activeStage.sample}
                  </p>
                </div>

                {/* Divider line */}
                <div
                  className="mb-4 h-0.5 w-10 rounded-full transition-all duration-500"
                  style={{
                    background: activeAccent,
                    boxShadow: `0 0 10px ${activeAccent}80`,
                  }}
                />

                {/* Step label & visual tag */}
                <div className="flex items-center gap-3.5">
                  <div
                    className="relative flex h-10 w-10 shrink-0 select-none items-center justify-center rounded-full text-xs font-bold text-white"
                    style={{
                      background: `linear-gradient(135deg, ${activeAccent}44, ${activeAccent}99)`,
                      border: `2px solid ${activeAccent}`,
                      boxShadow: `0 0 12px ${activeAccent}30`,
                    }}
                  >
                    <ActiveIcon className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="text-base font-bold leading-tight text-white sm:text-lg">
                      {activeStage.label}
                    </p>
                    <p className="mt-0.5 text-xs text-white/60">{activeStage.visualTag}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── RIGHT COLUMN: 3D Stack Carousel ── */}
          <div className="flex flex-col items-center justify-center lg:col-span-6">
            {/* Main Vertical Fan Container */}
            <div
              className="relative flex min-h-[380px] w-full items-center justify-center overflow-visible sm:min-h-[420px]"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {/* Left / Prev Circular Arrow Button */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous step"
                className="absolute -left-1 z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-[#08153a]/90 text-white shadow-xl backdrop-blur-md transition-all duration-200 hover:scale-110 hover:border-[#ff6600]/40 hover:bg-[#0f2050] hover:text-[#ff6600] sm:left-0 sm:h-11 sm:w-11 md:left-1"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              {/* Vertical Stack Stage */}
              <div className="relative flex h-[250px] w-full max-w-sm items-center justify-center sm:max-w-md">
                {STAGES.map((stage, idx) => {
                  let diff = (idx - activeIdx + total) % total;
                  if (diff > 2) diff -= total;

                  const isActive = diff === 0;

                  let translateY = 0;
                  let scale = 1;
                  let rotate = 0;
                  let opacity = 1;
                  let zIndex = 30;
                  const pointerEvents = "auto";

                  if (isActive) {
                    translateY = 0;
                    scale = 1;
                    rotate = 0;
                    opacity = 1;
                    zIndex = 30;
                  } else if (diff === -1) {
                    translateY = -55;
                    scale = 0.91;
                    rotate = -2.5;
                    opacity = 0.55;
                    zIndex = 20;
                  } else if (diff === 1) {
                    translateY = 55;
                    scale = 0.91;
                    rotate = 2.5;
                    opacity = 0.55;
                    zIndex = 20;
                  } else if (diff === 2) {
                    translateY = 105;
                    scale = 0.82;
                    rotate = 5;
                    opacity = 0.25;
                    zIndex = 10;
                  }

                  return (
                    <div
                      key={stage.key}
                      onClick={() => handleSelect(idx)}
                      style={{
                        transform: `translate3d(0, ${translateY}px, 0) scale(${scale}) rotate(${rotate}deg)`,
                        opacity,
                        zIndex,
                        pointerEvents,
                        willChange: "transform, opacity",
                      }}
                      className={`absolute inset-x-2 transition-all duration-500 ease-out sm:inset-x-0 ${
                        isActive ? "cursor-default" : "cursor-pointer hover:opacity-75"
                      }`}
                    >
                      <StageCard stage={stage} index={idx} isActive={isActive} />
                    </div>
                  );
                })}
              </div>

              {/* Right / Next Circular Arrow Button */}
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next step"
                className="absolute -right-1 z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-[#08153a]/90 text-white shadow-xl backdrop-blur-md transition-all duration-200 hover:scale-110 hover:border-[#ff6600]/40 hover:bg-[#0f2050] hover:text-[#ff6600] sm:right-0 sm:h-11 sm:w-11 md:right-1"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Up / Down navigation buttons + quick select dots */}
            <div className="mt-2 flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous step (Up)"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition-all hover:bg-white/10 hover:text-[#ff6600]"
              >
                <ChevronUp className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-1.5">
                {STAGES.map((stage, idx) => (
                  <button
                    key={stage.key}
                    type="button"
                    onClick={() => handleSelect(idx)}
                    aria-label={`Show ${stage.label}`}
                    className={`h-1.5 cursor-pointer rounded-full transition-all duration-500 ${
                      idx === activeIdx
                        ? "w-5 bg-[#ff6600] shadow-sm"
                        : "w-2 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next step (Down)"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition-all hover:bg-white/10 hover:text-[#ff6600]"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
