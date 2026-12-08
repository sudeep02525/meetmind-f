"use client";

// 1. external libraries
import { ChevronLeft, ChevronRight } from "lucide-react";

// 2. components
import Button from "./Button";

export default function Pagination({ meta, onPageChange }) {
  const page = Number(meta?.page || 1);
  const totalPages = Number(meta?.totalPages || 1);
  const total = Number(meta?.total || 0);

  if (totalPages <= 1) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
      <p className="text-xs text-muted tabular-nums">
        Page {page} of {totalPages} ({total} total)
      </p>
      <div className="flex items-center gap-2">
        <Button
          variant="secondary"
          size="sm"
          icon={ChevronLeft}
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          Previous
        </Button>
        <Button
          variant="secondary"
          size="sm"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
