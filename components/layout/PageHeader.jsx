"use client";

// 1. external libraries
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PageHeader({
  title,
  subtitle,
  action = null,
  backHref = "",
  backLabel = "Back",
  badge = null,
}) {
  return (
    <div className="space-y-2.5">
      {backHref ? (
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 rounded-full border border-slateink/10 bg-white/80 px-3 py-1 text-xs font-medium text-slateink/75 shadow-sm transition-colors hover:bg-white hover:text-slateink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{backLabel}</span>
        </Link>
      ) : null}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-display text-[30px] leading-[1.12] text-slateink sm:text-[38px]">
              {title}
            </h1>
            {badge}
          </div>
          {subtitle ? <p className="mt-1 text-sm text-slateink/65">{subtitle}</p> : null}
        </div>
        {action ? <div className="flex shrink-0 flex-wrap items-center gap-2">{action}</div> : null}
      </div>
    </div>
  );
}
