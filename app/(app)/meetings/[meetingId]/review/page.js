"use client";

// 1. external libraries
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { AlertTriangle } from "lucide-react";

// 2. components
import PageHeader from "@/components/layout/PageHeader";
import {
  ApprovalResultBanner,
  ApprovalSummaryCard,
  buildReviewDiffPayload,
} from "@/components/meetings/ApprovalPanels";
import AudioPlayer, { AudioPlayerBar } from "@/components/meetings/AudioPlayer";
import EvidencePanel from "@/components/meetings/EvidencePanel";
import {
  ActionItemEditorRow,
  DecisionEditorRow,
} from "@/components/meetings/ReviewItemEditors";
import ReviewToolbar from "@/components/meetings/ReviewToolbar";
import Card from "@/components/ui/Card";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import ErrorState from "@/components/ui/ErrorState";
import Modal from "@/components/ui/Modal";
import Skeleton from "@/components/ui/Skeleton";
import StatusPill from "@/components/ui/StatusPill";

// 3. hooks
import useApproveMeeting from "@/hooks/useApproveMeeting";
import useInsights from "@/hooks/useInsights";
import useMeeting from "@/hooks/useMeeting";
import usePermission from "@/hooks/usePermission";
import useProjectMembers from "@/hooks/useProjectMembers";
import useTranscript from "@/hooks/useTranscript";

// 4. store
import useAuthStore from "@/store/authStore";
import usePlayerStore from "@/store/playerStore";
import useReviewStore from "@/store/reviewStore";
import { toast } from "@/store/uiStore";

// 6. utils
import { getMeetingAudioUrl } from "@/utils/audio";
import { messageFor } from "@/utils/errors";
import { formatCount } from "@/utils/format";

// 7. constants
import { MEETING_STATUS } from "@/constants/meeting.constants";

