"use client";

// 6. utils
import { cn } from "@/utils/cn";

export default function Card({
  children,
  className = "",
  hoverable = false,
  animate = false,
  ...rest
}) {
  return (
    <div
      className={cn(
        "rounded-[20px] border border-slate-200/85 bg-white/95 p-5 shadow-[0_6px_24px_-10px_rgba(15,38,66,0.08)]",
        animate ? "animate-fadeIn" : "",
        hoverable
          ? "transition-all duration-200 ease-enter hover:-translate-y-0.5 hover:border-sky-400/50 hover:shadow-[0_14px_30px_-14px_rgba(15,38,66,0.14)]"
          : "",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
