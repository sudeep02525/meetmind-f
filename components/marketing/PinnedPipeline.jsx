"use client";

// 1. external libraries
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FileCheck, Languages, ListChecks, Mic, Pause, Play } from "lucide-react";

// 2. components
import { RecordMock, ReviewMock, TrackMock, TranscribeMock } from "@/components/marketing/PipelineMocks";

// 3. hooks
import useReducedMotion from "@/hooks/useReducedMotion";

// 6. utils
import { apply3DTilt, reset3DTilt } from "@/utils/tilt3d";

gsap.registerPlugin(ScrollTrigger);

const STEP_DURATION_MS = 3000;

const STEPS = [
  {
    key: "record",
    num: "01",
    label: "Record",
    title: "Record or upload",
    line: "Open the project, start recording live, or drop in an audio file with participant consent.",
    icon: Mic,
  },
  {
    key: "transcribe",
    num: "02",
    label: "Transcribe",
    title: "Speech becomes text",
    line: "Hindi, Marathi and English in one sentence — transcribed with timestamps and speaker labels.",
    icon: Languages,
  },
  {
    key: "review",
    num: "03",
    label: "Review",
    title: "Review with evidence",
    line: "Every decision links back to the exact second it was said. Nothing is accepted on trust.",
    icon: FileCheck,
  },
  {
    key: "track",
    num: "04",
    label: "Track",
    title: "Approved work becomes tasks",
    line: "A manager confirms, and each approved action item turns into an assigned task on the board.",
    icon: ListChecks,
  },
];

const MOCKS = {
  record: RecordMock,
  transcribe: TranscribeMock,
  review: ReviewMock,
  track: TrackMock,
};

