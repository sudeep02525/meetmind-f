"use client";

// 1. external libraries
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { ChevronDown, LogOut } from "lucide-react";

// 2. components
import Avatar from "@/components/ui/Avatar";
import RoleBadge from "@/components/ui/RoleBadge";

// 4. store
import useAuthStore from "@/store/authStore";
import { toast } from "@/store/uiStore";

// 5. services
import { logout } from "@/services/authService";
import { setIntentionalLogout } from "@/services/axiosInstance";

export default function UserMenu() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { user, clear } = useAuthStore();
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const onOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const handleLogout = async () => {
    setSigningOut(true);
    setIntentionalLogout(true);
    useAuthStore.getState().setSigningOut(true);
    await queryClient.cancelQueries();
    try {
      await logout();
    } catch {
      // Clear local state regardless of network failure on logout
    } finally {
      clear();
      queryClient.removeQueries();
      setOpen(false);
      setSigningOut(false);
      toast.success("Signed out");
      router.replace("/login");
    }
  };

  if (!user) return null;

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex min-h-[44px] sm:min-h-0 items-center gap-2 rounded-xl border border-transparent px-2.5 py-1.5 text-left transition-colors hover:border-slate-200 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
        aria-expanded={open}
      >
        <Avatar name={user.name} src={user.avatarUrl} size="sm" />
        <div className="hidden min-w-0 sm:block">
          <p className="max-w-[120px] truncate text-xs font-medium text-slate-900">
            {user.name}
          </p>
        </div>
        <ChevronDown className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
      </button>

      {open ? (
        <div className="absolute right-0 z-40 mt-2 w-60 rounded-card border border-slate-200 bg-white p-2 shadow-glass">
          <div className="space-y-1 border-b border-slate-200 px-3 py-2.5">
            <p className="truncate text-sm font-medium text-slate-900">{user.name}</p>
            <p className="truncate text-xs text-slate-500">{user.email}</p>
            <div className="pt-1">
              <RoleBadge role={user.role} />
            </div>
          </div>
          <button
            type="button"
            disabled={signingOut}
            onClick={handleLogout}
            className="mt-1 flex min-h-[44px] sm:min-h-0 w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-danger hover:bg-red-50 disabled:opacity-60"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>{signingOut ? "Signing out..." : "Sign out"}</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
