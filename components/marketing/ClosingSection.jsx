"use client";

// 1. external libraries
import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, FileAudio, FileText, Mic } from "lucide-react";

// 3. hooks
import useReducedMotion from "@/hooks/useReducedMotion";

// 6. utils
import { apply3DTilt, reset3DTilt } from "@/utils/tilt3d";

gsap.registerPlugin(ScrollTrigger);

const SURFACES = [
  {
    title: "Live Browser Mic",
    desc: "Record directly inside any project with participant consent logged upfront.",
    badge: "Web Audio",
    icon: Mic,
  },
  {
    title: "Audio Upload",
    desc: "Drop recordings (.wav, .mp3, .m4a, .webm) for Sarvam diarized transcription.",
    badge: "Hindi · Marathi · English",
    icon: FileAudio,
  },
  {
    title: "Board & PDF Export",
    desc: "Approve action items onto the project board and export official minutes PDF.",
    badge: "One click",
    icon: FileText,
  },
];

export default function ClosingSection() {
  const sectionRef = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !sectionRef.current) return undefined;
      const items = sectionRef.current.querySelectorAll("[data-closing-reveal]");
      if (!items.length) return undefined;

      gsap.fromTo(
        items,
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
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
    <section ref={sectionRef} className="relative overflow-hidden px-4 pb-8 pt-10 text-white sm:px-6 sm:pt-20">
      {/* Capture across every surface band */}
      <div className="mx-auto max-w-[1240px]">
        <div data-closing-reveal className="text-center">
          <h2 className="font-editorial text-[28px] font-normal leading-[1.14] sm:text-[44px]">
            Capture meetings cleanly, wherever your team works
          </h2>
          <p className="mx-auto mt-3 max-w-[50ch] text-[14px] leading-7 text-white/75">
            One unified project memory across live recordings, uploaded audio, and approved action boards.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {SURFACES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                data-closing-reveal
                onMouseMove={(e) => apply3DTilt(e, 5)}
                onMouseLeave={reset3DTilt}
                className="tilt-card sheen-card tm-glass-ocean rounded-[24px] p-5 sm:rounded-[26px] sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15 text-[#FDBA74]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-semibold text-white/80">
                    {item.badge}
                  </span>
                </div>
                <p className="font-editorial mt-4 text-[24px]">{item.title}</p>
                <p className="mt-2 text-[13px] leading-6 text-white/75">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div
          data-closing-reveal
          className="mx-auto mt-8 flex max-w-[320px] flex-col items-stretch justify-center gap-3 text-center sm:mt-10 sm:max-w-none sm:flex-row sm:items-center"
        >
          <Link
            href="/register"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#E85D2F] px-8 text-[14px] font-semibold text-white shadow-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D54E21] active:scale-[0.98]"
          >
            Create your workspace
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/login"
            className="inline-flex h-12 items-center justify-center rounded-full border border-white/30 bg-white/10 px-7 text-[14px] font-medium text-white backdrop-blur-md transition-all duration-200 hover:bg-white/20"
          >
            Sign in
          </Link>
        </div>
      </div>
    </section>
  );
}
