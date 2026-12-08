// 1. external libraries
import {
  CheckCircle2,
  ListChecks,
  MessageSquareQuote,
  Play,
  Search,
} from "lucide-react";

// 2. components
import Reveal from "@/components/ui/Reveal";

const ROLES = [
  {
    role: "Company Admin",
    line: "Create projects, invite employees, assign project managers and oversee company progress.",
  },
  {
    role: "Project Manager",
    line: "Manage project members, verify AI-drafted minutes against evidence, and approve tasks.",
  },
  {
    role: "Team Member",
    line: "Record or upload meetings, read approved minutes, and update the status of assigned tasks.",
  },
];

export function WorkspacePreviewMock() {
  return (
    <div className="rounded-hero border border-line bg-paper p-5 sm:p-7 shadow-2xl text-left text-ink min-h-[240px]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3.5">
        <div className="flex items-center gap-2.5">
          <span className="rounded-md bg-primary-soft px-2.5 py-0.5 font-mono text-xs font-semibold text-primary-dark">
            WEB
          </span>
          <span className="text-sm font-semibold text-ink">
            Sprint 12 Login &amp; Launch Sync
          </span>
        </div>
        <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-success">
          Approved
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-control border border-line bg-marketing-paper-soft p-4 space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            Confirmed decision
          </p>
          <p className="text-sm font-medium text-ink">
            Riya will complete the login page by Wednesday
          </p>
          <span className="inline-flex items-center gap-1 rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-[11px] font-medium text-evidence">
            <MessageSquareQuote className="h-3 w-3" />
            <span>Where was this said?</span>
          </span>
        </div>

        <div className="rounded-control border-l-2 border-evidence bg-teal-50/70 p-4 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-evidence">Speaker 1</span>
            <span className="inline-flex items-center gap-1 font-mono text-muted tabular-nums">
              <Play className="h-3 w-3 text-evidence" />
              <span>0:12</span>
            </span>
          </div>
          <p className="text-[15px] leading-7 text-ink">
            &ldquo;Login page almost complete hai, Riya Wednesday tak finish karegi.&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
}

export function AlternatingFeatures() {
  return (
    <section id="features" className="mx-auto max-w-[1200px] px-6 py-24 lg:py-[140px] space-y-24 lg:space-y-32">
      {/* Row 1: Evidence linking */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-5 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-marketing-muted">
            Evidence linking
          </p>
          <h2 className="text-[36px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.02em] text-marketing-paper">
            Every AI claim points at the second it was said.
          </h2>
          <p className="text-[17px] leading-[28px] text-[#C7CCD8] max-w-[62ch]">
            Every summary point, decision and action item carries a stable segment ID
            straight into the transcript and audio player.
          </p>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-7">
          <div className="rounded-hero border border-white/10 bg-white/[0.03] p-6 backdrop-blur-[2px] grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-control border border-white/10 bg-marketing-ink-soft p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-medium text-marketing-accent">
                <CheckCircle2 className="h-4 w-4" />
                <span>Decision</span>
              </div>
              <p className="text-sm font-medium text-marketing-paper">
                Riya completes the login page by Wednesday
              </p>
              <span className="inline-flex items-center gap-1 rounded-full border border-marketing-accent/40 bg-marketing-accent/10 px-2.5 py-0.5 text-[11px] text-marketing-accent">
                <MessageSquareQuote className="h-3 w-3" />
                <span>Jump to 0:12</span>
              </span>
            </div>
            <div className="rounded-control border-l-2 border-marketing-accent bg-marketing-accent/10 p-4 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-marketing-accent">Speaker 1</span>
                <span className="font-mono text-marketing-muted tabular-nums">0:12</span>
              </div>
              <p className="text-sm leading-6 text-marketing-paper">
                Login page almost complete hai, Riya Wednesday tak finish karegi.
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Row 2: Meeting-to-task */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        <Reveal delay={120} className="lg:col-span-7 order-2 lg:order-1">
          <div className="rounded-hero border border-white/10 bg-white/[0.03] p-6 backdrop-blur-[2px] space-y-3">
            <div className="flex items-center justify-between text-xs text-marketing-muted">
              <span className="inline-flex items-center gap-1.5 text-marketing-paper font-medium">
                <ListChecks className="h-4 w-4 text-marketing-brand" />
                <span>Approved action items → Project board</span>
              </span>
              <span className="font-mono text-marketing-accent">Idempotent</span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-control border border-white/10 bg-marketing-ink-soft p-3.5 space-y-1.5">
                <span className="font-mono text-[11px] text-marketing-muted">WEB-15</span>
                <p className="text-sm font-medium text-marketing-paper">Complete login page</p>
                <p className="text-xs text-marketing-muted">Riya · High · Wed</p>
              </div>
              <div className="rounded-control border border-white/10 bg-marketing-ink-soft p-3.5 space-y-1.5">
                <span className="font-mono text-[11px] text-marketing-muted">WEB-16</span>
                <p className="text-sm font-medium text-marketing-paper">Start end-to-end testing</p>
                <p className="text-xs text-marketing-muted">Aman · Medium · Thu</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-5 order-1 lg:order-2 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-marketing-muted">
            Human approval
          </p>
          <h2 className="text-[36px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.02em] text-marketing-paper">
            Nothing becomes a task until a manager approves it.
          </h2>
          <p className="text-[17px] leading-[28px] text-[#C7CCD8] max-w-[62ch]">
            Edit AI text inline, confirm real owners from the project team, reject false
            positives, and create tracked tasks in one click.
          </p>
        </Reveal>
      </div>

      {/* Row 3: Project memory */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-5 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-marketing-muted">
            Project memory
          </p>
          <h2 className="text-[36px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.02em] text-marketing-paper">
            Search what was decided weeks ago.
          </h2>
          <p className="text-[17px] leading-[28px] text-[#C7CCD8] max-w-[62ch]">
            Every project keeps its latest confirmed decisions on the home screen, plus
            instant search across approved meetings and tasks.
          </p>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-7">
          <div className="rounded-hero border border-white/10 bg-white/[0.03] p-6 backdrop-blur-[2px] space-y-3">
            <div className="flex items-center gap-2 rounded-control border border-white/10 bg-marketing-ink-soft px-3.5 py-2.5 text-xs text-marketing-muted">
              <Search className="h-3.5 w-3.5 text-marketing-brand" />
              <span>&ldquo;launch date&rdquo;</span>
            </div>
            <div className="rounded-control border border-white/10 bg-marketing-ink-soft px-4 py-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-marketing-paper">
                  Friday launch pending Thursday QA sign-off
                </p>
                <p className="text-xs text-marketing-muted mt-0.5">
                  Website Development · Sprint 12 Sync
                </p>
              </div>
              <span className="text-xs font-medium text-marketing-accent shrink-0">
                See evidence
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function RoleStrip() {
  return (
    <section id="who" className="border-y border-white/10 bg-marketing-ink-soft/60">
      <div className="mx-auto max-w-[1200px] px-6 py-24 lg:py-[140px] space-y-10">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-marketing-muted">
            Who it is for
          </p>
          <h2 className="mt-3 text-[36px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.02em] text-marketing-paper">
            Clear permissions for every role.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {ROLES.map((item, idx) => (
            <Reveal key={item.role} delay={idx * 70}>
              <div className="h-full rounded-hero border border-white/10 bg-white/[0.03] p-6 backdrop-blur-[2px] space-y-2.5">
                <h3 className="text-base font-semibold text-marketing-paper">
                  {item.role}
                </h3>
                <p className="text-sm leading-6 text-[#C7CCD8]">{item.line}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
