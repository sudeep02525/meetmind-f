"use client";

// 1. external libraries
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  FolderKanban,
  ListTodo,
  Mic,
  ShieldAlert,
  UserCheck,
} from "lucide-react";

// 3. hooks
import useReducedMotion from "@/hooks/useReducedMotion";

// 6. utils
import { apply3DTilt, reset3DTilt } from "@/utils/tilt3d";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    id: "web",
    name: "Website Development · WEB",
    members: ["Riya (Member)", "Aman (Member)", "Sudeep (Manager)"],
    meeting: "Meeting 04 · Weekly Website Progress",
    tasks: ["Complete login page · Riya", "Start QA testing · Aman"],
    blockedNote: "Users outside Website Development cannot view this audio or receive its tasks.",
  },
  {
    id: "pay",
    name: "Billing & Payments · PAY",
    members: ["Neha (Manager)", "Riya (Member)", "Karan (Member)"],
    meeting: "Meeting 09 · Razorpay & Settlement Review",
    tasks: ["Verify webhook HMAC check · Riya", "Reconcile UPI payout logs · Karan"],
    blockedNote: "Scoped exclusively to Billing & Payments members plus Company Admins.",
  },
];

const PROCESSING_STEPS = [
  { key: "uploaded", label: "Uploaded", note: "Audio file & consent saved securely." },
  { key: "transcribing", label: "Transcribing", note: "Mixed-language speech & speakers detected." },
  { key: "analyzing", label: "Analyzing", note: "Summary, decisions & action items drafted." },
  { key: "draft_ready", label: "Review Required", note: "Manager checks owners, dates & evidence." },
  { key: "approved", label: "Approved", note: "Tasks assigned to board & official PDF ready." },
];

const GUARDRAILS = [
  {
    title: "Proposals stay pending, never forced",
    line: "“Maybe launch Friday” stays in Open Questions instead of becoming a false confirmed decision.",
    icon: AlertCircle,
  },
  {
    title: "No invented owners or deadlines",
    line: "If an owner or due date isn't clearly resolved against project members, it stays Unassigned for a human.",
    icon: UserCheck,
  },
  {
    title: "Cross-meeting references rejected",
    line: "Every cited timestamp is checked against that meeting's stored transcript — fabricated quotes are dropped.",
    icon: ShieldAlert,
  },
  {
    title: "Human review gate before tasks go live",
    line: "AI only creates drafts. Nothing appears on anyone's task board until an authorized manager clicks Approve.",
    icon: CheckCircle2,
  },
];

