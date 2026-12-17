"use client";

// 1. external libraries
import { useState } from "react";
import Link from "next/link";
import { Check, Download, Pencil, ShieldCheck, X } from "lucide-react";

// 2. components
import PageHeader from "@/components/layout/PageHeader";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import StatusPill from "@/components/ui/StatusPill";

// 6. utils
import { formatDate, formatDuration } from "@/utils/format";

// 7. constants
import { API_URL } from "@/constants/api.constants";
import { MEETING_STATUS } from "@/constants/meeting.constants";

export default function MeetingHeader({
  meeting,
  currentStatus,
  durationSec,
  isProcessing,
  canManageProject,
  canReviewMeeting,
  onRename,
  renaming = false,
}) {
  const [editingTitle, setEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState("");

  const meetingId = meeting?._id;
  const projectId = meeting?.project?._id || meeting?.projectId;
  const canReview =
    canReviewMeeting &&
    (currentStatus === MEETING_STATUS.DRAFT_READY ||
      currentStatus === MEETING_STATUS.IN_REVIEW);
  const isApproved = currentStatus === MEETING_STATUS.APPROVED;
  const canDownloadMom =
    Boolean(meetingId) &&
    (isApproved ||
      currentStatus === MEETING_STATUS.DRAFT_READY ||
      currentStatus === MEETING_STATUS.IN_REVIEW);

  const handleSave = async () => {
    const trimmed = titleDraft.trim();
    if (!trimmed || trimmed.length < 3) return;
    await onRename?.(trimmed);
    setEditingTitle(false);
  };

  return (
    <PageHeader
      backHref={projectId ? `/projects/${projectId}/meetings` : "/projects"}
      backLabel={meeting?.project?.name || "Back to meetings"}
      title={
        editingTitle ? (
          <span className="inline-flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={titleDraft}
              onChange={(e) => setTitleDraft(e.target.value)}
              className="rounded-control border border-primary bg-surface px-2.5 py-1 text-lg font-semibold text-ink focus-visible:outline-none"
            />
            <Button size="sm" icon={Check} loading={renaming} onClick={handleSave}>
              Save
            </Button>
            <Button
              variant="ghost"
              size="sm"
              icon={X}
              onClick={() => setEditingTitle(false)}
            >
              Cancel
            </Button>
          </span>
        ) : (
          <span className="inline-flex items-center gap-2">
            <span>{meeting.title}</span>
            {canManageProject ? (
              <button
                type="button"
                aria-label="Edit meeting title"
                onClick={() => {
                  setTitleDraft(meeting.title || "");
                  setEditingTitle(true);
                }}
                className="rounded-control p-1 text-muted hover:bg-slate-100 hover:text-ink"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </span>
        )
      }
      subtitle={`${formatDate(meeting.meetingDate || meeting.createdAt)} · ${formatDuration(
        durationSec || meeting.durationSec
      )}`}
      badge={
        <div className="flex items-center gap-2">
          {meeting?.project?.key ? (
            <Badge tone="primary" className="font-mono">
              {meeting.project.key}
            </Badge>
          ) : null}
          <StatusPill status={currentStatus} kind="meeting" pulse={isProcessing} />
        </div>
      }
      action={
        <div className="flex flex-wrap items-center gap-2">
          {canReview ? (
            <Link href={`/meetings/${meetingId}/review`}>
              <Button icon={ShieldCheck}>Review &amp; approve</Button>
            </Link>
          ) : null}
          {canDownloadMom ? (
            <a
              href={`${API_URL.replace(/\/+$/, "")}/meetings/${meetingId}/mom.pdf${
                isApproved ? "" : "?draft=true"
              }`}
              target="_blank"
              rel="noreferrer"
            >
              <Button variant="secondary" icon={Download}>
                Download MoM
              </Button>
            </a>
          ) : null}
        </div>
      }
    />
  );
}
