"use client";

// 1. external libraries
import { useState } from "react";
import { ChevronDown } from "lucide-react";

// 2. components
import Reveal from "@/components/ui/Reveal";

const FAQS = [
  {
    q: "What happens if nobody is named as an owner in the meeting?",
    a: "MeetMind highlights the action item in amber as unassigned and keeps it out of the task board until a manager picks a real project member during review.",
  },
  {
    q: "How does it handle mixed Hindi, Marathi and English speech?",
    a: "Audio is transcribed with codemix speech-to-text so sentences that switch languages mid-thought remain intact and searchable.",
  },
  {
    q: "What if the AI extracts a tentative discussion as a decision?",
    a: "Every extracted item starts as a draft. Nothing becomes a task without explicit manager approval, and every claim links straight to the audio timestamp so it can be verified in one click.",
  },
  {
    q: "Who can access recordings and transcripts?",
    a: "All meetings, audio streams and minutes are scoped strictly to members of that project and company. People outside the project cannot see them.",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="mx-auto max-w-[1200px] px-6 py-24 lg:py-[140px]">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-4 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-marketing-muted">
            Edge cases
          </p>
          <h2 className="text-[36px] lg:text-[40px] font-semibold leading-[1.08] tracking-[-0.02em] text-marketing-paper">
            How it handles the hard cases.
          </h2>
          <p className="text-[17px] leading-[28px] text-[#C7CCD8]">
            Built for messy real-world meetings, not scripted demos.
          </p>
        </Reveal>

        <div className="lg:col-span-8 divide-y divide-white/10 rounded-hero border border-white/10 bg-white/[0.03] px-6">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marketing-brand/60 rounded"
                >
                  <span className="text-base font-medium text-marketing-paper">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-marketing-muted transition-transform duration-320 ${
                      isOpen ? "rotate-180 text-marketing-paper" : ""
                    }`}
                  />
                </button>
                <div className="accordion-panel" data-open={isOpen ? "true" : "false"}>
                  <div className="accordion-inner">
                    <p className="pt-3 text-sm leading-6 text-[#C7CCD8]">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
