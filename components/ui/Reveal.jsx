"use client";

// 3. hooks
import useInView from "@/hooks/useInView";

// 6. utils
import { cn } from "@/utils/cn";

const DELAY_CLASSES = {
  0: "",
  70: "delay-[70ms]",
  120: "delay-[120ms]",
  140: "delay-[140ms]",
  210: "delay-[210ms]",
  280: "delay-[280ms]",
  350: "delay-[350ms]",
  420: "delay-[420ms]",
  490: "delay-[490ms]",
};

export default function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}) {
  const { ref, inView } = useInView();
  const delayClass = DELAY_CLASSES[delay] || (delay > 0 ? "delay-[120ms]" : "");

  return (
    <Tag
      ref={ref}
      className={cn(
        "reveal",
        inView ? "is-visible" : "",
        delayClass,
        className
      )}
    >
      {children}
    </Tag>
  );
}
