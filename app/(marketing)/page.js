// 1. external libraries
import Link from "next/link";

// 2. components
import EvidenceBand from "@/components/marketing/EvidenceBand";
import FaqAccordion from "@/components/marketing/FaqAccordion";
import HeroStatusChip from "@/components/marketing/HeroStatusChip";
import MarketingNav from "@/components/marketing/MarketingNav";
import PhraseTicker from "@/components/marketing/PhraseTicker";
import PinnedPipeline from "@/components/marketing/PinnedPipeline";
import ScrollLink from "@/components/marketing/ScrollLink";
import {
  AlternatingFeatures,
  RoleStrip,
  WorkspacePreviewMock,
} from "@/components/marketing/LandingSections";
import Reveal from "@/components/ui/Reveal";

const PROBLEM_LINES = [
  "Decisions are forgotten by the next standup.",
  "Responsibilities get misunderstood.",
  "Notes are written by nobody, or written late.",
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <MarketingNav />

      <main className="flex-1">
        {/* Hero */}
        <section className="marketing-bokeh relative overflow-hidden px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-16 lg:pt-20">
          <div className="relative mx-auto max-w-[1180px] text-center">
            <div className="flex justify-center">
              <HeroStatusChip />
            </div>

            <h1 className="mx-auto mt-6 max-w-[18ch] font-display text-[38px] leading-[1.08] text-slateink sm:mt-8 sm:max-w-[19ch] sm:text-[58px] lg:text-[82px]">
              Meetings should end with decisions, not notes.
            </h1>

            <p className="mx-auto mt-5 max-w-[56ch] text-[15px] leading-7 text-slateink/70 sm:mt-6 sm:text-[17px]">
              MeetMind listens to your meeting, writes the minutes in Hindi, Marathi or English, and shows you
              the exact second every decision was made. Approved action items become assigned tasks.
            </p>

            <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/register"
                className="inline-flex h-12 items-center justify-center rounded-full bg-brand px-7 text-[14px] font-semibold text-white transition-all duration-200 hover:bg-brand-dark active:scale-[0.98]"
              >
                Create your workspace
              </Link>
              <ScrollLink
                targetId="how"
                className="glass inline-flex h-12 items-center justify-center rounded-full px-6 text-[14px] font-medium text-slateink transition-colors duration-200 hover:bg-white/70"
              >
                See how it works
              </ScrollLink>
            </div>

            <div className="mx-auto mt-10 max-w-[1040px] text-left sm:mt-14">
              <WorkspacePreviewMock />
            </div>
          </div>
        </section>

        <PhraseTicker />

        {/* Problem */}
        <section className="mx-auto max-w-[1180px] px-4 py-14 sm:px-6 sm:py-20 lg:py-28">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slateink/50">
              Why meetings lose value
            </p>
            <div className="mt-6 grid gap-6 sm:mt-8 sm:grid-cols-2 lg:grid-cols-3">
              {PROBLEM_LINES.map((line) => (
                <p
                  key={line}
                  className="border-l-2 border-brand/40 pl-4 font-display text-[20px] leading-[1.32] text-slateink sm:text-[23px]"
                >
                  {line}
                </p>
              ))}
            </div>
          </Reveal>
        </section>

        <PinnedPipeline />

        <AlternatingFeatures />

        <EvidenceBand />

        <RoleStrip />

        <FaqAccordion />

        {/* Closing CTA */}
        <section className="mx-auto max-w-[1180px] px-4 pb-16 sm:px-6 sm:pb-20">
          <div className="glass relative overflow-hidden rounded-[28px] px-5 py-11 text-center sm:rounded-[32px] sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand/10 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-skysoft/70 blur-3xl"
            />

            <div className="relative">
              <span className="inline-block rounded-full bg-brand-soft px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-dark">
                Ready when you are
              </span>
              <h2 className="mx-auto mt-4 max-w-[26ch] font-display text-[32px] leading-[1.12] text-slateink sm:text-[42px] lg:text-[48px]">
                Turn your next meeting into tracked work.
              </h2>
              <p className="mx-auto mt-3 max-w-[54ch] text-[14px] leading-7 text-slateink/70 sm:text-[15px]">
                Record in Hindi, Marathi or English, verify every decision against audio, and assign approved tasks in minutes.
              </p>
              <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href="/register"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-brand px-7 text-[14px] font-semibold text-white shadow-pill transition-all duration-200 hover:bg-brand-dark active:scale-[0.98]"
                >
                  Create your workspace
                </Link>
                <Link
                  href="/login"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-slateink/15 bg-white/80 px-6 text-[14px] font-medium text-slateink transition-all duration-200 hover:bg-white"
                >
                  Sign in
                </Link>
              </div>
              <p className="mt-6 text-[12px] text-slateink/50">
                Consent recorded · Private project audio · Human approval before task creation
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slateink/10 bg-white/60 backdrop-blur">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-6 px-4 py-8 sm:px-6 sm:py-10 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-[13px] font-bold text-white">
              M
            </span>
            <div>
              <p className="font-display text-lg text-slateink">MeetMind</p>
              <p className="text-[12px] text-slateink/60">
                Meetings become decisions, decisions become tracked work.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[13px] font-medium text-slateink/65 sm:gap-x-6">
            <ScrollLink targetId="how" className="transition-colors hover:text-slateink">
              How it works
            </ScrollLink>
            <ScrollLink targetId="features" className="transition-colors hover:text-slateink">
              Features
            </ScrollLink>
            <ScrollLink targetId="evidence" className="transition-colors hover:text-slateink">
              Evidence
            </ScrollLink>
            <ScrollLink targetId="faq" className="transition-colors hover:text-slateink">
              FAQ
            </ScrollLink>
            <Link href="/login" className="transition-colors hover:text-slateink">
              Sign in
            </Link>
            <Link
              href="/register"
              className="rounded-full bg-brand-soft px-3.5 py-1.5 font-semibold text-brand-dark transition-colors hover:bg-brand hover:text-white"
            >
              Get started
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
