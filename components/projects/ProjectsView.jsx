"use client";

// 1. external libraries
import { Suspense, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, FolderKanban, Plus } from "lucide-react";

// 2. components
import PageHeader from "@/components/layout/PageHeader";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectForm from "@/components/projects/ProjectForm";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import Pagination from "@/components/ui/Pagination";
import SearchInput from "@/components/ui/SearchInput";
import Skeleton from "@/components/ui/Skeleton";

// 3. hooks
import useDebounce from "@/hooks/useDebounce";
import usePermission from "@/hooks/usePermission";
import useProjects from "@/hooks/useProjects";

// 6. utils
import { messageFor } from "@/utils/errors";

function ProjectsContent({ title, subtitle }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { canCreateProject } = usePermission();

  const initialSearch = searchParams.get("search") || "";
  const initialStatus = searchParams.get("status") || "active";
  const initialPage = Number(searchParams.get("page") || 1);

  const [search, setSearch] = useState(initialSearch);
  const [status, setStatus] = useState(initialStatus);
  const [page, setPage] = useState(initialPage);
  const [createOpen, setCreateOpen] = useState(false);

  const debouncedSearch = useDebounce(search.trim(), 300);

  const updateUrlParams = (next) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(next).forEach(([k, v]) => {
      if (!v || (k === "page" && Number(v) === 1)) params.delete(k);
      else params.set(k, String(v));
    });
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const projectsQuery = useProjects({
    search: debouncedSearch || undefined,
    status: status === "all" ? undefined : status,
    page,
    limit: 12,
  });

  const items = useMemo(() => projectsQuery.data?.items || [], [projectsQuery.data]);
  const meta = projectsQuery.data?.meta;

  const filteredItems = useMemo(() => {
    if (!search.trim()) return items;
    const q = search.trim().toLowerCase();
    return items.filter(
      (p) =>
        p.name?.toLowerCase().includes(q) ||
        p.key?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q)
    );
  }, [items, search]);

  return (
    <div className="space-y-6">
      <PageHeader
        title={title || "Projects"}
        subtitle={subtitle || "Workspaces for your team's meetings, approved minutes and tasks."}
        action={
          canCreateProject ? (
            <Button icon={Plus} onClick={() => setCreateOpen(true)}>
              New project
            </Button>
          ) : null
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={search}
          onChange={(val) => {
            setSearch(val);
            setPage(1);
            updateUrlParams({ search: val.trim(), page: 1 });
          }}
          placeholder="Search projects by name or key..."
          loading={projectsQuery.isFetching}
          className="w-full sm:max-w-xs"
          ariaLabel="Search projects"
        />

        <div className="relative">
          <select
            aria-label="Filter projects by status"
            value={status}
            onChange={(e) => {
              const val = e.target.value;
              setStatus(val);
              setPage(1);
              updateUrlParams({ status: val, page: 1 });
            }}
            className="h-10 appearance-none rounded-full border border-slate-200 bg-white/95 pl-4 pr-9 text-sm font-medium text-slate-900 shadow-sm transition-colors hover:border-slate-300 focus:border-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/30"
          >
            <option value="active">Active projects</option>
            <option value="archived">Archived projects</option>
            <option value="all">All projects</option>
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
            aria-hidden="true"
          />
        </div>
      </div>

      {projectsQuery.isLoading ? (
        <Skeleton variant="card" count={6} />
      ) : projectsQuery.isError ? (
        <ErrorState
          message={messageFor(projectsQuery.error)}
          onRetry={() => projectsQuery.refetch()}
        />
      ) : filteredItems.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title={search ? `No projects match "${search}"` : "No projects yet"}
          description={
            canCreateProject
              ? "Create a project or ask your admin to add you to an existing one."
              : "You are not on a project yet. Ask your admin to add you."
          }
          action={
            canCreateProject && !search ? (
              <Button icon={Plus} onClick={() => setCreateOpen(true)}>
                Create project
              </Button>
            ) : null
          }
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((project) => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>
          <Pagination
            meta={meta}
            onPageChange={(nextPage) => {
              setPage(nextPage);
              updateUrlParams({ page: nextPage });
            }}
          />
        </>
      )}

      <ProjectForm
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={(p) => {
          if (p?._id) router.push(`/projects/${p._id}`);
        }}
      />
    </div>
  );
}

export default function ProjectsView({ title, subtitle } = {}) {
  return (
    <Suspense fallback={<Skeleton variant="card" count={6} />}>
      <ProjectsContent title={title} subtitle={subtitle} />
    </Suspense>
  );
}
