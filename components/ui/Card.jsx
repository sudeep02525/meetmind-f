"use client";

// 6. utils
import { cn } from "@/utils/cn";

export default function Card({ children, className = "", hoverable = false, ...rest }) {
  return (
    <div
      className={cn(
        "rounded-card border border-line bg-surface shadow-card p-5",
        hoverable ? "transition-all duration-200 hover:border-primary/40 hover:shadow-md" : "",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
