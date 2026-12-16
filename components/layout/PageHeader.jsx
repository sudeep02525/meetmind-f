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
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600 shadow-sm transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40 sm:min-h-0"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
          <span>{backLabel}</span>
        </Link>
      ) : null}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-editorial text-[28px] font-normal tracking-[-0.015em] text-slate-900 sm:text-[34px]">
              {title}
            </h1>
            {badge}
          </div>
          {subtitle ? <p className="mt-1 text-sm text-slate-600">{subtitle}</p> : null}
        </div>
        {action ? <div className="flex shrink-0 flex-wrap items-center gap-2">{action}</div> : null}
      </div>
    </div>
  );
}
