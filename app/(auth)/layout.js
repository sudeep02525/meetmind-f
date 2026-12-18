// 1. external libraries
import Link from "next/link";

// 2. components
import BrandLogo from "@/components/ui/BrandLogo";

export default function AuthLayout({ children }) {
  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-x-clip bg-[linear-gradient(175deg,#BFE2F7_0%,#E2F2FC_38%,#F5FAFE_75%,#FFFFFF_100%)] text-slate-900">
      {/* Topographic contour lines matching the landing page hero */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <svg
          viewBox="0 0 1600 1000"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          className="h-full w-full opacity-[0.07]"
        >
          <g stroke="#0F243D" strokeWidth="1.2">
            <path d="M-120 180C180 60 420 260 720 140C1020 20 1280 200 1720 100" />
            <path d="M-100 280C200 150 450 360 760 230C1070 100 1310 300 1740 190" />
            <path d="M-80 390C230 250 490 470 810 330C1130 190 1350 400 1760 290" />
            <path d="M220 560C440 440 700 460 880 580C1060 700 940 920 700 940C460 960 100 760 220 560Z" />
            <path d="M290 590C470 490 680 510 830 610C980 710 880 880 680 895C480 910 190 750 290 590Z" />
            <path d="M-120 840C210 700 490 940 820 800C1150 660 1390 880 1740 750" />
          </g>
        </svg>
      </div>

      {/* Atmospheric sun & cloud glows matching landing page */}
      <div
        aria-hidden="true"
        className="tm-sun-glow pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full opacity-90 sm:h-[420px] sm:w-[420px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-96 w-96 rounded-full bg-white/50 blur-3xl"
      />

      {/* Full-width glassmorphic navbar matching landing page */}
      <header className="sticky top-0 z-40 h-16 w-full border-b border-white/60 bg-white/65 shadow-[0_8px_28px_-12px_rgba(15,38,66,0.15),inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-2xl backdrop-saturate-150">
        <nav
          aria-label="Main"
          className="relative flex h-full w-full items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8 lg:px-12"
        >
          <Link href="/" className="flex shrink-0 items-center">
            <BrandLogo height={30} priority />
          </Link>

          <div className="hidden items-center gap-6 md:flex lg:gap-8">
            <Link
              href="/#how"
              className="whitespace-nowrap text-[13px] font-medium text-slate-900/80 transition-colors duration-200 hover:text-slate-950"
            >
              How it works
            </Link>
            <Link
              href="/#story"
              className="whitespace-nowrap text-[13px] font-medium text-slate-900/80 transition-colors duration-200 hover:text-slate-950"
            >
              Interactive Demo
            </Link>
            <Link
              href="/#evidence"
              className="whitespace-nowrap text-[13px] font-medium text-slate-900/80 transition-colors duration-200 hover:text-slate-950"
            >
              Privacy
            </Link>
            <Link
              href="/#faq"
              className="whitespace-nowrap text-[13px] font-medium text-slate-900/80 transition-colors duration-200 hover:text-slate-950"
            >
              FAQ
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            <Link
              href="/login"
              className="whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-medium text-slate-900/85 transition-colors duration-200 hover:bg-white/40 hover:text-slate-950"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="whitespace-nowrap rounded-full bg-[#E85D2F] px-4 py-2 text-[12px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#D54E21] active:scale-[0.98] sm:px-5 sm:text-[13px]"
            >
              Try for free
            </Link>
          </div>
        </nav>
      </header>

      <main className="relative z-10 my-auto px-4 py-4 sm:px-6 sm:py-6">{children}</main>
    </div>
  );
}
