// 1. external libraries
import Link from "next/link";

export default function AuthLayout({ children }) {
  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-x-clip bg-[linear-gradient(168deg,#8bc8ed_0%,#b6dff7_24%,#77b4dd_58%,#224a6b_100%)] text-slate-900">
      {/* Subtle morning sky & sun glow matching landing page */}
      <div
        aria-hidden="true"
        className="tm-sun-glow pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full opacity-90 sm:h-[420px] sm:w-[420px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-white/30 blur-3xl"
      />

      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
        <nav
          aria-label="Main"
          className="relative mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-2 rounded-full border border-white/80 bg-white/90 px-4 shadow-glass backdrop-blur-xl sm:gap-3 sm:px-5"
        >
          <Link href="/" className="flex shrink-0 items-center gap-2 pl-1 sm:gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E85D2F] text-[13px] font-bold text-white shadow-sm">
              M
            </span>
            <span className="font-editorial text-[20px] font-medium text-slate-900">
              MeetMind
            </span>
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              href="/login"
              className="whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium text-slate-800/80 transition-colors duration-200 hover:text-slate-950 sm:px-3.5"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="whitespace-nowrap rounded-full bg-[#E85D2F] px-3.5 py-2 text-[12px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#D54E21] active:scale-[0.98] sm:px-4 sm:text-[13px]"
            >
              Try for free
            </Link>
          </div>
        </nav>
      </header>

      <main className="relative z-10 my-auto px-4 py-6 sm:px-6 sm:py-10">{children}</main>

      <footer className="relative z-10 mx-auto w-full max-w-[1240px] px-4 pb-5 text-center text-[12px] text-white/80 sm:px-6">
        MeetMind · Consent-first meetings, evidence-linked minutes, tracked tasks.
      </footer>
    </div>
  );
}
