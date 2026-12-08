"use client";

// 1. external libraries
import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { ExternalLink, MessageSquareQuote, Mic } from "lucide-react";

// 2. components
import ProjectStats from "@/components/projects/ProjectStats";
import ProjectTabs from "@/components/projects/ProjectTabs";
import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import Skeleton from "@/components/ui/Skeleton";
import StatusPill from "@/components/ui/StatusPill";

// 3. hooks
import useProject from "@/hooks/useProject";

// 5. services
import { getProjectDashboard } from "@/services/projectService";

// 6. utils
import { messageFor } from "@/utils/errors";
import { formatCount, formatDate, formatDuration } from "@/utils/format";

// 7. constants
import { queryKeys } from "@/constants/queryKeys";

export default function ProjectOverviewPage() {
  const params = useParams();
  const projectId = params?.projectId;

  const projectQuery = useProject(projectId);
  const dashQuery = useQuery({
    queryKey: queryKeys.projectDashboard(projectId),
    queryFn: () => getProjectDashboard(projectId),
    enabled: Boolean(projectId),
  });

  if (projectQuery.isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton variant="line" count={3} />
        <Skeleton variant="card" count={3} />
      </div>
    );
  }

  if (projectQuery.isError) {
    if (projectQuery.error?.status === 404) {
      return (
        <EmptyState
          title="This project was deleted or you no longer have access"
          description="Return to your projects list to pick another workspace."
          action={
            <Link href="/projects">
              <Button variant="secondary">Back to projects</Button>
            </Link>
          }
        />
      );
    }
    return (
      <ErrorState
        message={messageFor(projectQuery.error)}
        onRetry={() => projectQuery.refetch()}
      />
    );
  }

  const project = projectQuery.data?.project || projectQuery.data;
  const dash = dashQuery.data || {};
  const counts = dash.counts || project?.counts || {};
  const latestDecisions = dash.latestDecisions || [];
  const recentMeetings = dash.recentMeetings || [];

  return (
    <div className="space-y-6">
      <ProjectTabs project={project} />

      {dashQuery.isError ? (
        <ErrorState
          message={messageFor(dashQuery.error)}
          onRetry={() => dashQuery.refetch()}
        />
      ) : (
        <>
          <ProjectStats projectId={projectId} counts={counts} />

          <Card className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-ink">Latest decisions</h2>
                <p className="text-xs text-muted">
                  Confirmed decisions from approved meetings, linked to their transcript evidence.
                </p>
              </div>
            </div>

            {dashQuery.isLoading ? (
              <Skeleton variant="line" count={3} />
            ) : latestDecisions.length === 0 ? (
              <p className="py-4 text-sm text-muted">
                No approved decisions yet. Approve a meeting&apos;s minutes to build project memory.
              </p>
            ) : (
              <div className="divide-y divide-line">
                {latestDecisions.map((decision, idx) => {
                  const firstEvidence = decision.evidence?.[0];
                  const meetingId = decision.meetingId || decision.meeting?._id;
                  const evidenceHref = firstEvidence?.segId
                    ? `/meetings/${meetingId}?tab=transcript&seg=${firstEvidence.segId}`
                    : `/meetings/${meetingId}`;

                  return (
                    <div
                      key={decision._id || idx}
                      className="flex flex-col gap-2 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-start gap-2">
                          <MessageSquareQuote className="mt-0.5 h-4 w-4 shrink-0 text-evidence" />
                          <p className="text-sm font-medium text-ink">
                            {decision.text}
                          </p>
                        </div>
                        <p className="pl-6 text-xs text-muted tabular-nums">
                          {decision.meetingTitle || decision.meeting?.title || "Meeting"} ·{" "}
                          {formatDate(decision.meetingDate || decision.approvedAt)}
                        </p>
                      </div>

                      {meetingId ? (
                        <Link
                          href={evidenceHref}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-medium text-evidence hover:bg-teal-100 self-start sm:self-center"
                        >
                          <span>See evidence</span>
                          <ExternalLink className="h-3 w-3" />
                        </Link>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            )}
          </Card>

          <Card className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-ink">Recent meetings</h2>
              <Link
                href={`/projects/${projectId}/meetings`}
                className="text-xs font-medium text-primary hover:text-primary-dark"
              >
                View all meetings
              </Link>
            </div>

            {dashQuery.isLoading ? (
              <Skeleton variant="table-row" count={3} />
            ) : recentMeetings.length === 0 ? (
              <EmptyState
                icon={Mic}
                title="No meetings yet"
                description="Record or upload your first meeting to get a transcript, decisions and tasks."
                action={
                  <Link href={`/projects/${projectId}/meetings/new`}>
                    <Button icon={Mic} size="sm">
                      New meeting
                    </Button>
                  </Link>
                }
              />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-line text-xs font-medium text-muted">
                    <tr>
                      <th className="pb-2.5 pr-4">Title</th>
                      <th className="pb-2.5 pr-4">Date</th>
                      <th className="pb-2.5 pr-4">Duration</th>
                      <th className="pb-2.5 pr-4">Status</th>
                      <th className="pb-2.5 text-right">Tasks</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {recentMeetings.map((m) => (
                      <tr key={m._id} className="hover:bg-slate-50">
                        <td className="py-3 pr-4">
                          <Link
                            href={`/meetings/${m._id}`}
                            className="font-medium text-ink hover:text-primary"
                          >
                            {m.title}
                          </Link>
                        </td>
                        <td className="py-3 pr-4 text-xs text-muted tabular-nums whitespace-nowrap">
                          {formatDate(m.meetingDate || m.createdAt)}
                        </td>
                        <td className="py-3 pr-4 font-mono text-xs text-muted tabular-nums whitespace-nowrap">
                          {formatDuration(m.durationSec)}
                        </td>
                        <td className="py-3 pr-4">
                          <StatusPill status={m.status} kind="meeting" size="sm" />
                        </td>
                        <td className="py-3 text-right text-xs text-muted tabular-nums">
                          <div className="inline-flex items-center gap-2">
                            <span>{formatCount(m.taskCount ?? 0, "task")}</span>
                            {m.createdBy?.name ? (
                              <Avatar
                                name={m.createdBy.name}
                                src={m.createdBy.avatarUrl}
                                size="xs"
                              />
                            ) : null}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </>
      )}
    </div>
  );
}