export default function ArchitectureAndSafetyBand() {
  const sectionRef = useRef(null);
  const reduced = useReducedMotion();
  const [projIdx, setProjIdx] = useState(0);
  const [statusIdx, setStatusIdx] = useState(3);

  const project = PROJECTS[projIdx];

  useGSAP(
    () => {
      if (reduced || !sectionRef.current) return undefined;
      const items = sectionRef.current.querySelectorAll("[data-arch-item]");
      if (!items.length) return undefined;

      gsap.fromTo(
        items,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: { trigger: sectionRef.current, start: "top 82%", once: true },
        }
      );
      return undefined;
    },
    { scope: sectionRef, dependencies: [reduced] }
  );

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className="mx-auto max-w-[1240px] scroll-mt-20 px-4 py-12 text-white sm:px-6 sm:py-24"
    >
      <div data-arch-item className="text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FDBA74]/90">
          Structured & Safe by Design
        </p>
        <h2 className="font-editorial mx-auto mt-3 max-w-[24ch] text-[28px] font-normal leading-[1.14] text-white sm:text-[44px] sm:leading-[1.12]">
          Project-scoped access and AI safety rules
        </h2>
        <p className="mx-auto mt-3 max-w-[58ch] text-[14px] leading-7 text-white/75 sm:text-[15px]">
          Meetings belong to specific projects, background jobs never freeze your browser, and strict
          validation prevents the AI from inventing facts or owners.
        </p>
      </div>

      {/* Top Grid: Company -> Project -> Meeting -> Task Scope + Processing Status Stepper */}
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {/* Left: Company -> Project -> Meeting Hierarchy */}
        <div
          data-arch-item
          onMouseMove={(e) => apply3DTilt(e, 3.5)}
          onMouseLeave={reset3DTilt}
          className="tilt-card sheen-card tm-glass-ocean rounded-[24px] p-5 sm:rounded-[28px] sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/15 pb-4">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-[#FDBA74]" />
              <span className="text-[13px] font-semibold">Nexcore Technologies Workspace</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PROJECTS.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setProjIdx(idx)}
                  className={`rounded-full px-3 py-1 text-[10px] font-semibold transition-all ${
                    idx === projIdx
                      ? "bg-[#E85D2F] text-white"
                      : "bg-white/10 text-white/75 hover:bg-white/20"
                  }`}
                >
                  {p.name.split(" · ")[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <div className="flex items-start gap-3 rounded-2xl border border-white/15 bg-slate-950/35 p-3.5">
              <FolderKanban className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
              <div>
                <p className="text-[12px] font-semibold text-white">{project.name}</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {project.members.map((m) => (
                    <span
                      key={m}
                      className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] text-white/85"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.07] p-3.5">
              <Mic className="h-4 w-4 shrink-0 text-[#FB923C]" />
              <span className="text-[12px] font-medium text-white">{project.meeting}</span>
            </div>

            <div className="rounded-2xl border border-teal-400/25 bg-white/[0.08] p-3.5">
              <div className="flex items-center gap-2 text-[11px] font-semibold text-teal-200">
                <ListTodo className="h-4 w-4" />
                Tasks stay inside this project
              </div>
              <div className="mt-2 space-y-1.5">
                {project.tasks.map((task) => (
                  <p key={task} className="text-[12px] text-white/90">
                    • {task}
                  </p>
                ))}
              </div>
              <p className="mt-2.5 text-[11px] text-white/60">{project.blockedNote}</p>
            </div>
          </div>
        </div>

        {/* Right: Asynchronous Processing Status Lifecycle + 4 AI Safety Guardrails */}
        <div
          data-arch-item
          className="flex flex-col justify-between gap-5"
        >
          {/* Status Lifecycle Stepper */}
          <div className="tm-glass-ocean rounded-[24px] p-5 sm:rounded-[28px] sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FDBA74]">
                Background Processing Lifecycle
              </p>
              <span className="text-[11px] text-white/60">Click any status</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {PROCESSING_STEPS.map((step, i) => {
                const active = i === statusIdx;
                const done = i < statusIdx;
                return (
                  <button
                    key={step.key}
                    type="button"
                    onClick={() => setStatusIdx(i)}
                    className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-all ${
                      active
                        ? "border-[#FB923C] bg-[#E85D2F] text-white shadow-sm"
                        : done
                        ? "border-teal-400/40 bg-teal-500/20 text-teal-200"
                        : "border-white/15 bg-white/10 text-white/70 hover:bg-white/15"
                    }`}
                  >
                    {i + 1}. {step.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-2xl border border-white/15 bg-slate-950/35 px-4 py-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white/50">
                Status: {PROCESSING_STEPS[statusIdx].label}
              </p>
              <p
                key={PROCESSING_STEPS[statusIdx].key}
                className="animate-fadeIn mt-1 text-[13px] text-white/90"
              >
                {PROCESSING_STEPS[statusIdx].note}
              </p>
            </div>
          </div>

          {/* 4 AI Safety Guardrails */}
          <div className="grid gap-3 sm:grid-cols-2">
            {GUARDRAILS.map((rule) => {
              const Icon = rule.icon;
              return (
                <div
                  key={rule.title}
                  onMouseMove={(e) => apply3DTilt(e, 4.5)}
                  onMouseLeave={reset3DTilt}
                  className="tilt-card sheen-card tm-glass-ocean rounded-2xl p-4"
                >
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 shrink-0 text-[#FDBA74]" />
                    <p className="text-[13px] font-semibold text-white">{rule.title}</p>
                  </div>
                  <p className="mt-1.5 text-[12px] leading-5 text-white/70">{rule.line}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
