"use client";

// 1. external libraries
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  CheckCircle2,
  ClipboardCheck,
  FileCheck,
  Mic,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  Volume2,
} from "lucide-react";

// 3. hooks
import useReducedMotion from "@/hooks/useReducedMotion";

// 6. utils
import { apply3DTilt, reset3DTilt } from "@/utils/tilt3d";

gsap.registerPlugin(ScrollTrigger);

const PREVIEW_SCENARIOS = [
  {
    id: "sprint",
    label: "Sprint Sync",
    project: "Website Development · WEB",
    meta: "6m 52s · hi-IN / en-IN",
    summary:
      "The team reviewed login page progress, QA timing, and launch readiness. Riya finishes login by Wednesday; Aman starts testing right after.",
    speakers: "Riya · Aman · Neha · Sudeep",
    rows: [
      {
        t: "03:02",
        pct: 44,
        speaker: "Speaker 1 · Riya",
        text: "Login page almost complete hai, Riya Wednesday tak finish karegi.",
        claim: "Riya completes the login page by Wednesday",
      },
      {
        t: "03:11",
        pct: 66,
        speaker: "Speaker 2 · Aman",
        text: "Theek hai, uske baad main testing start karunga.",
        claim: "Aman starts QA testing right after login sign-off",
      },
      {
        t: "03:20",
        pct: 84,
        speaker: "Speaker 1 · Riya",
        text: "Friday launch confirm nahi hai.",
        claim: "Friday launch stays pending until QA finishes",
      },
    ],
  },
  {
    id: "design",
    label: "Design Review",
    project: "MeetMind Web · MMF",
    meta: "4m 18s · mr-IN / en-IN",
    summary:
      "Desktop nav approved; mobile drawer padding gets tightened before Thursday review. Updated PR lands tonight.",
    speakers: "Neha · Sudeep · Riya",
    rows: [
      {
        t: "01:44",
        pct: 38,
        speaker: "Speaker 1 · Neha",
        text: "Nav bar desktop var perfect ahe, pan mobile drawer polish karaycha.",
        claim: "Neha polishes mobile navigation spacing",
      },
      {
        t: "01:56",
        pct: 64,
        speaker: "Speaker 2 · Sudeep",
        text: "Ho, Thursday review chya aadhi update push kar.",
        claim: "Review updated mobile menu before Thursday",
      },
      {
        t: "02:09",
        pct: 88,
        speaker: "Speaker 1 · Neha",
        text: "Done, me aaj sandhyakali PR raise karte.",
        claim: "Neha opens PR tonight for final QA",
      },
    ],
  },
  {
    id: "payments",
    label: "Payments Call",
    project: "Billing Core · PAY",
    meta: "9m 15s · hi-IN / en-IN",
    summary:
      "Team confirmed Razorpay stays as primary UPI rail. Webhook signature verification must pass before status flips to paid.",
    speakers: "Aman · Riya · Sudeep",
    rows: [
      {
        t: "12:41",
        pct: 52,
        speaker: "Speaker 2 · Aman",
        text: "Payment module Razorpay pe hi rakhenge, UPI settlement fast hai.",
        claim: "Keep Razorpay as primary UPI settlement rail",
      },
      {
        t: "13:04",
        pct: 74,
        speaker: "Speaker 1 · Riya",
        text: "Webhook signature check ke bina order paid mark nahi hoga.",
        claim: "Enforce Razorpay HMAC check on webhook",
      },
      {
        t: "13:19",
        pct: 91,
        speaker: "Speaker 3 · Sudeep",
        text: "Approved, security audit kal morning scheduled hai.",
        claim: "Settlement security audit scheduled tomorrow",
      },
    ],
  },
];

