"use client";

// 1. external libraries
import { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { FileText, Download, CalendarDays, ArrowRight } from "lucide-react";

// 2. components
import PageHeader from "@/components/layout/PageHeader";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import SearchInput from "@/components/ui/SearchInput";
import Select from "@/components/ui/Select";
import Skeleton from "@/components/ui/Skeleton";
import StatusPill from "@/components/ui/StatusPill";

// 3. hooks
import useDebounce from "@/hooks/useDebounce";

// 5. services
import { getMomHistory } from "@/services/momService";

// 6. utils
import { messageFor } from "@/utils/errors";
import { formatDateTime, formatDuration } from "@/utils/format";
import { API_URL } from "@/constants/api.constants";
import { queryKeys } from "@/constants/queryKeys";

const STATUS_OPTIONS = [
  { value: "", label: "All MOMs" },
  { value: "approved", label: "Approved only" },
  { value: "draft_ready", label: "Waiting for review" },
];

export default function MomHistoryView({ title, subtitle } = {}) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebounce(search, 350);

  const filters = { search: debouncedSearch, status, page, limit: 10 };

  const historyQuery = useQuery({
    queryKey: queryKeys.momHistory(filters),
    queryFn: () => getMomHistory(filters),
    keepPreviousData: true,
  });

  const items = historyQuery.data?.items || [];
  const meta = historyQuery.data?.meta || { page: 1, totalPages: 1, total: 0 };

  return (
    <div className="space-y-6">
      <PageHeader
        title={title || "MOM history"}
        subtitle={subtitle || "Every minutes-of-meeting generated for your projects, newest first."}
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="sm:max-w-xs sm:flex-1">
          <SearchInput
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Search by meeting title"
            ariaLabel="Search minutes of meeting"
          />
        </div>
        <div className="sm:w-56">
          <Select
            value={status}
            onChange={(event) => {
              setStatus(event.target.value);
              setPage(1);
            }}
            aria-label="Filter by status"
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {historyQuery.isLoading ? (
        <div className="space-y-3">
          <Skeleton variant="card" count={3} />
        </div>
      ) : historyQuery.isError ? (
        <ErrorState
          message={messageFor(historyQuery.error)}
          onRetry={() => historyQuery.refetch()}
        />
      ) : items.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No minutes yet"
          description="Create a meeting in a project and the minutes will show up here once they are generated."
          action={
            <Link href="/projects">
              <Button variant="secondary">Go to projects</Button>
            </Link>
          }
        />
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <article
              key={item.meetingId}
              className="rounded-2xl border border-line bg-surface p-4 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-5"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusPill status={item.status} />
                    {item.project ? (
                      <Badge tone="muted">{item.project.key || item.project.name}</Badge>
                    ) : null}
                  </div>

                  <h3 className="mt-2 truncate text-base font-semibold text-ink">
                    {item.title}
                  </h3>

                  <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                    <span className="inline-flex items-center gap-1">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {formatDateTime(item.meetingDate)}
                    </span>
                    {item.durationSec ? <span>{formatDuration(item.durationSec)}</span> : null}
                  </p>

                  <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-600">
                    <span>{item.counts.decisions} decisions</span>
                    <span>·</span>
                    <span>{item.counts.actionItems} action items</span>
                    <span>·</span>
                    <span>{item.counts.openQuestions} open questions</span>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={`${API_URL.replace(/\/+$/, "")}/meetings/${item.meetingId}/mom.pdf${
                      item.isApproved ? "" : "?draft=true"
                    }`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Button variant="secondary" size="sm" icon={Download}>
                      PDF
                    </Button>
                  </a>
                  <Link href={`/meetings/${item.meetingId}`}>
                    <Button variant="primary" size="sm" icon={ArrowRight}>
                      Open MOM
                    </Button>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {meta.totalPages > 1 ? (
        <div className="flex items-center justify-between text-sm text-muted">
          <span>
            Page {meta.page} of {meta.totalPages} · {meta.total} MOM
            {meta.total === 1 ? "" : "s"}
          </span>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              disabled={meta.page <= 1}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
            >
              Previous
            </Button>
            <Button
              variant="secondary"
              size="sm"
              disabled={meta.page >= meta.totalPages}
              onClick={() => setPage((current) => current + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
