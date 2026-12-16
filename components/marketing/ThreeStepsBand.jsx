"use client";

// 1. external libraries
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CheckCircle2, Mic, Sparkles } from "lucide-react";

// 3. hooks
import useReducedMotion from "@/hooks/useReducedMotion";

// 6. utils
import { apply3DTilt, reset3DTilt } from "@/utils/tilt3d";

gsap.registerPlugin(ScrollTrigger);

const PASTEL_PHRASES = [
  { text: "Login page almost complete hai", cls: "bg-[#FDE3E7] text-[#8A3B4B]" },
  { text: "Riya Wednesday tak", cls: "bg-[#EDE6FB] text-[#5B3E8F]" },
  { text: "Testing kal se start", cls: "bg-[#E2F5E7] text-[#2F6B45]" },
  { text: "Payment Razorpay pe", cls: "bg-[#FCEBD9] text-[#8A5326]" },
  { text: "Nav bar polish karaycha", cls: "bg-[#E1EFFA] text-[#2C5C82]" },
  { text: "Friday launch pending", cls: "bg-white text-slate-800" },
];

export default function ThreeStepsBand() {
  const sectionRef = useRef(null);
  const reduced = useReducedMotion();
  const [activePhrase, setActivePhrase] = useState(0);

  useGSAP(
    () => {
      if (reduced || !sectionRef.current) return undefined;
      const cards = sectionRef.current.querySelectorAll("[data-step-card]");
      gsap.fromTo(
        cards,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.12,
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
      id="steps"
      ref={sectionRef}
      className="mx-auto max-w-[1240px] scroll-mt-20 px-4 py-12 sm:px-6 sm:py-24"
    >
      <div className="text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-900/60">
          All it takes is one click
        </p>
        <h2 className="font-editorial mt-3 text-[30px] font-normal leading-[1.12] text-slate-900 sm:text-[46px]">
          Voice in, verified work out
        </h2>
      </div>

      <div className="mt-8 grid gap-5 sm:mt-10 md:grid-cols-3">
        {/* Card 1: Capture */}
        <div
          data-step-card
          onMouseMove={(e) => apply3DTilt(e, 5)}
          onMouseLeave={reset3DTilt}
          className="tilt-card sheen-card tm-glass-sky flex flex-col justify-between rounded-[24px] p-5 sm:rounded-[28px] sm:p-6"
        >
          <div className="flex h-44 flex-col items-center justify-center rounded-2xl bg-slate-900/90 p-5 text-white shadow-inner sm:h-52">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E85D2F] px-4 py-2 text-[12px] font-semibold shadow-lg">
              <Mic className="h-3.5 w-3.5" />
              Recording · 04:12
            </span>
            <div className="mt-5 flex h-10 items-center gap-1.5" aria-hidden="true">
              {[12, 22, 34, 18, 28, 36, 20, 30, 14, 24].map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${h}px`, animationDelay: `${i * 75}ms` }}
                  className="wave-bar text-[#FDBA74]"
                />
              ))}
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" /> Consent confirmed for 4 speakers
            </span>
          </div>
          <div className="mt-5">
            <h3 className="font-editorial text-[22px] text-slate-900">1. Capture</h3>
            <p className="mt-1.5 text-[13px] leading-6 text-slate-800/80">
              Start recording in your browser or upload any meeting file with participant consent logged.
            </p>
          </div>
        </div>

        {/* Card 2: Multilingual Collage */}
        <div
          data-step-card
          onMouseMove={(e) => apply3DTilt(e, 5)}
          onMouseLeave={reset3DTilt}
          className="tilt-card sheen-card tm-glass-sky flex flex-col justify-between rounded-[24px] p-5 sm:rounded-[28px] sm:p-6"
        >
          <div className="flex h-44 flex-wrap content-center items-center justify-center gap-2 rounded-2xl bg-white/55 p-4 sm:h-52">
            {PASTEL_PHRASES.map((phrase, idx) => (
              <button
                key={phrase.text}
                type="button"
                onClick={() => setActivePhrase(idx)}
                className={`rounded-full px-3 py-1.5 text-[11px] font-semibold shadow-sm transition-transform duration-200 hover:-translate-y-0.5 ${
                  phrase.cls
                } ${activePhrase === idx ? "scale-105 ring-2 ring-[#E85D2F]" : ""}`}
              >
                {phrase.text}
              </button>
            ))}
          </div>
          <div className="mt-5">
            <h3 className="font-editorial text-[22px] text-slate-900">2. Understand</h3>
            <p className="mt-1.5 text-[13px] leading-6 text-slate-800/80">
              Code-mixed Hindi, Marathi, and English speech is transcribed with diarized speakers.
            </p>
          </div>
        </div>

        {/* Card 3: Glowing Concentric Core */}
        <div
          data-step-card
          onMouseMove={(e) => apply3DTilt(e, 5)}
          onMouseLeave={reset3DTilt}
          className="tilt-card sheen-card tm-glass-sky flex flex-col justify-between rounded-[24px] p-5 sm:rounded-[28px] sm:p-6"
        >
          <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-sky-400/35 to-indigo-500/35 sm:h-52">
            <div className="absolute h-40 w-40 animate-ping rounded-full border border-white/40 [animation-duration:3.2s]" />
            <div className="absolute h-32 w-32 rounded-full border border-white/50 bg-white/15 backdrop-blur-sm" />
            <div className="absolute h-20 w-20 rounded-full border border-white/70 bg-white/25" />
            <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#E85D2F] shadow-xl">
              <Sparkles className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-5">
            <h3 className="font-editorial text-[22px] text-slate-900">3. Approve & Track</h3>
            <p className="mt-1.5 text-[13px] leading-6 text-slate-800/80">
              Managers verify timestamped quotes once — approved items become assigned board tasks.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
