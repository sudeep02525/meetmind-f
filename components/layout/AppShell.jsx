"use client";

// 1. external libraries
import { usePathname } from "next/navigation";

// 2. components
import Sidebar, { MobileBottomNav } from "./Sidebar";
import Topbar from "./Topbar";
import ErrorState from "@/components/ui/ErrorState";
import Skeleton from "@/components/ui/Skeleton";

// 3. hooks
import useAuth from "@/hooks/useAuth";

// 4. store
import useAuthStore from "@/store/authStore";

export default function AppShell({ children }) {
  const pathname = usePathname();
  const signingOut = useAuthStore((s) => s.signingOut);
  const { user, error, refetch } = useAuth({ required: true });

  if (!user) {
    if (error && !signingOut) {
      return (
        <div className="app-shell flex min-h-screen items-center justify-center p-6">
          <div className="w-full max-w-md">
            <ErrorState
              message={error.message || "Could not verify your session."}
              onRetry={() => refetch()}
            />
          </div>
        </div>
      );
    }

    return (
      <div className="app-shell flex min-h-screen">
        <div className="hidden border-r border-slate-200/80 bg-white/90 p-5 lg:block lg:w-64">
          <Skeleton variant="line" count={6} />
        </div>
        <div className="flex-1">
          <div className="h-16 border-b border-slate-200/80 bg-white/90" />
          <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6">
            <Skeleton variant="stats" count={4} />
            <Skeleton variant="card" count={3} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell relative min-h-screen overflow-x-clip text-slate-900">
      <Sidebar />
      <div className="relative z-10 flex min-h-screen flex-col lg:pl-64">
        <Topbar />
        <main
          key={pathname}
          className="animate-fadeIn mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-6 pb-24 sm:px-6 sm:py-8 lg:pb-8"
        >
          {children}
        </main>
      </div>
      <MobileBottomNav />
    </div>
  );
}
