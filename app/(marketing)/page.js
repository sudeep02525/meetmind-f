// 1. external libraries
import Link from "next/link";
import { ArrowRight } from "lucide-react";

// 2. components
import ArchitectureAndSafetyBand from "@/components/marketing/ArchitectureAndSafetyBand";
import CapabilitiesAndRoles from "@/components/marketing/CapabilitiesAndRoles";
import ClosingSection from "@/components/marketing/ClosingSection";
import DifferentiatorsBand from "@/components/marketing/DifferentiatorsBand";
import EvidenceBand from "@/components/marketing/EvidenceBand";
import FaqAccordion from "@/components/marketing/FaqAccordion";
import HeroSection from "@/components/marketing/HeroSection";
import MarketingNav from "@/components/marketing/MarketingNav";
import ScrollLink from "@/components/marketing/ScrollLink";
import ScrollMorphStage from "@/components/marketing/ScrollMorphStage";
import StoryPipeline from "@/components/marketing/StoryPipeline";
import ThreeStepsBand from "@/components/marketing/ThreeStepsBand";

export default function LandingPage() {
  return (
    <div className="relative flex min-h-screen flex-col">
      {/* Top atmospheric sun & cloud glows positioned behind nav + hero so there is no clip seam */}
      <div
        aria-hidden="true"
        className="tm-sun-glow pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full opacity-95 sm:h-[440px] sm:w-[440px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-4 h-96 w-96 rounded-full bg-white/35 blur-3xl"
      />

      <MarketingNav />

      <main className="flex-1">
        <HeroSection />

        <ScrollMorphStage />

        <ThreeStepsBand />

        <DifferentiatorsBand />

        <StoryPipeline />

        <EvidenceBand />

        <CapabilitiesAndRoles />

        <ArchitectureAndSafetyBand />

        <FaqAccordion />

        <ClosingSection />
      </main>

      {/* Horizon footer with structured navigation and editorial wordmark */}
      <footer className="relative overflow-hidden border-t border-white/15 pt-14 text-white sm:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-[radial-gradient(ellipse_at_bottom,rgba(251,146,60,0.34),transparent_72%)]"
        />

        <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
              {/* Brand & summary */}
              <div className="lg:col-span-5">
                <Link href="/" className="inline-flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E85D2F] text-[14px] font-bold text-white shadow-sm">
                    M
                  </span>
                  <span className="font-editorial text-2xl text-white">MeetMind</span>
                </Link>
                <p className="mt-3.5 max-w-[38ch] text-[13.5px] leading-6 text-white/75">
                  Turn Hindi, Marathi, and English team calls into timestamped decisions, approved
                  project tasks, and official minutes PDFs.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {["Hindi · Marathi · English", "Audio-Linked Proof", "Manager Sign-Off"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/15 bg-white/[0.08] px-3 py-1 text-[11px] font-medium text-white/85"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>

              {/* Navigation Columns */}
              <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FDBA74]/90">
                    Platform
                  </p>
                  <ul className="mt-4 space-y-2.5 text-[13px] text-white/75">
                    <li>
                      <ScrollLink targetId="how" className="transition-colors hover:text-white">
                        How it works
                      </ScrollLink>
                    </li>
                    <li>
                      <ScrollLink targetId="steps" className="transition-colors hover:text-white">
                        Three-step flow
                      </ScrollLink>
                    </li>
                    <li>
                      <ScrollLink
                        targetId="why-meetmind"
                        className="transition-colors hover:text-white"
                      >
                        Why MeetMind
                      </ScrollLink>
                    </li>
                    <li>
                      <ScrollLink targetId="story" className="transition-colors hover:text-white">
                        Interactive demo
                      </ScrollLink>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FDBA74]/90">
                    Trust & Proof
                  </p>
                  <ul className="mt-4 space-y-2.5 text-[13px] text-white/75">
                    <li>
                      <ScrollLink
                        targetId="evidence"
                        className="transition-colors hover:text-white"
                      >
                        Consent & privacy
                      </ScrollLink>
                    </li>
                    <li>
                      <ScrollLink
                        targetId="architecture"
                        className="transition-colors hover:text-white"
                      >
                        Security & guardrails
                      </ScrollLink>
                    </li>
                    <li>
                      <ScrollLink targetId="faq" className="transition-colors hover:text-white">
                        FAQ
                      </ScrollLink>
                    </li>
                  </ul>
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FDBA74]/90">
                    Workspace
                  </p>
                  <ul className="mt-4 space-y-2.5 text-[13px] text-white/75">
                    <li>
                      <Link href="/login" className="transition-colors hover:text-white">
                        Sign in
                      </Link>
                    </li>
                    <li>
                      <Link href="/register" className="transition-colors hover:text-white">
                        Create account
                      </Link>
                    </li>
                  </ul>
                  <Link
                    href="/register"
                    className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#E85D2F] px-4 py-2 text-[12px] font-semibold text-white shadow-sm transition-all hover:bg-[#D54E21] active:scale-[0.98]"
                  >
                    Get started free
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Bottom bar */}
            <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-5 text-[12px] text-white/65 sm:flex-row sm:items-center sm:justify-between">
              <p>© 2026 MeetMind. Built for structured project execution.</p>
              <p>Consent-first recording · Evidence-linked MoM · Official PDF export</p>
            </div>
        </div>

        {/* Giant Sunset-lit Editorial Wordmark */}
        <div
          aria-hidden="true"
          className="relative mx-auto max-w-[1240px] select-none overflow-hidden px-4 pb-3 pt-4 text-center sm:px-6 sm:pb-5 sm:pt-6"
        >
          <p className="font-editorial bg-gradient-to-b from-white/90 via-white/65 to-white/20 bg-clip-text text-[clamp(3.6rem,16vw,13.5rem)] font-normal leading-[0.88] tracking-[-0.03em] text-transparent">
            MeetMind
          </p>
        </div>
      </footer>
    </div>
  );
}
