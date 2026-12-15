"use client";

// 1. external libraries
import Image from "next/image";

// 6. utils
import { cn } from "@/utils/cn";

const AVATAR_BG = [
  "bg-primary-soft text-primary-dark",
  "bg-evidence-soft text-evidence-dark",
  "bg-amber-100 text-amber-800",
  "bg-sky-100 text-sky-700",
  "bg-emerald-100 text-emerald-700",
  "bg-slate-200 text-slate-800",
];

const SIZE_CLASSES = {
  xs: "h-6 w-6 text-[10px]",
  sm: "h-7 w-7 text-xs",
  md: "h-9 w-9 text-sm",
  lg: "h-11 w-11 text-base",
};

const SIZE_PX = { xs: 24, sm: 28, md: 36, lg: 44 };

function getInitials(name = "") {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getColorClass(name = "") {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  }
  return AVATAR_BG[hash % AVATAR_BG.length];
}

export default function Avatar({ name = "", src = "", size = "sm", className = "" }) {
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.sm;
  const px = SIZE_PX[size] || 28;

  if (src) {
    return (
      <Image
        src={src}
        alt={name || "User"}
        title={name}
        width={px}
        height={px}
        className={cn(
          "rounded-full object-cover border border-slate-200 shrink-0",
          sizeClass,
          className
        )}
      />
    );
  }

  return (
    <span
      title={name}
      aria-label={name || "User"}
      className={cn(
        "inline-flex items-center justify-center rounded-full font-semibold shrink-0 select-none",
        sizeClass,
        getColorClass(name),
        className
      )}
    >
      {getInitials(name)}
    </span>
  );
}
