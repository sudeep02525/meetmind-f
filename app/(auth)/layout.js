// 1. external libraries
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AuthLayout({ children }) {
  return (
    <div className="marketing-shell marketing-bokeh relative flex min-h-screen flex-col justify-between overflow-hidden px-4 py-5 text-slateink sm:px-6 sm:py-6">
      <header className="relative z-10 mx-auto w-full max-w-[1180px]">
        <div className="glass flex h-14 items-center justify-between rounded-full px-3 sm:px-4">
          <Link href="/" className="flex items-center gap-2.5 pl-1">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-[13px] font-bold text-white">
              M
            </span>
            <span className="font-display text-lg text-slateink">MeetMind</span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/75 px-3.5 py-1.5 text-[13px] font-medium text-slateink transition-all duration-200 hover:bg-white active:scale-[0.98]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to home</span>
          </Link>
        </div>
      </header>

      <main className="relative z-10 my-auto py-8 sm:py-10">{children}</main>

      <footer className="relative z-10 mx-auto w-full max-w-[1180px] text-center text-[12px] text-slateink/55">
        MeetMind · Decisions with evidence, tasks with owners.
      </footer>
    </div>
  );
}
