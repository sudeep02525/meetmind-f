"use client";

// 2. components
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import Skeleton from "@/components/ui/Skeleton";

// 3. hooks
import useAuth from "@/hooks/useAuth";

export default function AppShell({ children }) {
  const { user } = useAuth({ required: true });

  if (!user) {
    return (
      <div className="min-h-screen bg-canvas flex">
        <div className="hidden lg:block lg:w-60 border-r border-line bg-surface p-5">
          <Skeleton variant="line" count={6} />
        </div>
        <div className="flex-1">
          <div className="h-16 border-b border-line bg-surface" />
          <div className="mx-auto w-full max-w-7xl px-6 py-6 space-y-6">
            <Skeleton variant="card" count={3} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas">
      <Sidebar />
      <div className="lg:pl-60 flex min-h-screen flex-col">
        <Topbar />
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 space-y-6">
          {children}
        </main>
      </div>
    </div>
  );
}
