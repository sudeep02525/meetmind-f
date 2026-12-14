"use client";

// 1. external libraries
import { Suspense, useState } from "react";
import Link from "next/link";
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import { Mic } from "lucide-react";

// 2. components
import MeetingList from "@/components/meetings/MeetingList";
import ProjectTabs from "@/components/projects/ProjectTabs";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import Pagination from "@/components/ui/Pagination";
import SearchInput from "@/components/ui/SearchInput";
import Skeleton from "@/components/ui/Skeleton";

// 3. hooks
import useDebounce from "@/hooks/useDebounce";
import useMeetings from "@/hooks/useMeetings";
import usePermission from "@/hooks/usePermission";
import useProject from "@/hooks/useProject";

// 6. utils
import { messageFor } from "@/utils/errors";

function ProjectMeetingsContent() {
  const params = useParams();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const projectId = params?.projectId;
  const { canCreateMeeting } = usePermission(projectId);

  const [status, setStatus] = useState(searchParams.get("status") || "");
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [page, setPage] = useState(Number(searchParams.get("page") || 1));

  const debouncedSearch = useDebounce(search.trim(), 300);

  const updateUrl = (next) => {
    const p = new URLSearchParams(searchParams.toString());
    Object.entries(next).forEach(([k, v]) => {
      if (!v || (k === "page" && Number(v) === 1)) p.delete(k);
      else p.set(k, String(v));
    });
    const qs = p.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const projectQuery = useProject(projectId);
  const meetingsQuery = useMeetings(projectId, {
    status: status || undefined,
    search: debouncedSearch || undefined,
    page,
    limit: 15,
  });

  if (projectQuery.isLoading) {
    return <Skeleton variant="table-row" count={5} />;
  }

  if (projectQuery.isError) {
    return (
      <ErrorState
        message={messageFor(projectQuery.error)}
        onRetry={() => projectQuery.refetch()}
      />
    );
  }

  const project = projectQuery.data?.project || projectQuery.data;
  const items = meetingsQuery.data?.items || [];
  const meta = meetingsQuery.data?.meta;

  const filteredItems = search.trim()
    ? items.filter((m) =>
        m.title?.toLowerCase().includes(search.trim().toLowerCase())
      )
    : items;

  return (
    <div className="space-y-6">
      <ProjectTabs project={project} />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={search}
          onChange={(val) => {
            setSearch(val);
            setPage(1);
            updateUrl({ search: val.trim(), page: 1 });
          }}
          placeholder="Search meetings by title..."
          loading={meetingsQuery.isFetching}
          className="w-full sm:max-w-xs"
          ariaLabel="Search meetings"
        />

        <select
          aria-label="Filter meetings by status"
          value={status}
          onChange={(e) => {
            const val = e.target.value;
            setStatus(val);
            setPage(1);
            updateUrl({ status: val, page: 1 });
          }}
          className="h-10 rounded-full border border-slateink/15 bg-white/90 px-4 text-sm text-ink focus:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
        >
          <option value="">All statuses</option>
          <option value="draft_ready">Needs review</option>
          <option value="in_review">In review</option>
          <option value="approved">Approved</option>
          <option value="transcribing">Transcribing</option>
          <option value="analyzing">Analysing</option>
          <option value="failed">Failed</option>
        </select>
      </div>

      {meetingsQuery.isLoading ? (
        <Skeleton variant="table-row" count={5} />
      ) : meetingsQuery.isError ? (
        <ErrorState
          message={messageFor(meetingsQuery.error)}
          onRetry={() => meetingsQuery.refetch()}
        />
      ) : filteredItems.length === 0 ? (
        <EmptyState
          icon={Mic}
          title="No meetings yet"
          description="Record or upload your first meeting to get a transcript, decisions and tasks."
          action={
            canCreateMeeting ? (
              <Link href={`/projects/${projectId}/meetings/new`}>
                <Button icon={Mic}>New meeting</Button>
              </Link>
            ) : null
          }
        />
      ) : (
        <>
          <MeetingList meetings={filteredItems} projectId={projectId} />
          <Pagination
            meta={meta}
            onPageChange={(nextPage) => {
              setPage(nextPage);
              updateUrl({ page: nextPage });
            }}
          />
        </>
      )}
    </div>
  );
}

export default function ProjectMeetingsPage() {
  return (
    <Suspense fallback={<Skeleton variant="table-row" count={5} />}>
      <ProjectMeetingsContent />
    </Suspense>
  );
}
