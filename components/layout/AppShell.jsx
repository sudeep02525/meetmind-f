"use client";

// 2. components
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import ErrorState from "@/components/ui/ErrorState";
import Skeleton from "@/components/ui/Skeleton";

// 3. hooks
import useAuth from "@/hooks/useAuth";

export default function AppShell({ children }) {
  const { user, error, refetch } = useAuth({ required: true });

  if (!user) {
    if (error) {
      return (
        <div className="app-shell marketing-bokeh flex min-h-screen items-center justify-center p-6">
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
        <div className="hidden border-r border-slateink/10 bg-white/75 p-5 backdrop-blur-xl lg:block lg:w-64">
          <Skeleton variant="line" count={6} />
        </div>
        <div className="flex-1">
          <div className="h-16 border-b border-slateink/10 bg-white/70 backdrop-blur-xl" />
          <div className="mx-auto w-full max-w-7xl space-y-6 px-6 py-6">
            <Skeleton variant="card" count={3} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell marketing-bokeh relative min-h-screen overflow-x-clip text-slateink">
      <Sidebar />
      <div className="relative z-10 flex min-h-screen flex-col lg:pl-64">
        <Topbar />
        <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-6 sm:px-6 sm:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
