// 1. external libraries
import { CheckCircle2, FileCheck, Search, Users } from "lucide-react";

const ROLES = [
  {
    name: "Company Admin",
    line: "Creates the workspace, projects and people. Sees every meeting and every task across the company.",
  },
  {
    name: "Project Manager",
    line: "Reviews and approves the minutes for their project, assigns owners and due dates, follows up on what is late.",
  },
  {
    name: "Team Member",
    line: "Records the meeting, reads the approved minutes, checks the evidence and moves their own tasks forward.",
  },
];

export function WorkspacePreviewMock() {
  return (
    <div className="glass rounded-[24px] p-2.5 sm:rounded-[32px] sm:p-4">
      <div className="overflow-hidden rounded-[18px] bg-white shadow-card sm:rounded-[24px]">
        {/* window bar */}
        <div className="flex items-center gap-2 border-b border-line bg-cream/70 px-3.5 py-2.5 sm:px-4">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#F0A58A]" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#F3D08A]" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#A9D8B6]" />
          <span className="ml-2 truncate text-[11px] text-muted sm:ml-3">
            meetmind / Website Development / Weekly Website Progress
          </span>
        </div>

        <div className="grid gap-0 md:grid-cols-[1.15fr_1fr]">
          {/* left: minutes */}
          <div className="space-y-3 p-4 sm:p-5">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-semibold text-brand-dark">
                WEB
              </span>
              <span className="rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-semibold text-success">
                Approved
              </span>
              <span className="text-[11px] text-muted">6m 52s · hi-IN</span>
            </div>

            <p className="text-[13px] leading-6 text-slateink">
              The team reviewed login page progress, the testing plan and the launch date. Riya takes the login
              page to completion; testing starts right after. The Friday launch was discussed but not confirmed.
            </p>

            <div className="rounded-2xl border border-line p-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">Decision</p>
              <p className="mt-1 text-[13px] font-medium text-slateink">
                Riya completes the login page by Wednesday
              </p>
              <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#E8F6F3] px-2.5 py-1 text-[11px] font-medium text-evidence">
                <FileCheck className="h-3 w-3" /> 03:02
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-2xl bg-cream/80 px-3 py-2">
              <Users className="h-3.5 w-3.5 text-slateink/50" />
              <span className="text-[11px] text-muted">Riya · Aman · Neha · Sudeep</span>
            </div>
          </div>

          {/* right: transcript */}
          <div className="space-y-2 border-t border-line bg-cream/40 p-4 sm:p-5 md:border-l md:border-t-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">Transcript</p>
            {[
              { t: "03:02", s: "Speaker 1", text: "Login page almost complete hai, Riya Wednesday tak finish karegi.", hot: true },
              { t: "03:11", s: "Speaker 2", text: "Theek hai, uske baad main testing start karunga." },
              { t: "03:20", s: "Speaker 1", text: "Friday launch confirm nahi hai." },
            ].map((row) => (
              <div
                key={row.t}
                className={`flex gap-2.5 rounded-xl px-2.5 py-2 ${
                  row.hot ? "bg-white ring-1 ring-evidence/30" : "bg-white/60"
                }`}
              >
                <span className="font-mono text-[10px] text-muted">{row.t}</span>
                <div className="min-w-0">
                  <span className="mr-1.5 text-[10px] font-semibold text-evidence">{row.s}</span>
                  <span className="text-[12px] leading-5 text-slateink/85">{row.text}</span>
                </div>
              </div>
            ))}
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
    points: ["Quote taken from the stored transcript", "Unknown references are dropped, never invented", "One click from minutes to audio"],
  },
  {
    key: "tasks",
    eyebrow: "Meeting to task",
    title: "Nothing becomes a task until a human approves it",
    line: "The AI drafts. A manager confirms, fixes the owner, sets the due date. Only then does work appear on the board.",
    icon: CheckCircle2,
    points: ["Owners resolved against real project members", "Unclear items stay pending, with a reason", "Approval is idempotent, never duplicates"],
  },
  {
    key: "memory",
    eyebrow: "Project memory",
    title: "Ask what the team decided three meetings ago",
    line: "Meetings, decisions and tasks are searchable inside the project, so the answer to \u201cwhy did we build it this way?\u201d is one query away.",
    icon: Search,
    points: ["Search across approved minutes", "Decisions linked to their meeting", "No more scrolling through recordings"],
  },
];

