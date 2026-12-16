"use client";

// 1. external libraries
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ChevronDown } from "lucide-react";

// 3. hooks
import useReducedMotion from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const QUESTIONS = [
  {
    tag: "Approval",
    q: "What happens if the AI gets something wrong?",
    a: "Nothing becomes official automatically. Every decision, question and action item is created as a draft, and a manager confirms or rejects each one before the minutes are approved. Owners and due dates are resolved against real project members and real dates — if they cannot be, the item stays pending instead of guessing.",
  },
  {
    tag: "Languages",
    q: "Does it work with Hindi, Marathi and English in one sentence?",
    a: "Yes. Speech is transcribed in code-mixed mode, so a line like \u201clogin page almost complete hai, Riya Wednesday tak finish karegi\u201d stays as spoken instead of being forced into one language. Names and project vocabulary are passed as key terms to improve accuracy.",
  },
  {
    tag: "Evidence",
    q: "Can I check where a decision came from?",
    a: "Every decision and task carries evidence: the transcript segment, the speaker and the timestamp. Click it and the transcript scrolls to that line and the audio plays from that second.",
  },
  {
    tag: "Security",
    q: "Who can see a meeting?",
    a: "Only members of that project, plus company admins. Audio is served through an authenticated route, never a public link, and every meeting stores the consent confirmation from the person who recorded it.",
  },
  {
    tag: "Accuracy",
    q: "How does MeetMind avoid fake owners or made-up deadlines?",
    a: "Owner suggestions are checked against real members of that project, and relative words like “kal” or “Wednesday” are resolved against the meeting date on the server. If an owner or deadline is unclear, it stays Unassigned for a manager to confirm.",
  },
  {
    tag: "Reliability",
    q: "Can it handle long meetings without freezing my browser?",
    a: "Yes. Recordings upload securely and process in the background with live status stages (Uploaded → Transcribing → Analyzing → Review Required). Even if a job is reprocessed, approved tasks are never duplicated.",
  },
];

export default function FaqAccordion() {
  const sectionRef = useRef(null);
  const reduced = useReducedMotion();
  const [openIndex, setOpenIndex] = useState(0);

  useGSAP(
    () => {
      if (reduced || !sectionRef.current) return undefined;
      const rows = sectionRef.current.querySelectorAll("[data-faq-row]");
      gsap.fromTo(
        rows,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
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
      id="faq"
      ref={sectionRef}
      className="mx-auto max-w-[860px] scroll-mt-20 px-4 py-12 text-white sm:px-6 sm:py-24"
    >
      <div className="text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55">FAQ</p>
        <h2 className="font-editorial mt-2 text-[28px] font-normal leading-[1.14] sm:text-[44px]">
          The parts people ask about first
        </h2>
      </div>

      <div className="mt-10 space-y-3">
        {QUESTIONS.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={item.q}
              data-faq-row
              className={`rounded-2xl border transition-all duration-200 backdrop-blur-md ${
                isOpen
                  ? "border-white/30 bg-white/15 shadow-lg"
                  : "border-white/15 bg-white/[0.07] hover:border-white/25 hover:bg-white/10"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FB923C]/50 sm:gap-6 sm:py-5"
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FDBA74]">
                    {item.tag}
                  </span>
                  <span className="text-[15px] font-medium text-white">{item.q}</span>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-white/70 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div className="accordion-panel" data-open={isOpen}>
                <div className="accordion-inner">
                  <p className="max-w-[70ch] px-5 pb-5 text-[14px] leading-7 text-white/75">{item.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
