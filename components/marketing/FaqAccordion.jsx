"use client";

// 1. external libraries
import { useState } from "react";
import { Plus } from "lucide-react";

const QUESTIONS = [
  {
    q: "What happens if the AI gets something wrong?",
    a: "Nothing becomes official automatically. Every decision, question and action item is created as a draft, and a manager confirms or rejects each one before the minutes are approved. Owners and due dates are resolved against real project members and real dates — if they cannot be, the item stays pending instead of guessing.",
  },
  {
    q: "Does it work with Hindi, Marathi and English in one sentence?",
    a: "Yes. Speech is transcribed in code-mixed mode, so a line like \u201clogin page almost complete hai, Riya Wednesday tak finish karegi\u201d stays as spoken instead of being forced into one language. Names and project vocabulary are passed as key terms to improve accuracy.",
  },
  {
    q: "Can I check where a decision came from?",
    a: "Every decision and task carries evidence: the transcript segment, the speaker and the timestamp. Click it and the transcript scrolls to that line and the audio plays from that second.",
  },
  {
    q: "Who can see a meeting?",
    a: "Only members of that project, plus company admins. Audio is served through an authenticated route, never a public link, and every meeting stores the consent confirmation from the person who recorded it.",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="mx-auto max-w-[900px] scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slateink/50">Questions</p>
      <h2 className="mt-3 font-display text-[30px] leading-[1.16] text-slateink sm:text-[38px] lg:text-[42px]">
        The parts people ask about first
      </h2>

      <div className="mt-8 divide-y divide-slateink/10 border-y border-slateink/10 sm:mt-10">
        {QUESTIONS.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={item.q}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 sm:gap-6 sm:py-5"
              >
                <span className="text-[15px] font-medium text-slateink">{item.q}</span>
                <Plus
                  className={`h-4 w-4 shrink-0 text-slateink/50 transition-transform duration-320 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                />
              </button>
              <div className="accordion-panel" data-open={isOpen}>
                <div className="accordion-inner">
                  <p className="max-w-[70ch] pb-6 text-[14px] leading-7 text-slateink/70">{item.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
