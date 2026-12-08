// 1. external libraries
import Link from "next/link";
import { FileQuestion } from "lucide-react";

// 2. components
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas px-4">
      <div className="w-full max-w-md rounded-card border border-line bg-surface p-8 text-center shadow-card">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-muted">
          <FileQuestion className="h-6 w-6" />
        </div>
        <h1 className="text-xl font-semibold text-ink">Page not found</h1>
        <p className="mt-2 text-sm text-muted">
          This item may have been deleted, or you no longer have access to it.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/dashboard">
            <Button variant="primary">Go to dashboard</Button>
          </Link>
          <Link href="/projects">
            <Button variant="secondary">View projects</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
