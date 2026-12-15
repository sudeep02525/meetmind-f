"use client";

// 3. hooks
import useFadeIn from "@/hooks/useFadeIn";

// 6. utils
import { cn } from "@/utils/cn";

export default function Card({
  children,
  className = "",
  hoverable = false,
  animate = false,
  ...rest
}) {
  const ref = useFadeIn({ enabled: animate });

  return (
    <div
      ref={animate ? ref : undefined}
      className={cn(
        "rounded-card border border-slate-200 bg-surface p-5 shadow-card",
        hoverable
          ? "transition-transform duration-200 ease-enter hover:-translate-y-0.5 hover:border-primary/30"
          : "",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