export default function PinnedPipeline() {
  const sectionRef = useRef(null);
  const progressBarRef = useRef(null);
  const stageTimerBarRef = useRef(null);
  const trackRef = useRef(null);
  const reduced = useReducedMotion();

  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [userPaused, setUserPaused] = useState(false);

  const shouldAutoPlay = inView && tabVisible && !userPaused;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useGSAP(
    () => {
      if (reduced || !sectionRef.current) return undefined;
      const cols = sectionRef.current.querySelectorAll("[data-pipeline-col]");
      gsap.fromTo(
        cols,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.68,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
      return undefined;
    },
    { scope: sectionRef, dependencies: [reduced] }
  );

  // Auto-advance one by one every 3s when visible and not paused
  useEffect(() => {
    if (!shouldAutoPlay) return undefined;
    const timerId = window.setInterval(() => {
      setActive((prev) => (prev + 1) % STEPS.length);
    }, STEP_DURATION_MS);
    return () => window.clearInterval(timerId);
  }, [shouldAutoPlay]);

  // Animate vertical track scroll + progress rails whenever active step changes
  useEffect(() => {
    const track = trackRef.current;
    const rail = progressBarRef.current;
    const bar = stageTimerBarRef.current;
    const targetScale = (active + 1) / STEPS.length;
    const startScale = active / STEPS.length;
    const tweens = [];

    if (track) {
      const slot = track.firstElementChild;
      const slotHeight = slot ? slot.getBoundingClientRect().height : 320;
      tweens.push(
        gsap.to(track, {
          y: -active * slotHeight,
          duration: reduced ? 0 : 0.55,
          ease: "power3.inOut",
        })
      );
    }

    if (shouldAutoPlay && !reduced) {
      if (rail) {
        tweens.push(
          gsap.fromTo(
            rail,
            { scaleY: Math.max(0.06, startScale) },
            { scaleY: targetScale, duration: STEP_DURATION_MS / 1000, ease: "none" }
          )
        );
      }
      if (bar) {
        tweens.push(
          gsap.fromTo(
            bar,
            { scaleX: 0 },
            { scaleX: 1, duration: STEP_DURATION_MS / 1000, ease: "none" }
          )
        );
      }
    } else {
      if (rail) gsap.set(rail, { scaleY: targetScale });
      if (bar) gsap.set(bar, { scaleX: 1 });
    }

    return () => {
      tweens.forEach((t) => t.kill());
    };
  }, [active, shouldAutoPlay, reduced]);

  const currentStep = STEPS[active];

  return (
    <section
      id="how"
      ref={sectionRef}
      className="relative scroll-mt-16 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-[1180px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,390px)_minmax(0,1fr)] lg:gap-14">
        <div data-pipeline-col>
          <div className="flex items-center justify-between gap-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              How it works
            </p>
            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-label={userPaused ? "Play step tour" : "Pause step tour"}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-medium text-slate-600 shadow-sm transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              {userPaused ? (
                <>
                  <Play className="h-3 w-3 text-primary" aria-hidden="true" />
                  <span>Paused · Resume</span>
                </>
              ) : (
                <>
                  <Pause className="h-3 w-3 text-primary" aria-hidden="true" />
                  <span>Auto-scrolling</span>
                </>
              )}
            </button>
          </div>

          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            From spoken word to tracked work
          </h2>

          <div className="relative mt-8 pl-5">
            <div className="absolute bottom-3 left-0 top-3 w-[2px] overflow-hidden rounded-full bg-slate-200">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-top rounded-full bg-primary"
              />
            </div>

            <ol className="space-y-2.5">
              {STEPS.map((step, i) => {
                const isActive = i === active;
                const Icon = step.icon;
                return (
                  <li key={step.key}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      className={`group flex min-h-[44px] w-full items-start gap-3.5 rounded-2xl px-3.5 py-3 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
                        isActive
                          ? "border border-slate-200 bg-white shadow-card"
                          : "hover:bg-white/70"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
                          isActive
                            ? "bg-primary text-white"
                            : "bg-slate-100 text-slate-500 group-hover:bg-white group-hover:text-slate-900"
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2">
                          <span
                            className={`text-lg font-semibold leading-tight transition-colors duration-200 sm:text-xl ${
                              isActive
                                ? "text-slate-900"
                                : "text-slate-500 group-hover:text-slate-800"
                            }`}
                          >
                            {step.label}
                          </span>
                          <span
                            className={`font-mono text-[11px] transition-colors duration-200 ${
                              isActive ? "text-primary" : "text-slate-400"
                            }`}
                          >
                            {step.num}
                          </span>
                        </span>
                        <span className="accordion-panel block" data-open={isActive}>
                          <span className="accordion-inner block">
                            <span
                              className={`mt-1.5 block text-[13px] leading-6 text-slate-600 transition-opacity duration-200 ${
                                isActive ? "opacity-100" : "opacity-0"
                              }`}
                            >
                              {step.line}
                            </span>
                          </span>
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Auto-scrolling 4-card vertical viewport */}
        <div
          data-pipeline-col
          onMouseMove={(e) => apply3DTilt(e, 3.2)}
          onMouseLeave={reset3DTilt}
          className="tilt-card sheen-card rounded-[28px] border border-slate-200 bg-white/90 p-4 shadow-glass backdrop-blur-md sm:p-6"
        >
          <div className="mb-3 flex items-center justify-between px-1">
            <div className="flex items-center gap-2.5">
              <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-700">
                {currentStep.num} / 04
              </span>
              <span className="text-[13px] font-medium text-slate-700">{currentStep.title}</span>
            </div>
            <div className="flex items-center gap-1.5">
              {STEPS.map((step, i) => (
                <button
                  key={step.key}
                  type="button"
                  aria-label={`Show ${step.label} step`}
                  onClick={() => setActive(i)}
                  className="flex h-6 items-center rounded-full px-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                >
                  <span
                    className={`block h-1.5 w-4 origin-center rounded-full transition-transform duration-250 ${
                      i === active
                        ? "scale-x-125 bg-primary"
                        : "scale-x-50 bg-slate-300 hover:bg-slate-400"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4 h-1 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              ref={stageTimerBarRef}
              className="h-full w-full origin-left rounded-full bg-primary/80"
            />
          </div>

          <div className="relative h-[420px] overflow-hidden rounded-[20px] sm:h-[320px]">
            <div ref={trackRef} className="flex flex-col will-change-transform">
              {STEPS.map((step, i) => {
                const Mock = MOCKS[step.key];
                const isCurrent = i === active;
                return (
                  <div
                    key={step.key}
                    className="flex h-[420px] shrink-0 items-center sm:h-[320px]"
                    aria-hidden={!isCurrent}
                  >
                    <Mock bare active={isCurrent} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