export function WorkspacePreviewMock() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [pinnedByUser, setPinnedByUser] = useState(false);
  const reduced = useReducedMotion();

  const scenario = PREVIEW_SCENARIOS[scenarioIdx];

  useEffect(() => {
    if (reduced || pinnedByUser) return undefined;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % scenario.rows.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [reduced, pinnedByUser, scenario.rows.length]);

  const current = scenario.rows[activeIdx] || scenario.rows[0];

  return (
    <div
      onMouseMove={(e) => apply3DTilt(e, 3.8)}
      onMouseLeave={reset3DTilt}
      className="tilt-card sheen-card glass rounded-[24px] p-2.5 sm:rounded-[32px] sm:p-4"
    >
      <div className="overflow-hidden rounded-[18px] bg-white shadow-card sm:rounded-[24px]">
        {/* window bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-cream/70 px-3.5 py-2.5 sm:px-4">
          <div className="flex min-w-0 items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#F0A58A]" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#F3D08A]" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#A9D8B6]" />
            <span className="ml-2 truncate text-[11px] font-medium text-muted">
              {scenario.project}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1">
            {PREVIEW_SCENARIOS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setScenarioIdx(idx);
                  setActiveIdx(0);
                  setPinnedByUser(false);
                }}
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold transition-all ${
                  idx === scenarioIdx
                    ? "bg-brand text-white shadow-sm"
                    : "bg-white text-slateink/70 hover:text-slateink"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-0 md:grid-cols-[1.15fr_1fr]">
          {/* left: minutes */}
          <div className="space-y-3 p-4 sm:p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-semibold text-brand-dark">
                {scenario.project.split(" · ")[1] || "WEB"}
              </span>
              <span className="rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-semibold text-success">
                Approved
              </span>
              <span className="text-[11px] text-muted">{scenario.meta}</span>
            </div>

            <p key={scenario.id} className="animate-fadeIn text-[13px] leading-6 text-slateink">
              {scenario.summary}
            </p>

            <div className="rounded-2xl border border-line bg-white p-3 transition-all duration-200">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Linked Evidence Claim
                </p>
                <span className="font-mono text-[10px] text-evidence">{current.speaker}</span>
              </div>
              <p key={current.claim} className="animate-fadeIn mt-1 text-[13px] font-medium text-slateink">
                {current.claim}
              </p>

              {/* interactive audio scrubber bar */}
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setPinnedByUser(true);
                    setActiveIdx((prev) => (prev + 1) % scenario.rows.length);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F6F3] px-2.5 py-1 text-[11px] font-semibold text-evidence transition-transform hover:scale-[1.03] active:scale-[0.97]"
                >
                  <Play className="h-3 w-3 fill-current" /> {current.t}
                </button>
                <div className="relative h-1.5 min-w-[110px] flex-1 overflow-hidden rounded-full bg-slate-100">
                  <div
                    style={{ width: `${current.pct}%` }}
                    className="h-full rounded-full bg-gradient-to-r from-brand to-evidence transition-all duration-500 ease-enter"
                  />
                </div>
                <span className="flex items-center gap-1 text-[10px] font-medium text-muted">
                  <Volume2 className="h-3 w-3 text-evidence" /> Play
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-2xl bg-cream/80 px-3 py-2">
              <div className="flex items-center gap-2">
                <Users className="h-3.5 w-3.5 text-slateink/50" />
                <span className="text-[11px] text-muted">{scenario.speakers}</span>
              </div>
              <span className="text-[10px] font-medium text-brand-dark">Diarized</span>
            </div>
          </div>

          {/* right: clickable transcript */}
          <div className="space-y-2 border-t border-line bg-cream/40 p-4 sm:p-5 md:border-l md:border-t-0">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">Transcript</p>
              <span className="text-[10px] text-muted">Click a line to seek</span>
            </div>
            {scenario.rows.map((row, index) => {
              const isHot = index === activeIdx;
              return (
                <button
                  key={`${scenario.id}-${row.t}`}
                  type="button"
                  onClick={() => {
                    setPinnedByUser(true);
                    setActiveIdx(index);
                  }}
                  className={`flex w-full gap-2.5 rounded-xl px-2.5 py-2 text-left transition-all duration-200 ${
                    isHot
                      ? "bg-white shadow-sm ring-1 ring-evidence/40"
                      : "bg-white/60 hover:bg-white/90"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] ${
                      isHot ? "font-semibold text-evidence" : "text-muted"
                    }`}
                  >
                    {row.t}
                  </span>
                  <div className="min-w-0">
                    <span className="mr-1.5 text-[10px] font-semibold text-evidence">
                      {row.speaker.split(" · ")[0]}
                    </span>
                    <span className="text-[12px] leading-5 text-slateink/85">{row.text}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

const FEATURES = [
  {
    key: "evidence",
    eyebrow: "Evidence",
    title: "Every claim points at the second it was said",
    line: "A decision is not a paragraph the AI wrote. It is a quote, a speaker and a timestamp. Click it and the recording jumps to that moment.",
    icon: FileCheck,
    points: [
      "Quote taken from the stored transcript",
      "Unknown references are dropped, never invented",
      "One click from minutes to audio",
    ],
  },
  {
    key: "tasks",
    eyebrow: "Meeting to task",
    title: "Nothing becomes a task until a human approves it",
    line: "The AI drafts. A manager confirms, fixes the owner, sets the due date. Only then does work appear on the board.",
    icon: CheckCircle2,
    points: [
      "Owners resolved against real project members",
      "Unclear items stay pending, with a reason",
      "Approval is idempotent, never duplicates",
    ],
  },
  {
    key: "memory",
    eyebrow: "Project memory",
    title: "Ask what the team decided three meetings ago",
    line: "Meetings, decisions and tasks are searchable inside the project, so the answer to \u201cwhy did we build it this way?\u201d is one query away.",
    icon: Search,
    points: [
      "Search across approved minutes",
      "Decisions linked to their meeting",
      "No more scrolling through recordings",
    ],
  },
];

const EVIDENCE_MOMENTS = [
  {
    id: "12:41",
    pct: 58,
    claim: "Payment module stays on Razorpay",
    speaker: "Speaker 2 · Aman",
    quote: "Payment module Razorpay pe hi rakhenge, UPI settlement easy hai.",
  },
  {
    id: "14:08",
    pct: 79,
    claim: "Webhook verification runs before order status update",
    speaker: "Speaker 1 · Riya",
    quote: "Signature check ke bina status paid mark nahi hoga.",
  },
];

const MEMORY_PRESETS = [
  {
    query: "payments",
    hits: [
      { title: "Payments Review", meta: "Decision · Razorpay stays", when: "2 meetings ago" },
      { title: "Weekly Website Progress", meta: "Task · Settlement docs", when: "last week" },
    ],
  },
  {
    query: "login page",
    hits: [
      { title: "Weekly Website Progress", meta: "Decision · Riya finishes by Wednesday", when: "today" },
      { title: "Frontend Standup", meta: "Task · QA testing follows sign-off", when: "3 days ago" },
    ],
  },
  {
    query: "launch date",
    hits: [
      { title: "Weekly Website Progress", meta: "Open question · Friday launch unconfirmed", when: "today" },
      { title: "Release Readiness", meta: "Decision · Hold deploy until QA pass", when: "4 days ago" },
    ],
  },
];

function EvidenceInteractiveCard() {
  const [idx, setIdx] = useState(0);
  const current = EVIDENCE_MOMENTS[idx];

  return (
    <div className="space-y-3 rounded-[20px] bg-white/95 p-4 shadow-card">
      <div className="flex flex-wrap gap-1.5">
        {EVIDENCE_MOMENTS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIdx(i)}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all ${
              i === idx
                ? "bg-evidence text-white shadow-sm"
                : "bg-[#E8F6F3] text-evidence hover:bg-evidence/15"
            }`}
          >
            <Play className="h-2.5 w-2.5 fill-current" /> {item.id}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-line p-3">
        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">Decision</p>
        <p key={current.claim} className="animate-fadeIn mt-1 text-[13px] font-medium text-slateink">
          {current.claim}
        </p>
        <div className="mt-2.5 flex items-center gap-2">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
            <div
              style={{ width: `${current.pct}%` }}
              className="h-full rounded-full bg-evidence transition-all duration-500 ease-enter"
            />
          </div>
          <span className="font-mono text-[10px] text-evidence">{current.id}</span>
        </div>
      </div>

      <div className="flex gap-2.5 rounded-2xl bg-cream/85 px-3 py-2.5 ring-1 ring-evidence/20">
        <span className="font-mono text-[10px] font-semibold text-evidence">{current.id}</span>
        <span key={current.quote} className="animate-fadeIn text-[12px] leading-5 text-slateink/85">
          <strong className="font-semibold text-slateink">{current.speaker}:</strong>{" "}
          <em>{current.quote}</em>
        </span>
      </div>
    </div>
  );
}

function TasksInteractiveCard() {
  const [approved, setApproved] = useState(false);

  return (
    <div className="space-y-3 rounded-[20px] bg-white/95 p-4 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-line p-3">
        <div>
          <p className="text-[13px] font-medium text-slateink">Complete the login page</p>
          <p className="mt-0.5 text-[11px] text-muted">Owner: Riya · Due Wednesday</p>
        </div>
        <span
          className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold transition-colors ${
            approved ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
          }`}
        >
          {approved ? "Approved · Assigned" : "Awaiting approval"}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-cream/70 p-3">
        <p className="text-[12px] text-slateink/80">Start testing after login</p>
        <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold text-muted">
          {approved ? "Owner: Aman" : "No owner yet"}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className={`flex items-center gap-2 rounded-2xl px-3 py-2 text-[11px] font-medium transition-colors ${
            approved ? "bg-[#E8F6F3] text-evidence" : "bg-brand-soft text-brand-dark"
          }`}
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          {approved ? "Approved · 2 tasks created" : "Human manager sign-off required"}
        </div>

        <button
          type="button"
          onClick={() => setApproved((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-sm transition-all hover:bg-brand-dark active:scale-[0.97]"
        >
          <Sparkles className="h-3 w-3" />
          {approved ? "Reset draft" : "Approve & create"}
        </button>
      </div>
    </div>
  );
}

function MemoryInteractiveCard() {
  const [presetIdx, setPresetIdx] = useState(0);
  const activePreset = MEMORY_PRESETS[presetIdx];

  return (
    <div className="space-y-3 rounded-[20px] bg-white/95 p-4 shadow-card">
      <div className="flex items-center gap-2 rounded-full border border-line bg-white px-3 py-2">
        <Search className="h-3.5 w-3.5 text-brand" />
        <span key={activePreset.query} className="animate-fadeIn text-[12px] font-medium text-slateink">
          what did we decide about {activePreset.query}?
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {MEMORY_PRESETS.map((preset, i) => (
          <button
            key={preset.query}
            type="button"
            onClick={() => setPresetIdx(i)}
            className={`rounded-full px-2.5 py-1 text-[10px] font-semibold transition-colors ${
              i === presetIdx
                ? "bg-brand text-white"
                : "bg-cream text-slateink/70 hover:bg-brand-soft hover:text-brand-dark"
            }`}
          >
            {preset.query}
          </button>
        ))}
      </div>

      {activePreset.hits.map((hit) => (
        <div key={`${activePreset.query}-${hit.title}`} className="animate-fadeIn rounded-2xl border border-line p-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[12px] font-medium text-slateink">{hit.title}</p>
            <span className="text-[10px] text-muted">{hit.when}</span>
          </div>
          <p className="mt-1 text-[11px] text-slateink/65">{hit.meta}</p>
        </div>
      ))}
    </div>
  );
}

export function AlternatingFeatures() {
  const sectionRef = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !sectionRef.current) return undefined;
      const blocks = sectionRef.current.querySelectorAll("[data-feature-block]");
      blocks.forEach((block) => {
        gsap.fromTo(
          block,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.68,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: block,
              start: "top 84%",
              once: true,
            },
          }
        );
      });
      return undefined;
    },
    { scope: sectionRef, dependencies: [reduced] }
  );

  return (
    <section
      id="features"
      ref={sectionRef}
      className="mx-auto max-w-[1180px] scroll-mt-20 space-y-16 px-4 py-16 sm:space-y-24 sm:px-6 sm:py-24 lg:space-y-28 lg:py-28"
    >
      <div className="max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slateink/50">Features</p>
        <h2 className="mt-3 font-display text-[32px] font-semibold tracking-tight leading-[1.14] text-slateink sm:text-[40px] lg:text-[48px]">
          Built so a meeting cannot quietly disappear
        </h2>
      </div>

      {FEATURES.map((feature, index) => {
        const Icon = feature.icon;
        const flipped = index % 2 === 1;
        return (
          <div
            key={feature.key}
            data-feature-block
            className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
              flipped ? "lg:[&>*:first-child]:order-2" : ""
            }`}
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-slateink/70 shadow-sm">
                <Icon className="h-3.5 w-3.5 text-brand" /> {feature.eyebrow}
              </span>
              <h3 className="mt-4 font-display text-[26px] font-semibold tracking-tight leading-[1.18] text-slateink sm:text-[32px] lg:text-[34px]">
                {feature.title}
              </h3>
              <p className="mt-4 max-w-[52ch] text-[15px] leading-7 text-slateink/70">{feature.line}</p>
              <ul className="mt-6 space-y-2.5">
                {feature.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-[13px] text-slateink/75">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-evidence" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div
              onMouseMove={(e) => apply3DTilt(e, 5)}
              onMouseLeave={reset3DTilt}
              className="tilt-card sheen-card glass rounded-[28px] p-4"
            >
              {feature.key === "evidence" && <EvidenceInteractiveCard />}
              {feature.key === "tasks" && <TasksInteractiveCard />}
              {feature.key === "memory" && <MemoryInteractiveCard />}
            </div>
          </div>
        );
      })}
    </section>
  );
}

const ROLES = [
  {
    name: "Company Admin",
    badge: "Governance",
    icon: ShieldCheck,
    line: "Creates the workspace, projects and people. Sees every meeting and every task across the company.",
    caps: ["Manage company team", "Full cross-project visibility", "Create & archive projects"],
  },
  {
    name: "Project Manager",
    badge: "Approval",
    icon: ClipboardCheck,
    line: "Reviews and approves the minutes for their project, assigns owners and due dates, follows up on what is late.",
    caps: ["Approve draft minutes", "Assign owners & due dates", "Map speakers & export PDF"],
  },
  {
    name: "Team Member",
    badge: "Execution",
    icon: Mic,
    line: "Records the meeting, reads the approved minutes, checks the evidence and moves their own tasks forward.",
    caps: ["Upload & record meetings", "Inspect timestamp quotes", "Update assigned task status"],
  },
];

export function RoleStrip() {
  const stripRef = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !stripRef.current) return undefined;
      const cards = stripRef.current.querySelectorAll("[data-role-card]");
      gsap.fromTo(
        cards,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: stripRef.current,
            start: "top 84%",
            once: true,
          },
        }
      );
      return undefined;
    },
    { scope: stripRef, dependencies: [reduced] }
  );

  return (
    <section ref={stripRef} className="mx-auto max-w-[1180px] px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
      <h2 className="max-w-xl font-display text-[30px] font-semibold tracking-tight leading-[1.16] text-slateink sm:text-[34px]">
        One workspace, three levels of responsibility
      </h2>
      <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 md:grid-cols-3">
        {ROLES.map((role) => {
          const Icon = role.icon;
          return (
            <div
              key={role.name}
              data-role-card
              onMouseMove={(e) => apply3DTilt(e, 6)}
              onMouseLeave={reset3DTilt}
              className="tilt-card sheen-card glass group flex flex-col justify-between rounded-[24px] p-5 sm:rounded-[26px] lg:p-6"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-soft text-brand transition-transform duration-200 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-cream px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                    {role.badge}
                  </span>
                </div>
                <p className="font-display text-[22px] font-semibold leading-[1.24] text-slateink lg:text-[24px]">
                  {role.name}
                </p>
                <p className="mt-2.5 text-[13px] leading-6 text-slateink/70 sm:mt-3">{role.line}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line/70 pt-4">
                {role.caps.map((cap) => (
                  <span
                    key={cap}
                    className="rounded-full bg-cream/90 px-2.5 py-1 text-[10px] font-medium text-slateink/75"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