export function AlternatingFeatures() {
  return (
    <section
      id="features"
      className="mx-auto max-w-[1180px] scroll-mt-20 space-y-16 px-4 py-16 sm:space-y-24 sm:px-6 sm:py-24 lg:space-y-32 lg:py-32"
    >
      <div className="max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slateink/50">Features</p>
        <h2 className="mt-3 font-display text-[32px] leading-[1.14] text-slateink sm:text-[40px] lg:text-[48px]">
          Built so a meeting cannot quietly disappear
        </h2>
      </div>

      {FEATURES.map((feature, index) => {
        const Icon = feature.icon;
        const flipped = index % 2 === 1;
        return (
          <div
            key={feature.key}
            className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
              flipped ? "lg:[&>*:first-child]:order-2" : ""
            }`}
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-slateink/60">
                <Icon className="h-3.5 w-3.5" /> {feature.eyebrow}
              </span>
              <h3 className="mt-4 font-display text-[26px] leading-[1.18] text-slateink sm:text-[32px] lg:text-[34px]">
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

            <div className="glass rounded-[28px] p-4">
              {feature.key === "evidence" && (
                <div className="space-y-3 rounded-[20px] bg-white/90 p-4 shadow-card">
                  <div className="rounded-2xl border border-line p-3">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">Decision</p>
                    <p className="mt-1 text-[13px] font-medium text-slateink">
                      Payment module stays on Razorpay
                    </p>
                    <span className="mt-2 inline-flex rounded-full bg-[#E8F6F3] px-2.5 py-1 text-[11px] font-medium text-evidence">
                      12:41 · where was this said?
                    </span>
                  </div>
                  <div className="flex gap-2.5 rounded-2xl bg-cream/80 px-3 py-2">
                    <span className="font-mono text-[10px] text-muted">12:41</span>
                    <span className="text-[12px] leading-5 text-slateink/85">
                      Speaker 2: <em>Payment module Razorpay pe hi rakhenge, UPI settlement easy hai.</em>
                    </span>
                  </div>
                </div>
              )}

              {feature.key === "tasks" && (
                <div className="space-y-3 rounded-[20px] bg-white/90 p-4 shadow-card">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-line p-3">
                    <div>
                      <p className="text-[13px] font-medium text-slateink">Complete the login page</p>
                      <p className="mt-0.5 text-[11px] text-muted">Owner: Riya · Due Wednesday</p>
                    </div>
                    <span className="rounded-full bg-warning/10 px-2 py-0.5 text-[10px] font-semibold text-warning">
                      Awaiting approval
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-cream/70 p-3">
                    <p className="text-[12px] text-slateink/70">Start testing after login</p>
                    <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-muted">
                      No owner yet
                    </span>
                  </div>
                  <div className="flex items-center gap-2 rounded-2xl bg-[#E8F6F3] px-3 py-2 text-[11px] font-medium text-evidence">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Approved · 2 tasks created
                  </div>
                </div>
              )}

              {feature.key === "memory" && (
                <div className="space-y-3 rounded-[20px] bg-white/90 p-4 shadow-card">
                  <div className="flex items-center gap-2 rounded-full border border-line px-3 py-2">
                    <Search className="h-3.5 w-3.5 text-muted" />
                    <span className="text-[12px] text-slateink/70">what did we decide about payments?</span>
                  </div>
                  {[
                    { title: "Payments Review", meta: "Decision · Razorpay stays", when: "2 meetings ago" },
                    { title: "Weekly Website Progress", meta: "Task · Settlement docs", when: "last week" },
                  ].map((hit) => (
                    <div key={hit.title} className="rounded-2xl border border-line p-3">
                      <div className="flex items-center justify-between">
                        <p className="text-[12px] font-medium text-slateink">{hit.title}</p>
                        <span className="text-[10px] text-muted">{hit.when}</span>
                      </div>
                      <p className="mt-1 text-[11px] text-slateink/60">{hit.meta}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
}

export function RoleStrip() {
  return (
    <section className="mx-auto max-w-[1180px] px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
      <h2 className="max-w-xl font-display text-[30px] leading-[1.16] text-slateink sm:text-[34px]">
        One workspace, three levels of responsibility
      </h2>
      <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 md:grid-cols-3">
        {ROLES.map((role) => (
          <div key={role.name} className="glass rounded-[24px] p-5 sm:rounded-[26px] lg:p-6">
            <p className="font-display text-[22px] leading-[1.24] text-slateink lg:text-[24px]">{role.name}</p>
            <p className="mt-2.5 text-[13px] leading-6 text-slateink/70 sm:mt-3">{role.line}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
