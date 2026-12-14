"use client";

// 6. utils
import { cn } from "@/utils/cn";

export default function Card({ children, className = "", hoverable = false, ...rest }) {
  return (
    <div
      className={cn(
        "rounded-[22px] border border-white/90 bg-white/90 p-5 shadow-card backdrop-blur-sm",
        hoverable
          ? "transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/25 hover:bg-white hover:shadow-glass"
          : "",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
