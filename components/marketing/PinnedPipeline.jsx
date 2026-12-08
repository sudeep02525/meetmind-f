"use client";

// 1. external libraries
import { useEffect, useRef, useState } from "react";
import { FileCheck, Languages, ListChecks, Mic } from "lucide-react";

// 2. components
import { RecordMock, ReviewMock, TrackMock, TranscribeMock } from "@/components/marketing/PipelineMocks";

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
  const lockUntilRef = useRef(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const scrollable = rect.height - window.innerHeight;
        if (scrollable <= 0) return;
        const progress = Math.min(1, Math.max(0, -rect.top / scrollable));

        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleY(${Math.max(0.08, progress)})`;
        }

        if (Date.now() < lockUntilRef.current) return;
        const next = Math.min(STEPS.length - 1, Math.floor(progress * STEPS.length));
        setActive((current) => (current === next ? current : next));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const jumpToStep = (index) => {
    setActive(index);
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const scrollable = rect.height - window.innerHeight;
    if (scrollable <= 0) return;
    lockUntilRef.current = Date.now() + 700;
    const sectionTop = rect.top + window.scrollY;
    const targetTop = sectionTop + ((index + 0.15) / STEPS.length) * scrollable;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  const currentStep = STEPS[active];

  return (
    <section id="how" className="relative scroll-mt-16">
      {/* desktop: tall sticky track so each step stays visible long enough while scrolling */}
      <div ref={sectionRef} className="hidden lg:block lg:h-[360vh]">
        <div className="sticky top-0 flex h-screen items-center">
          <div className="mx-auto grid w-full max-w-[1180px] grid-cols-[minmax(0,390px)_minmax(0,1fr)] items-center gap-14 px-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slateink/55">
                How it works
              </p>
              <h2 className="mt-3 font-display text-[42px] leading-[1.14] text-slateink">
                From spoken word to tracked work
              </h2>

              <div className="relative mt-9 pl-5">
                {/* vertical continuous progress rail */}
                <div className="absolute bottom-3 left-0 top-3 w-[2px] overflow-hidden rounded-full bg-slateink/10">
                  <div
                    ref={progressBarRef}
                    className="h-full w-full origin-top rounded-full bg-brand transition-transform duration-120"
                  />
                </div>

                <ol className="space-y-3">
                  {STEPS.map((step, i) => {
                    const isActive = i === active;
                    const Icon = step.icon;
                    return (
                      <li key={step.key}>
                        <button
                          type="button"
                          onClick={() => jumpToStep(i)}
                          className={`group flex w-full items-start gap-3.5 rounded-2xl px-3.5 py-3 text-left transition-all duration-320 ${
                            isActive
                              ? "bg-white/80 shadow-card ring-1 ring-white"
                              : "hover:bg-white/45"
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-320 ${
                              isActive
                                ? "bg-brand text-white"
                                : "bg-white/75 text-slateink/50 group-hover:bg-white group-hover:text-slateink"
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center justify-between gap-2">
                              <span
                                className={`font-display text-[25px] leading-[1.2] transition-colors duration-320 ${
                                  isActive
                                    ? "text-slateink"
                                    : "text-slateink/45 group-hover:text-slateink/75"
                                }`}
                              >
                                {step.label}
                              </span>
                              <span
                                className={`font-mono text-[11px] transition-colors duration-320 ${
                                  isActive ? "text-brand-dark" : "text-slateink/30"
                                }`}
                              >
                                {step.num}
                              </span>
                            </span>
                            <span className="accordion-panel block" data-open={isActive}>
                              <span className="accordion-inner block">
                                <span
                                  className={`mt-1.5 block text-[13px] leading-6 text-slateink/75 transition-opacity duration-320 ${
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

            {/* stationary glass stage with step indicator header and smooth card glide */}
            <div className="glass rounded-[32px] p-5 sm:p-7">
              <div className="mb-4 flex items-center justify-between px-1">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-full bg-white/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-slateink/70">
                    {currentStep.num} / 04
                  </span>
                  <span className="text-[13px] font-medium text-slateink/75">{currentStep.title}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  {STEPS.map((step, i) => (
                    <button
                      key={step.key}
                      type="button"
                      aria-label={`Show ${step.label} step`}
                      onClick={() => jumpToStep(i)}
                      className={`h-1.5 rounded-full transition-all duration-320 ${
                        i === active ? "w-6 bg-brand" : "w-1.5 bg-slateink/20 hover:bg-slateink/40"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="relative h-[300px] overflow-hidden rounded-[22px]">
                {STEPS.map((step, i) => {
                  const Mock = MOCKS[step.key];
                  const stateClass =
                    i === active
                      ? "translate-y-0 scale-100 opacity-100"
                      : i < active
                        ? "pointer-events-none -translate-y-8 scale-[0.98] opacity-0"
                        : "pointer-events-none translate-y-8 scale-[0.98] opacity-0";

                  return (
                    <div
                      key={step.key}
                      className={`pipeline-stage absolute inset-0 flex items-center ${stateClass}`}
                      aria-hidden={i !== active}
                    >
                      <Mock bare />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* mobile & tablet: clean stacked cards on phone, 2-col grid on tablet */}
      <div className="px-4 py-14 sm:px-6 sm:py-20 lg:hidden">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slateink/55">How it works</p>
          <h2 className="mt-2 font-display text-[32px] leading-[1.16] text-slateink sm:text-[38px]">
            From spoken word to tracked work
          </h2>
        </div>
        <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-2 md:gap-7">
          {STEPS.map((step) => {
            const Mock = MOCKS[step.key];
            const Icon = step.icon;
            return (
              <div key={step.key} className="space-y-3.5">
                <div className="flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <p className="font-display text-[24px] leading-[1.2] text-slateink">{step.title}</p>
                  </div>
                  <span className="font-mono text-[11px] text-slateink/40">{step.num}</span>
                </div>
                <p className="text-[14px] leading-6 text-slateink/75">{step.line}</p>
                <Mock />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
