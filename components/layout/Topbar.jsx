"use client";

// 1. external libraries
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { CheckSquare, FileText, Menu, MessageSquareQuote } from "lucide-react";

// 2. components
import NotificationBell from "./NotificationBell";
import UserMenu from "./UserMenu";
import SearchInput from "@/components/ui/SearchInput";

// 3. hooks
import useDebounce from "@/hooks/useDebounce";

// 4. store
import useUiStore from "@/store/uiStore";

// 5. services
import { searchMemory } from "@/services/searchService";

// 7. constants
import { queryKeys } from "@/constants/queryKeys";

export default function Topbar() {
  const router = useRouter();
  const { openSidebar } = useUiStore();
  const [searchText, setSearchText] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const debounced = useDebounce(searchText.trim(), 300);
  const boxRef = useRef(null);

  const searchQuery = useQuery({
    queryKey: queryKeys.search(debounced),
    queryFn: () => searchMemory({ q: debounced }),
    enabled: debounced.length >= 2,
  });

  useEffect(() => {
    const onOutside = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const data = searchQuery.data || {};
  const meetings = data.meetings || [];
  const decisions = data.decisions || [];
  const tasks = data.tasks || [];
  const hasResults = meetings.length > 0 || decisions.length > 0 || tasks.length > 0;

  const navigateTo = (href) => {
    setDropdownOpen(false);
    setSearchText("");
    router.push(href);
  };

  return (
    <header className="sticky top-0 z-20 h-16 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={openSidebar}
            aria-label="Open navigation"
            className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div ref={boxRef} className="relative w-full max-w-md">
            <SearchInput
              value={searchText}
              onChange={(val) => {
                setSearchText(val);
                setDropdownOpen(val.trim().length >= 2);
              }}
              placeholder="Search decisions, meetings, tasks..."
              loading={searchQuery.isFetching}
              ariaLabel="Search project memory"
            />

            {dropdownOpen && debounced.length >= 2 ? (
              <div className="absolute left-0 right-0 z-40 mt-2 max-h-96 overflow-y-auto rounded-card border border-slate-200 bg-white p-2 shadow-glass">
                {searchQuery.isError ? (
                  <p className="px-3 py-4 text-xs text-slate-500">
                    Could not search right now.
                  </p>
                ) : !searchQuery.isFetching && !hasResults ? (
                  <p className="px-3 py-4 text-xs text-slate-500">
                    No results for &ldquo;{debounced}&rdquo;
                  </p>
                ) : (
                  <div className="space-y-2">
                    {decisions.length > 0 ? (
                      <div>
                        <p className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                          Decisions
                        </p>
                        {decisions.slice(0, 4).map((d, idx) => (
                          <button
                            key={d._id || idx}
                            type="button"
                            onClick={() => navigateTo(`/meetings/${d.meetingId}`)}
                            className="flex min-h-[44px] sm:min-h-0 w-full items-start gap-2 rounded-xl px-2.5 py-2 text-left text-xs hover:bg-slate-50"
                          >
                            <MessageSquareQuote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-evidence" />
                            <span className="line-clamp-2 text-slate-900">{d.text}</span>
                          </button>
                        ))}
                      </div>
                    ) : null}

                    {meetings.length > 0 ? (
                      <div>
                        <p className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                          Meetings
                        </p>
                        {meetings.slice(0, 4).map((m) => (
                          <button
                            key={m._id}
                            type="button"
                            onClick={() => navigateTo(`/meetings/${m._id}`)}
                            className="flex min-h-[44px] sm:min-h-0 w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs hover:bg-slate-50"
                          >
                            <FileText className="h-3.5 w-3.5 shrink-0 text-primary" />
                            <span className="truncate text-slate-900">{m.title}</span>
                          </button>
                        ))}
                      </div>
                    ) : null}

                    {tasks.length > 0 ? (
                      <div>
                        <p className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                          Tasks
                        </p>
                        {tasks.slice(0, 4).map((t) => (
                          <button
                            key={t._id}
                            type="button"
                            onClick={() =>
                              navigateTo(
                                t.project?._id || t.projectId
                                  ? `/projects/${t.project?._id || t.projectId}/tasks`
                                  : "/tasks"
                              )
                            }
                            className="flex min-h-[44px] sm:min-h-0 w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs hover:bg-slate-50"
                          >
                            <CheckSquare className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                            <span className="font-mono text-[11px] text-slate-500">
                              {t.code}
                            </span>
                            <span className="truncate text-slate-900">{t.title}</span>
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <NotificationBell />
          <UserMenu />
        </div>
      </div>
    </header>
  );
}
