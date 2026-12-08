// 1. external libraries
import Link from "next/link";
import { Menu } from "lucide-react";

// 2. components
import FaqAccordion from "@/components/marketing/FaqAccordion";
import HeroStatusChip from "@/components/marketing/HeroStatusChip";
import {
  AlternatingFeatures,
  RoleStrip,
  WorkspacePreviewMock,
} from "@/components/marketing/LandingSections";
import PhraseTicker from "@/components/marketing/PhraseTicker";
import PinnedPipeline from "@/components/marketing/PinnedPipeline";
import Reveal from "@/components/ui/Reveal";

const PROBLEM_LINES = [
  "Decisions are forgotten by the next standup.",
  "Responsibilities get misunderstood.",
  "Notes are written by nobody, or written late.",
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-marketing-ink text-marketing-paper">
      <header className="sticky top-0 z-30 h-16 border-b border-white/10 bg-marketing-ink/90 backdrop-blur">
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-4 px-6">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-control bg-marketing-brand text-sm font-bold text-white">
              M
            </div>
            <span className="text-base font-semibold tracking-tight text-marketing-paper">
              MeetMind
            </span>
          </Link>

          <nav
            aria-label="Landing navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-marketing-muted"
          >
            <a href="#how" className="hover:text-marketing-paper transition-colors duration-200">
              How it works
            </a>
            <a href="#features" className="hover:text-marketing-paper transition-colors duration-200">
              Features
            </a>
            <a href="#who" className="hover:text-marketing-paper transition-colors duration-200">
              Who it is for
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="inline-flex h-9 items-center justify-center rounded-control px-3 text-sm font-medium text-[#C7CCD8] hover:bg-white/10 hover:text-marketing-paper transition-colors duration-200"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="inline-flex h-9 items-center justify-center rounded-control bg-marketing-brand px-4 text-sm font-medium text-white hover:bg-marketing-brand-deep active:scale-[0.98] transition-all duration-120"
            >
              Get started
            </Link>

            <details className="relative md:hidden">
              <summary
                aria-label="Open menu"
                className="flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-control border border-white/10 text-[#C7CCD8] hover:bg-white/10"
              >
                <Menu className="h-4 w-4" />
              </summary>
              <div className="absolute right-0 mt-2 w-48 rounded-card border border-white/10 bg-marketing-ink-soft p-2 shadow-xl">
                <a
                  href="#how"
                  className="block rounded-control px-3 py-2 text-sm text-marketing-paper hover:bg-white/10"
                >
                  How it works
                </a>
                <a
                  href="#features"
                  className="block rounded-control px-3 py-2 text-sm text-marketing-paper hover:bg-white/10"
                >
                  Features
                </a>
                <a
                  href="#who"
                  className="block rounded-control px-3 py-2 text-sm text-marketing-paper hover:bg-white/10"
                >
                  Who it is for
                </a>
              </div>
            </details>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero with single radial glow + noise */}
        <section className="relative overflow-hidden hero-glow">
          <div className="hero-noise pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto max-w-[1200px] px-6 pt-20 pb-16 lg:pt-28 lg:pb-24 text-center space-y-8">
            <div className="flex justify-center">
              <HeroStatusChip />
            </div>

            <div className="mx-auto max-w-4xl space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-marketing-muted">
                Meeting-to-task workspace
              </p>
              <h1 className="text-[44px] sm:text-[56px] lg:text-[72px] font-semibold leading-[1.02] tracking-[-0.03em] text-marketing-paper">
                Meetings should end with decisions, not notes.
              </h1>
              <p className="mx-auto max-w-[62ch] text-[17px] leading-[28px] text-[#C7CCD8]">
                MeetMind records your meeting, writes the minutes in Hindi, Marathi or
                English, links every decision to the moment it was said, and turns
                approved action items into assigned tasks.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/register"
                className="inline-flex h-11 items-center justify-center rounded-control bg-marketing-brand px-6 text-sm font-medium text-white hover:bg-marketing-brand-deep active:scale-[0.98] transition-all duration-120"
              >
                Create your workspace
              </Link>
              <a
                href="#how"
                className="inline-flex h-11 items-center justify-center rounded-control border border-white/15 bg-white/[0.03] px-6 text-sm font-medium text-marketing-paper hover:bg-white/10 transition-colors duration-200"
              >
                See how it works
              </a>
            </div>
          </div>

          <div className="section-fade px-6 pb-16">
            <div className="mx-auto max-w-[1000px]">
              <WorkspacePreviewMock />
            </div>
          </div>
        </section>

        <PhraseTicker />

        {/* Problem strip */}
        <section className="mx-auto max-w-[1200px] px-6 py-24 lg:py-[140px]">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-marketing-muted">
              Why teams lose momentum
            </p>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
              {PROBLEM_LINES.map((line) => (
                <p
                  key={line}
                  className="text-xl font-medium leading-8 text-marketing-paper border-l border-white/15 pl-5"
                >
                  {line}
                </p>
              ))}
            </div>
          </Reveal>
        </section>

        <PinnedPipeline />

        <AlternatingFeatures />

        <RoleStrip />

        <FaqAccordion />

        {/* Closing CTA */}
        <section className="relative overflow-hidden border-t border-white/10 hero-glow">
          <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-6 px-6 py-24 text-center md:flex-row md:text-left">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-marketing-muted">
                Ready when you are
              </p>
              <h2 className="mt-2 text-[36px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.02em] text-marketing-paper">
                Turn your next meeting into work.
              </h2>
            </Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/register"
                className="inline-flex h-11 items-center justify-center rounded-control bg-marketing-brand px-6 text-sm font-medium text-white hover:bg-marketing-brand-deep active:scale-[0.98] transition-all duration-120"
              >
                Create your workspace
              </Link>
              <Link
                href="/login"
                className="inline-flex h-11 items-center justify-center rounded-control px-5 text-sm font-medium text-[#C7CCD8] hover:bg-white/10 hover:text-marketing-paper transition-colors duration-200"
              >
                Sign in
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-marketing-ink">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-marketing-paper">MeetMind</p>
            <p className="mt-1 text-xs text-marketing-muted">
              Meeting-to-task platform with evidence-linked minutes.
            </p>
          </div>
          <div className="flex items-center gap-6 text-xs font-medium text-marketing-muted">
            <Link href="/login" className="hover:text-marketing-paper">
              Sign in
            </Link>
            <Link href="/register" className="hover:text-marketing-paper">
              Get started
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
