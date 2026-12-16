"use client";

// 1. external libraries
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  CheckCircle2,
  FileText,
  Languages,
  ListChecks,
  Mic,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

// 3. hooks
import useReducedMotion from "@/hooks/useReducedMotion";

// 6. utils
import { apply3DTilt, reset3DTilt } from "@/utils/tilt3d";

gsap.registerPlugin(ScrollTrigger);

const SIM_CLIPS = [
  {
    id: "sprint",
    title: "Weekly Sprint Sync",
    project: "Website Development · WEB",
    lang: "hi-IN + en-IN",
    duration: "06:52",
    consent: "Consent confirmed for 4 speakers",
    segments: [
      { id: "s12", t: "03:02", speaker: "Speaker 1 · Riya", text: "Login page almost complete hai, Wednesday tak finish karegi." },
      { id: "s13", t: "03:11", speaker: "Speaker 2 · Aman", text: "Theek hai, uske baad main QA testing start karunga." },
      { id: "s14", t: "03:20", speaker: "Speaker 1 · Riya", text: "Friday launch abhi confirm nahi hai." },
    ],
    decision: "Riya completes the login flow by Wednesday before QA begins.",
    tasks: [
      { title: "Complete login page validation", owner: "Riya", due: "Wednesday", seg: "s12" },
      { title: "Run post-login QA checklist", owner: "Aman", due: "Thursday", seg: "s13" },
    ],
  },
  {
    id: "design",
    title: "Mobile Navigation Polish",
    project: "MeetMind Web · MMF",
    lang: "mr-IN + en-IN",
    duration: "04:18",
    consent: "Consent confirmed for 3 speakers",
    segments: [
      { id: "s04", t: "01:44", speaker: "Speaker 1 · Neha", text: "Nav bar desktop var perfect ahe, pan mobile drawer polish karaycha." },
      { id: "s05", t: "01:56", speaker: "Speaker 2 · Sudeep", text: "Ho, Thursday review chya aadhi update push kar." },
      { id: "s06", t: "02:09", speaker: "Speaker 1 · Neha", text: "Done, me aaj संध्याकाळी PR raise karte." },
    ],
    decision: "Polish mobile navigation drawer before Thursday's design sign-off.",
    tasks: [
      { title: "Polish mobile drawer spacing", owner: "Neha", due: "Today", seg: "s04" },
      { title: "Review responsive nav PR", owner: "Sudeep", due: "Thursday", seg: "s05" },
    ],
  },
  {
    id: "payments",
    title: "Checkout & Settlement Sync",
    project: "Billing Core · PAY",
    lang: "hi-IN + en-IN",
    duration: "09:15",
    consent: "Consent confirmed for 5 speakers",
    segments: [
      { id: "s21", t: "12:41", speaker: "Speaker 2 · Aman", text: "Payment module Razorpay pe hi rakhenge, UPI settlement fast hai." },
      { id: "s22", t: "13:04", speaker: "Speaker 1 · Riya", text: "Webhook signature check ke bina order paid mark nahi hoga." },
      { id: "s23", t: "13:19", speaker: "Speaker 3 · Sudeep", text: "Approved, security audit kal morning scheduled hai." },
    ],
    decision: "Retain Razorpay for UPI settlements and enforce webhook verification.",
    tasks: [
      { title: "Verify Razorpay webhook HMAC check", owner: "Riya", due: "Tomorrow", seg: "s22" },
      { title: "Complete settlement security audit", owner: "Sudeep", due: "Tomorrow", seg: "s23" },
    ],
  },
];

const PIPELINE_PHASES = [
  "Audio + consent uploaded",
  "Sarvam STT diarizing speakers",
  "Linking timestamps & drafting MoM",
  "Draft ready for manager approval",
];

const BAR_HEIGHTS = [16, 26, 38, 22, 34, 44, 28, 40, 20, 32, 42, 24, 36, 46, 26, 38, 18, 30, 40, 22];

