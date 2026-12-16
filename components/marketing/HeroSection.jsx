"use client";

// 1. external libraries
import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Play } from "lucide-react";

// 2. components
import Hero3DScene from "@/components/marketing/Hero3DScene";
import HeroStatusChip from "@/components/marketing/HeroStatusChip";
import ScrollLink from "@/components/marketing/ScrollLink";

// 3. hooks
import useReducedMotion from "@/hooks/useReducedMotion";

export default function HeroSection() {
  const heroRef = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (!heroRef.current) return undefined;
      const items = heroRef.current.querySelectorAll("[data-hero-stagger]");
      if (!items.length) return undefined;

      if (reduced) {
        gsap.set(items, { opacity: 1, y: 0, scale: 1 });
        return undefined;
      }

      gsap.fromTo(
        items,
        { opacity: 0, y: 20, scale: 0.99 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      return undefined;
    },
    { scope: heroRef, dependencies: [reduced] }
  );

  return (
    <section
      ref={heroRef}
      className="relative px-4 pb-12 pt-8 sm:px-6 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20"
    >
      <Hero3DScene containerRef={heroRef} />

      <div className="relative mx-auto max-w-[1240px] text-center">
        <div data-hero-stagger className="flex justify-center">
          <HeroStatusChip />
        </div>

        <h1
          data-hero-stagger
          className="font-editorial mx-auto mt-5 max-w-[16ch] text-[36px] font-normal leading-[1.08] tracking-[-0.025em] text-slate-900 sm:mt-7 sm:text-[62px] sm:leading-[1.06] lg:text-[74px]"
        >
          Meetings should end with decisions, not notes.
        </h1>

        <p
          data-hero-stagger
          className="mx-auto mt-4 max-w-[54ch] text-[14.5px] leading-7 text-slate-800/85 sm:mt-5 sm:text-[17px]"
        >
          Record team calls in Hindi, Marathi, or English. Get clear minutes linked to exact audio
          timestamps, and turn approved action items into assigned tasks.
        </p>

        <div
          data-hero-stagger
          className="mx-auto mt-7 flex max-w-[320px] flex-col items-stretch justify-center gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:items-center"
        >
          <Link
            href="/register"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#E85D2F] px-7 text-[14px] font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D54E21] active:scale-[0.98]"
          >
            Create your workspace
            <ArrowRight className="h-4 w-4" />
          </Link>
          <ScrollLink
            targetId="how"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/75 bg-white/65 px-6 text-[14px] font-medium text-slate-900 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/90"
          >
            <Play className="h-3.5 w-3.5 fill-[#E85D2F] text-[#E85D2F]" />
            See how it works
          </ScrollLink>
        </div>
      </div>
    </section>
  );
}