export default function MeetingReviewPage() {
  const params = useParams();
  const router = useRouter();
  const meetingId = params?.meetingId;

  const hydrated = useAuthStore((s) => s.hydrated);
  const { draft, dirty, lastSavedAt, init, patchItem, patchField, markSaved, reset } =
    useReviewStore();
  const seekPlayer = usePlayerStore((s) => s.seek);

  const [approveConfirmOpen, setApproveConfirmOpen] = useState(false);
  const [approvalResult, setApprovalResult] = useState(null);
  const [evidenceModalItem, setEvidenceModalItem] = useState(null);

  const baselineRef = useRef(null);
  const debounceRef = useRef(null);

  const meetingQuery = useMeeting(meetingId);
  const meetingData = meetingQuery.data || {};
  const meeting = meetingData.meeting || meetingData;
  const insights = meetingData.insights || meeting?.insights;
  const projectId = meeting?.project?._id || meeting?.projectId;

  const { canReviewMeeting } = usePermission(projectId);
  const membersQuery = useProjectMembers(projectId, { enabled: Boolean(projectId) });
  const transcriptQuery = useTranscript(meetingId, Boolean(meetingId));

  const saveMutation = useInsights(meetingId, { silentSuccess: false });
  const autoSaveMutation = useInsights(meetingId, { silentSuccess: true });
  const approveMutation = useApproveMeeting(meetingId, projectId);

  useEffect(() => {
    if (hydrated && projectId && !canReviewMeeting) {
      toast.error("Only project managers and admins can review minutes.");
      router.replace(`/meetings/${meetingId}`);
    }
  }, [hydrated, projectId, canReviewMeeting, meetingId, router]);

  useEffect(() => {
    if (insights && !draft) {
      baselineRef.current = structuredClone(insights);
      init(insights);
    }
  }, [insights, draft, init]);

  useEffect(() => () => reset(), [meetingId, reset]);

  useEffect(() => {
    const onBeforeUnload = (e) => {
      if (useReviewStore.getState().dirty) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, []);

  const persistDraft = useCallback(
    async (silent = false) => {
      const currentDraft = useReviewStore.getState().draft;
      const diff = buildReviewDiffPayload(baselineRef.current, currentDraft);
      if (Object.keys(diff).length === 0) {
        markSaved();
        return;
      }
      if (silent) await autoSaveMutation.mutateAsync(diff);
      else await saveMutation.mutateAsync(diff);
      baselineRef.current = structuredClone(currentDraft);
      markSaved();
    },
    [autoSaveMutation, saveMutation, markSaved]
  );

  const scheduleAutosave = useCallback(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      persistDraft(true).catch(() => {});
    }, 800);
  }, [persistDraft]);

  const segmentsById = useMemo(() => {
    const map = {};
    for (const seg of transcriptQuery.data?.segments || []) {
      if (seg?.segId) map[seg.segId] = seg;
    }
    return map;
  }, [transcriptQuery.data]);

  const members = useMemo(() => membersQuery.data?.items || [], [membersQuery.data]);
  const memberLookup = useMemo(() => {
    const map = {};
    for (const m of members) {
      const u = m.user || m;
      if (u?._id) map[u._id] = u;
    }
    return map;
  }, [members]);

  if (meetingQuery.isLoading || !draft) return <Skeleton variant="card" count={3} />;

  if (meetingQuery.isError) {
    return (
      <ErrorState
        message={messageFor(meetingQuery.error)}
        onRetry={() => meetingQuery.refetch()}
      />
    );
  }

  const isReviewable =
    meeting?.status === MEETING_STATUS.DRAFT_READY ||
    meeting?.status === MEETING_STATUS.IN_REVIEW;
  const approvedLocked = Boolean(approvalResult) || !isReviewable;

  const actionItems = draft.actionItems || [];
  const tasksToCreate = actionItems.filter(
    (a) => a.status === "approved" && Boolean(a.ownerUserId)
  );
  const skippedCount = actionItems.length - tasksToCreate.length;
  const ownerNames = Array.from(
    new Set(tasksToCreate.map((a) => memberLookup[a.ownerUserId]?.name).filter(Boolean))
  );

  const handleOpenEvidence = (target) => {
    setEvidenceModalItem(target);
    const firstSeg = target.evidence?.[0]?.segId;
    if (firstSeg && segmentsById[firstSeg]) seekPlayer(segmentsById[firstSeg].startMs);
  };

  const handleApproveConfirm = async () => {
    const res = await approveMutation.mutateAsync({
      summary: draft.summary,
      decisions: (draft.decisions || []).map((d) => ({
        _id: d._id,
        text: d.text,
        status: d.status,
      })),
      actionItems: actionItems.map((a) => ({
        _id: a._id,
        title: a.title,
        ownerUserId: a.ownerUserId || null,
        dueDate: a.dueDate || null,
        priority: a.priority || "medium",
        status: a.status,
      })),
    });
    markSaved();
    setApproveConfirmOpen(false);
    setApprovalResult(res);
    toast.success("Minutes approved");
  };

  return (
    <div className="space-y-6">
      <AudioPlayer src={getMeetingAudioUrl(meetingId)} />
      <PageHeader
        backHref={`/meetings/${meetingId}`}
        backLabel="Back to meeting workspace"
        title={`Review: ${meeting.title}`}
        subtitle="Verify AI decisions against transcript evidence, assign real owners, and approve tasks."
        badge={<StatusPill status={meeting.status} kind="meeting" />}
        action={
          <ReviewToolbar
            dirty={dirty}
            saving={saveMutation.isPending || autoSaveMutation.isPending}
            lastSavedAt={lastSavedAt}
            disabled={approvedLocked}
            onSaveDraft={() => persistDraft(false)}
          />
        }
      />

      {!isReviewable && !approvalResult ? (
        <div className="flex items-center gap-2 rounded-control border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-medium text-warning">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <span>This meeting is currently &ldquo;{meeting.status}&rdquo; and is read-only.</span>
        </div>
      ) : null}

      <ApprovalResultBanner result={approvalResult} projectId={projectId} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-8 space-y-5">
          <Card className="space-y-2.5">
            <h2 className="text-base font-semibold text-ink">Summary</h2>
            <textarea
              rows={4}
              disabled={approvedLocked}
              value={draft.summary || ""}
              onChange={(e) => patchField("summary", e.target.value)}
              onBlur={scheduleAutosave}
              aria-label="Meeting summary"
              className="w-full rounded-control border border-line bg-surface px-3 py-2 text-sm leading-6 text-ink focus:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:bg-slate-50"
            />
          </Card>

          <Card className="space-y-3">
            <h2 className="text-base font-semibold text-ink">Decisions</h2>
            {(draft.decisions || []).length === 0 ? (
              <p className="text-sm text-muted">No decisions extracted.</p>
            ) : (
              <div className="space-y-3">
                {(draft.decisions || []).map((d) => (
                  <DecisionEditorRow
                    key={d._id}
                    decision={d}
                    disabled={approvedLocked}
                    segmentsById={segmentsById}
                    onPatch={(id, changes) => patchItem("decisions", id, changes)}
                    onBlurSave={scheduleAutosave}
                    onOpenEvidence={handleOpenEvidence}
                  />
                ))}
              </div>
            )}
          </Card>

          <Card className="space-y-3">
            <h2 className="text-base font-semibold text-ink">Action items</h2>
            {actionItems.length === 0 ? (
              <p className="text-sm text-muted">No action items extracted.</p>
            ) : (
              <div className="space-y-3">
                {actionItems.map((item) => (
                  <ActionItemEditorRow
                    key={item._id}
                    item={item}
                    members={members}
                    disabled={approvedLocked}
                    segmentsById={segmentsById}
                    onPatch={(id, changes) => patchItem("actionItems", id, changes)}
                    onBlurSave={scheduleAutosave}
                    onOpenEvidence={handleOpenEvidence}
                  />
                ))}
              </div>
            )}
          </Card>
        </div>

        <div className="lg:col-span-4 lg:sticky lg:top-20">
          <ApprovalSummaryCard
            tasksToCreate={tasksToCreate}
            skippedCount={skippedCount}
            memberLookup={memberLookup}
            disabled={approvedLocked}
            loading={approveMutation.isPending}
            onOpenConfirm={() => setApproveConfirmOpen(true)}
          />
        </div>
      </div>

      <ConfirmDialog
        open={approveConfirmOpen}
        onClose={() => setApproveConfirmOpen(false)}
        title="Approve these minutes?"
        description={`${formatCount(tasksToCreate.length, "task")} will be created${
          ownerNames.length > 0 ? ` and ${ownerNames.join(", ")} will be notified` : ""
        }.`}
        confirmLabel="Approve & create tasks"
        loading={approveMutation.isPending}
        onConfirm={handleApproveConfirm}
      />

      <Modal
        open={Boolean(evidenceModalItem)}
        onClose={() => setEvidenceModalItem(null)}
        title="Verify transcript evidence"
        size="md"
      >
        <div className="space-y-4">
          <AudioPlayerBar fallbackDurationSec={meeting.durationSec} />
          <EvidencePanel
            selectedItem={evidenceModalItem}
            segmentsById={segmentsById}
            speakers={transcriptQuery.data?.speakers || {}}
            onClose={() => setEvidenceModalItem(null)}
            onJumpToSegment={(segId) => {
              const seg = segmentsById[segId];
              if (seg) seekPlayer(seg.startMs);
            }}
          />
        </div>
      </Modal>
    </div>
  );
}
