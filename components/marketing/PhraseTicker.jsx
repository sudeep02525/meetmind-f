"use client";

// 1. external libraries
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FileCheck, Languages } from "lucide-react";

// 3. hooks
import useReducedMotion from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const ROW_ONE = [
  {
    text: "Login page almost complete hai",
    tone: "pink",
    speaker: "Speaker 1 · Riya",
    time: "03:02",
    output: "Highlight · Login implementation nearing completion",
  },
  {
    text: "Riya Wednesday tak finish karegi",
    tone: "purple",
    speaker: "Speaker 1 · Riya",
    time: "03:06",
    output: "Task draft · Complete login page (Due Wednesday)",
  },
  {
    text: "Testing kal se start",
    tone: "green",
    speaker: "Speaker 2 · Aman",
    time: "03:11",
    output: "Action item · Start QA testing tomorrow",
  },
  {
    text: "Friday launch confirm nahi hai",
    tone: "blue",
    speaker: "Speaker 1 · Riya",
    time: "03:20",
    output: "Open question · Is Friday launch confirmed?",
  },
  {
    text: "Payment module Razorpay pe",
    tone: "peach",
    speaker: "Speaker 2 · Aman",
    time: "12:41",
    output: "Decision · Payment gateway stays on Razorpay",
  },
];

const ROW_TWO = [
  {
    text: "Dashboard pe kaam chalu hai",
    tone: "green",
    speaker: "Speaker 3 · Neha",
    time: "05:18",
    output: "Highlight · Dashboard layout work in progress",
  },
  {
    text: "Aman testing start karega",
    tone: "blue",
    speaker: "Speaker 4 · Sudeep",
    time: "06:04",
    output: "Assigned owner · Aman (resolved from project members)",
  },
  {
    text: "Design review Thursday ko",
    tone: "pink",
    speaker: "Speaker 3 · Neha",
    time: "07:45",
    output: "Action item · Design review scheduled for Thursday",
  },
  {
    text: "Meeting ke baad task assign hoga",
    tone: "peach",
    speaker: "Speaker 4 · Sudeep",
    time: "09:12",
    output: "Rule · Manager approves drafts before board creation",
  },
  {
    text: "Sab decisions evidence ke saath",
    tone: "purple",
    speaker: "Speaker 4 · Sudeep",
    time: "10:30",
    output: "Evidence · Every decision links to exact transcript quote",
  },
];

const TONES = {
  pink: "bg-[#FDE3E7] text-[#8A3B4B] ring-[#FDE3E7]",
  purple: "bg-[#EDE6FB] text-[#5B3E8F] ring-[#EDE6FB]",
  green: "bg-[#E2F5E7] text-[#2F6B45] ring-[#E2F5E7]",
  blue: "bg-[#E1EFFA] text-[#2C5C82] ring-[#E1EFFA]",
  peach: "bg-[#FCEBD9] text-[#8A5326] ring-[#FCEBD9]",
};

function Row({ items, reverse = false, selectedText, onSelect }) {
  const track = [...items, ...items];
  return (
    <div className="marquee">
      <div className={`marquee-track ${reverse ? "reverse" : ""}`}>
        {track.map((item, index) => {
          const isSelected = selectedText === item.text;
          return (
            <button
              key={`${item.text}-${index}`}
              type="button"
              onClick={() => onSelect(item)}
              aria-hidden={index >= items.length}
              tabIndex={index >= items.length ? -1 : 0}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm ${
                TONES[item.tone]
              } ${isSelected ? "ring-2 ring-brand ring-offset-1" : ""}`}
            >
              {item.text}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function PhraseTicker() {
  const sectionRef = useRef(null);
  const reduced = useReducedMotion();
  const [selected, setSelected] = useState(ROW_ONE[1]);

  useGSAP(
    () => {
      if (reduced || !sectionRef.current) return undefined;
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
            once: true,
          },
        }
      );
      return undefined;
    },
    { scope: sectionRef, dependencies: [reduced] }
  );

  return (
    <section
      ref={sectionRef}
      className="space-y-4 border-y border-white/80 bg-white/50 py-8 backdrop-blur-sm"
      aria-label="Example lines from real meetings"
    >
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-2 px-4 text-[11px] text-slateink/60 sm:px-6">
        <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.16em]">
          <Languages className="h-3.5 w-3.5 text-brand" /> Code-mixed Hindi · Marathi · English
        </span>
        <span>Click any spoken phrase to inspect extracted output</span>
      </div>

      <div className="space-y-3">
        <Row items={ROW_ONE} selectedText={selected.text} onSelect={setSelected} />
        <Row items={ROW_TWO} reverse selectedText={selected.text} onSelect={setSelected} />
      </div>

      <div className="mx-auto max-w-[1180px] px-4 pt-1 sm:px-6">
        <div
          key={selected.text}
          className="animate-fadeIn flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-line bg-white/90 px-4 py-2.5 text-[12px] shadow-card"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#E8F6F3] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-evidence">
              {selected.time}
            </span>
            <span className="font-semibold text-slateink">{selected.speaker}:</span>
            <span className="italic text-slateink/75">&ldquo;{selected.text}&rdquo;</span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-medium text-brand-dark">
            <FileCheck className="h-3.5 w-3.5 text-evidence" />
            {selected.output}
          </span>
        </div>
      </div>
    </section>
  );
}