export default function LiveSimulatorBand() {
  const sectionRef = useRef(null);
  const reduced = useReducedMotion();

  const [clipIdx, setClipIdx] = useState(0);
  const [phaseIdx, setPhaseIdx] = useState(3);
  const [running, setRunning] = useState(false);
  const [activeTab, setActiveTab] = useState("mom");
  const [approved, setApproved] = useState(false);

  const clip = SIM_CLIPS[clipIdx];

  useGSAP(
    () => {
      if (reduced || !sectionRef.current) return undefined;
      gsap.fromTo(
        sectionRef.current.querySelector("[data-sim-shell]"),
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: { trigger: sectionRef.current, start: "top 82%", once: true },
        }
      );
      return undefined;
    },
    { scope: sectionRef, dependencies: [reduced] }
  );

  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setInterval(() => {
      setPhaseIdx((prev) => {
        if (prev >= PIPELINE_PHASES.length - 1) {
          setRunning(false);
          setActiveTab("mom");
          return prev;
        }
        const next = prev + 1;
        if (next === 1) setActiveTab("transcript");
        if (next === 3) setActiveTab("mom");
        return next;
      });
    }, 850);
    return () => window.clearInterval(timer);
  }, [running]);

  const startSimulation = () => {
    setApproved(false);
    setPhaseIdx(0);
    setActiveTab("transcript");
    setRunning(true);
  };

  const selectClip = (idx) => {
    setClipIdx(idx);
    setApproved(false);
    setPhaseIdx(3);
    setRunning(false);
  };

  return (
    <section
      id="simulator"
      ref={sectionRef}
      className="mx-auto max-w-[1200px] scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20 lg:py-24"
    >
      <div
        data-sim-shell
        onMouseMove={(e) => apply3DTilt(e, 2.2)}
        onMouseLeave={reset3DTilt}
        className="tilt-card sheen-card glass overflow-hidden rounded-[28px] p-5 sm:rounded-[32px] sm:p-8 lg:p-10"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line/80 pb-6">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-dark">
              <Sparkles className="h-3.5 w-3.5" /> Interactive pipeline simulator
            </p>
            <h2 className="mt-2 font-display text-[28px] font-semibold tracking-tight text-slateink sm:text-[36px]">
              Watch spoken audio become an approved task board
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {SIM_CLIPS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectClip(idx)}
                className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-all ${
                  idx === clipIdx
                    ? "bg-slateink text-white shadow-sm"
                    : "bg-white/90 text-slateink/70 hover:bg-white hover:text-slateink"
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8">
          {/* Left: Audio clip + live stage tracker */}
          <div className="flex flex-col justify-between space-y-5 rounded-[22px] border border-line bg-white/90 p-5 shadow-card">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-2.5 py-1 text-[11px] font-semibold text-brand-dark">
                  <Mic className="h-3 w-3" /> {clip.project}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-evidence">
                  <Languages className="h-3.5 w-3.5" /> {clip.lang}
                </span>
              </div>

              {/* Animated voice waveform */}
              <div className="mt-4 flex h-24 items-center justify-center gap-1.5 rounded-2xl bg-slate-900 px-4">
                {BAR_HEIGHTS.map((h, i) => (
                  <span
                    key={i}
                    style={{
                      height: `${h}px`,
                      animationDelay: `${i * 55}ms`,
                    }}
                    className={`w-[3px] rounded-full bg-gradient-to-t from-brand to-evidence ${
                      running && !reduced ? "wave-bar" : "opacity-75"
                    }`}
                  />
                ))}
              </div>

              <div className="mt-3 flex items-center justify-between text-[11px] text-muted">
                <span className="inline-flex items-center gap-1 text-evidence">
                  <ShieldCheck className="h-3.5 w-3.5" /> {clip.consent}
                </span>
                <span className="font-mono">{clip.duration}</span>
              </div>

              {/* Stage steps */}
              <ol className="mt-5 space-y-2">
                {PIPELINE_PHASES.map((label, i) => {
                  const done = i <= phaseIdx;
                  const current = i === phaseIdx && running;
                  return (
                    <li
                      key={label}
                      className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-[12px] transition-colors ${
                        done
                          ? "bg-cream/90 font-medium text-slateink"
                          : "text-slateink/40"
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                          current
                            ? "animate-pulse bg-brand text-white"
                            : done
                            ? "bg-evidence text-white"
                            : "bg-slate-200 text-slate-500"
                        }`}
                      >
                        {done && !current ? "✓" : i + 1}
                      </span>
                      {label}
                    </li>
                  );
                })}
              </ol>
            </div>

            <button
              type="button"
              onClick={startSimulation}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand px-5 text-[13px] font-semibold text-white shadow-pill transition-all hover:bg-brand-dark active:scale-[0.98]"
            >
              {running ? (
                <>
                  <RotateCcw className="h-3.5 w-3.5 animate-spin" />
                  Simulating pipeline…
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Replay full extraction pipeline
                </>
              )}
            </button>
          </div>

          {/* Right: Synchronized Transcript / Draft MoM / Task Board */}
          <div className="flex flex-col rounded-[22px] border border-line bg-white/95 p-5 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
              <div className="flex gap-1.5">
                {[
                  { id: "transcript", label: "Transcript", icon: FileText },
                  { id: "mom", label: "Draft MoM", icon: Sparkles },
                  { id: "board", label: "Task Board", icon: ListChecks },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isTab = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold transition-all ${
                        isTab
                          ? "bg-brand text-white shadow-sm"
                          : "bg-cream/80 text-slateink/70 hover:bg-cream hover:text-slateink"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                  approved
                    ? "bg-success/10 text-success"
                    : "bg-warning/10 text-warning"
                }`}
              >
                {approved ? "Approved · Official MoM" : "draft_ready"}
              </span>
            </div>

            <div className="mt-4 flex-1 space-y-3">
              {activeTab === "transcript" &&
                clip.segments.map((seg) => (
                  <div
                    key={seg.id}
                    className="animate-fadeIn flex gap-3 rounded-2xl border border-line/80 bg-cream/40 p-3"
                  >
                    <span className="font-mono text-[11px] font-semibold text-evidence">{seg.t}</span>
                    <div>
                      <p className="text-[11px] font-semibold text-brand-dark">{seg.speaker}</p>
                      <p className="mt-0.5 text-[13px] leading-6 text-slateink/85">{seg.text}</p>
                    </div>
                  </div>
                ))}

              {activeTab === "mom" && (
                <div className="animate-fadeIn space-y-3">
                  <div className="rounded-2xl border border-line bg-cream/50 p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                        Confirmed Decision
                      </span>
                      <span className="rounded-full bg-[#E8F6F3] px-2 py-0.5 font-mono text-[10px] font-semibold text-evidence">
                        Evidence: {clip.segments[0].id} · {clip.segments[0].t}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[14px] font-semibold text-slateink">{clip.decision}</p>
                    <p className="mt-1 text-[12px] italic text-slateink/65">
                      &ldquo;{clip.segments[0].text}&rdquo;
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                      Action Items ({clip.tasks.length})
                    </p>
                    {clip.tasks.map((task) => (
                      <div
                        key={task.title}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-line px-3.5 py-2.5"
                      >
                        <div>
                          <p className="text-[13px] font-medium text-slateink">{task.title}</p>
                          <p className="text-[11px] text-muted">
                            Owner: {task.owner} · Due {task.due}
                          </p>
                        </div>
                        <span className="rounded-full bg-[#E8F6F3] px-2 py-0.5 font-mono text-[10px] font-semibold text-evidence">
                          {task.seg}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "board" && (
                <div className="animate-fadeIn space-y-2.5">
                  {!approved ? (
                    <div className="rounded-2xl border border-dashed border-warning/50 bg-warning/5 p-5 text-center">
                      <p className="text-[13px] font-semibold text-slateink">
                        Waiting for Project Manager Approval
                      </p>
                      <p className="mt-1 text-[12px] text-slateink/65">
                        Tasks stay off the board until a human reviews owners and due dates.
                      </p>
                    </div>
                  ) : (
                    clip.tasks.map((task) => (
                      <div
                        key={task.title}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-evidence/30 bg-[#E8F6F3]/40 p-3.5"
                      >
                        <div>
                          <p className="text-[13px] font-semibold text-slateink">{task.title}</p>
                          <p className="mt-0.5 text-[11px] text-muted">
                            Assigned to {task.owner} · Due {task.due}
                          </p>
                        </div>
                        <span className="rounded-full bg-success/10 px-2.5 py-1 text-[10px] font-semibold text-success">
                          To do · Tracked
                        </span>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <span className="text-[11px] text-muted">
                {approved
                  ? "Idempotent approval complete · MoM PDF stamped Approved"
                  : "Step 3: Review draft and click Approve"}
              </span>
              <button
                type="button"
                onClick={() => {
                  setApproved((prev) => {
                    const next = !prev;
                    if (next) setActiveTab("board");
                    return next;
                  });
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-semibold transition-all active:scale-[0.97] ${
                  approved
                    ? "bg-cream text-slateink hover:bg-slate-200"
                    : "bg-evidence text-white shadow-sm hover:bg-evidence-dark"
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {approved ? "Revert to draft" : "Approve & push to board"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
