"use client";

// 1. external libraries
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ClipboardCheck, Mic, ShieldCheck } from "lucide-react";

// 3. hooks
import useReducedMotion from "@/hooks/useReducedMotion";

// 6. utils
import { apply3DTilt, reset3DTilt } from "@/utils/tilt3d";

gsap.registerPlugin(ScrollTrigger);

const CAPABILITIES = [
  { label: "Hindi + English", dot: "bg-[#FB923C]" },
  { label: "Marathi + English", dot: "bg-[#2DD4BF]" },
  { label: "Live Mic & Audio Upload", dot: "bg-[#38BDF8]" },
  { label: "Speaker Names", dot: "bg-[#FB923C]" },
  { label: "Audio Timestamps", dot: "bg-[#2DD4BF]" },
  { label: "Manager Approval", dot: "bg-[#38BDF8]" },
  { label: "One-Click Task Sync", dot: "bg-[#FB923C]" },
  { label: "Official MoM PDF", dot: "bg-[#2DD4BF]" },
  { label: "Consent Records", dot: "bg-[#38BDF8]" },
  { label: "Search Past Calls", dot: "bg-[#FB923C]" },
];

const ROLES = [
  {
    name: "Company Admin",
    badge: "Governance",
    icon: ShieldCheck,
    iconBox: "bg-[#E85D2F]/20 text-[#FDBA74] border border-[#FB923C]/30",
    badgeCls: "border-[#FB923C]/30 bg-[#E85D2F]/15 text-[#FED7AA]",
    line: "Creates the workspace, projects, and team roster. Sees every meeting and overdue item across the company.",
    caps: ["Invite team", "Cross-project view", "Workspace settings"],
  },
  {
    name: "Project Manager",
    badge: "Approval",
    icon: ClipboardCheck,
    iconBox: "bg-teal-500/20 text-teal-300 border border-teal-400/30",
    badgeCls: "border-teal-400/30 bg-teal-500/15 text-teal-200",
    line: "Maps speakers to teammates, edits draft minutes, assigns owners and due dates, and approves tasks.",
    caps: ["Approve MoM", "Map speakers", "Export PDF"],
  },
  {
    name: "Team Member",
    badge: "Execution",
    icon: Mic,
    iconBox: "bg-sky-500/20 text-sky-300 border border-sky-400/30",
    badgeCls: "border-sky-400/30 bg-sky-500/15 text-sky-200",
    line: "Records meetings with consent, verifies decisions against exact timestamps, and updates assigned work.",
    caps: ["Record & upload", "Inspect timestamps", "Move tasks forward"],
  },
];

export default function CapabilitiesAndRoles() {
  const sectionRef = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !sectionRef.current) return undefined;
      const cards = sectionRef.current.querySelectorAll("[data-cap-reveal]");
      if (!cards.length) return undefined;

      gsap.fromTo(
        cards,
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
      ref={sectionRef}
      className="mx-auto max-w-[1240px] px-4 py-12 text-white sm:px-6 sm:py-24"
    >
      {/* Core capabilities dark-glass badge grid */}
      <div className="text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FDBA74]/90">
          Built for real Indian engineering & product teams
        </p>
        <h2 className="font-editorial mt-3 text-[28px] font-normal leading-[1.14] text-white sm:text-[42px]">
          Everything required from spoken word to task board
        </h2>
      </div>

      <div data-cap-reveal className="mx-auto mt-7 grid w-full grid-cols-2 gap-2.5 sm:mt-8 sm:grid-cols-3 sm:gap-3 md:grid-cols-5">
        {CAPABILITIES.map((cap) => (
          <div
            key={cap.label}
            className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/40 bg-[#E4EEF7] px-2.5 py-2 text-center text-[11.5px] font-semibold leading-tight text-slate-800 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EFF5FB] sm:px-3 sm:text-[12px]"
          >
            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${cap.dot}`} aria-hidden="true" />
            <span>{cap.label}</span>
          </div>
        ))}
      </div>

      {/* Three levels of responsibility */}
      <div className="mt-10 grid gap-5 md:mt-16 md:grid-cols-3">
        {ROLES.map((role) => {
          const Icon = role.icon;
          return (
            <div
              key={role.name}
              data-cap-reveal
              onMouseMove={(e) => apply3DTilt(e, 5.5)}
              onMouseLeave={reset3DTilt}
              className="tilt-card sheen-card tm-glass-ocean flex flex-col justify-between rounded-[24px] p-5 transition-colors duration-200 hover:border-white/30 sm:rounded-[26px] sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-2xl ${role.iconBox}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${role.badgeCls}`}
                  >
                    {role.badge}
                  </span>
                </div>
                <p className="font-editorial mt-4 text-[24px] text-white">{role.name}</p>
                <p className="mt-2 text-[13px] leading-6 text-white/75">{role.line}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/15 pt-4">
                {role.caps.map((cap) => (
                  <span
                    key={cap}
                    className="rounded-full border border-white/10 bg-white/[0.08] px-2.5 py-1 text-[10px] font-medium text-white/85"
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
