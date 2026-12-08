"use client";

// 1. external libraries
import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";

// 2. components
import AudioPlayer, { AudioPlayerBar } from "@/components/meetings/AudioPlayer";
import EvidencePanel from "@/components/meetings/EvidencePanel";
import MeetingHeader from "@/components/meetings/MeetingHeader";
import MomPreview, { EvidenceMapList } from "@/components/meetings/MomPreview";
import ProcessingStepper from "@/components/meetings/ProcessingStepper";
import TranscriptView from "@/components/meetings/TranscriptView";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import Modal from "@/components/ui/Modal";
import Skeleton from "@/components/ui/Skeleton";
import Tabs from "@/components/ui/Tabs";

// 3. hooks
import useMeeting from "@/hooks/useMeeting";
import useMeetingStatus from "@/hooks/useMeetingStatus";
import useMom from "@/hooks/useMom";
import usePermission from "@/hooks/usePermission";
import useProjectMembers from "@/hooks/useProjectMembers";
import useTranscript from "@/hooks/useTranscript";

// 4. store
import usePlayerStore from "@/store/playerStore";
import { toast } from "@/store/uiStore";

// 5. services
import { reprocessMeeting, updateMeeting } from "@/services/meetingService";

// 6. utils
import { getMeetingAudioUrl } from "@/utils/audio";
import { messageFor } from "@/utils/errors";
import { focusEvidence } from "@/utils/evidence";

// 7. constants
import {
  MEETING_PROCESSING_STATUSES,
  MEETING_STATUS,
  MEETING_TERMINAL_STATUSES,
} from "@/constants/meeting.constants";
import { queryKeys } from "@/constants/queryKeys";

function MeetingWorkspaceContent() {
  const params = useParams();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();

  const meetingId = params?.meetingId;
  const tabParam = searchParams.get("tab") || "minutes";
  const initialSeg = searchParams.get("seg") || "";

  const [selectedItem, setSelectedItem] = useState(null);
  const [mobileEvidenceOpen, setMobileEvidenceOpen] = useState(false);

  const resetPlayer = usePlayerStore((s) => s.resetPlayer);
  useEffect(() => () => resetPlayer(), [meetingId, resetPlayer]);

  const meetingQuery = useMeeting(meetingId);
  const meetingData = meetingQuery.data || {};
  const meeting = meetingData.meeting || meetingData;
  const insights = meetingData.insights || meeting?.insights || null;
  const projectId = meeting?.project?._id || meeting?.projectId;

  const { canManageProject, canReviewMeeting } = usePermission(projectId);
  const statusQuery = useMeetingStatus(meetingId, meeting?.status);
  const currentStatus = statusQuery.data?.status || meeting?.status;
  const isProcessing = MEETING_PROCESSING_STATUSES.includes(currentStatus);
  const isFailed = currentStatus === MEETING_STATUS.FAILED;
  const isTerminalReady = MEETING_TERMINAL_STATUSES.includes(currentStatus) && !isFailed;

  useEffect(() => {
    if (
      statusQuery.data?.status &&
      MEETING_TERMINAL_STATUSES.includes(statusQuery.data.status) &&
      meeting?.status &&
      statusQuery.data.status !== meeting.status
    ) {
      queryClient.invalidateQueries({ queryKey: queryKeys.meeting(meetingId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.transcript(meetingId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.mom(meetingId) });
      if (projectId) queryClient.invalidateQueries({ queryKey: ["meetings", projectId] });
    }
  }, [statusQuery.data?.status, meeting?.status, meetingId, projectId, queryClient]);

  const transcriptQuery = useTranscript(meetingId, isTerminalReady);
  const momQuery = useMom(meetingId, isTerminalReady);
  const membersQuery = useProjectMembers(projectId, { enabled: Boolean(projectId) });

  const reprocessMutation = useMutation({
    mutationFn: () => reprocessMeeting(meetingId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.meeting(meetingId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.meetingStatus(meetingId) });
      toast.success("Reprocessing started");
    },
    onError: (err) => toast.error(messageFor(err)),
  });

  const renameMutation = useMutation({
    mutationFn: (title) => updateMeeting(meetingId, { title }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.meeting(meetingId) });
      toast.success("Meeting title updated");
    },
    onError: (err) => toast.error(messageFor(err)),
  });

  const setTab = (nextTab) => {
    const p = new URLSearchParams(searchParams.toString());
    if (nextTab === "minutes") p.delete("tab");
    else p.set("tab", nextTab);
    const qs = p.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const segments = useMemo(() => transcriptQuery.data?.segments || [], [transcriptQuery.data]);
  const speakers = transcriptQuery.data?.speakers || {};
  const segmentsById = useMemo(() => {
    const map = {};
    for (const seg of segments) if (seg?.segId) map[seg.segId] = seg;
    return map;
  }, [segments]);

  const memberLookup = useMemo(() => {
    const map = {};
    for (const m of membersQuery.data?.items || []) {
      const u = m.user || m;
      if (u?._id) map[u._id] = u;
    }
    return map;
  }, [membersQuery.data]);

  useEffect(() => {
    if (initialSeg && segmentsById[initialSeg]) {
      setSelectedItem({ title: "Referenced segment", evidence: [{ segId: initialSeg }] });
      focusEvidence(initialSeg, { setTab });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialSeg, segments.length]);

  if (meetingQuery.isLoading) return <Skeleton variant="card" count={3} />;

  if (meetingQuery.isError) {
    if (meetingQuery.error?.status === 404) {
      return (
        <EmptyState
          title="This meeting was deleted or you no longer have access"
          description="Return to your projects to open another meeting."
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
        message={messageFor(meetingQuery.error)}
        onRetry={() => meetingQuery.refetch()}
      />
    );
  }

  const activeInsights = momQuery.data?.insights || momQuery.data || insights || {};
  const audioSrc = getMeetingAudioUrl(meetingId);

  return (
    <div className="space-y-6">
      <AudioPlayer src={isTerminalReady ? audioSrc : ""} />
      <MeetingHeader
        meeting={meeting}
        currentStatus={currentStatus}
        durationSec={transcriptQuery.data?.durationSec}
        isProcessing={isProcessing}
        canManageProject={canManageProject}
        canReviewMeeting={canReviewMeeting}
        renaming={renameMutation.isPending}
        onRename={(title) => renameMutation.mutateAsync(title)}
      />

      {!canReviewMeeting &&
      (currentStatus === MEETING_STATUS.DRAFT_READY ||
        currentStatus === MEETING_STATUS.IN_REVIEW) ? (
        <div className="rounded-control border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs font-medium text-warning">
          Draft — waiting for manager approval. Read-only view.
        </div>
      ) : null}

      {isProcessing || isFailed ? (
        <ProcessingStepper
          status={currentStatus}
          stageMessage={statusQuery.data?.stageMessage || meeting?.stageMessage}
          progress={statusQuery.data?.progress ?? meeting?.progress ?? 0}
          failureReason={statusQuery.data?.failureReason || meeting?.failureReason}
          canReprocess={canManageProject}
          reprocessing={reprocessMutation.isPending}
          onReprocess={() => reprocessMutation.mutate()}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 space-y-4">
            <Tabs
              value={tabParam}
              onChange={setTab}
              items={[
                { key: "minutes", label: "Minutes" },
                { key: "transcript", label: "Transcript", count: segments.length || undefined },
                { key: "evidence", label: "Evidence map" },
              ]}
            />

            {tabParam === "minutes" ? (
              <div className="space-y-4">
                <AudioPlayerBar
                  fallbackDurationSec={transcriptQuery.data?.durationSec || meeting.durationSec}
                />
                <MomPreview
                  insights={activeInsights}
                  memberLookup={memberLookup}
                  segmentsById={segmentsById}
                  selectedItemId={selectedItem?._id}
                  onSelectEvidence={(item, segId) => {
                    setSelectedItem(item);
                    if (typeof window !== "undefined" && window.innerWidth < 1024) {
                      setMobileEvidenceOpen(true);
                    }
                    if (segId) focusEvidence(segId, { setTab });
                  }}
                />
              </div>
            ) : tabParam === "transcript" ? (
              <TranscriptView
                transcript={transcriptQuery.data}
                isLoading={transcriptQuery.isLoading}
                isError={transcriptQuery.isError}
                errorMessage={messageFor(transcriptQuery.error)}
                onRetry={() => transcriptQuery.refetch()}
                durationSec={meeting.durationSec}
              />
            ) : (
              <EvidenceMapList
                insights={activeInsights}
                segmentsById={segmentsById}
                speakers={speakers}
                onJumpToSegment={(segId) => focusEvidence(segId, { setTab })}
              />
            )}
          </div>

          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-20">
            <EvidencePanel
              selectedItem={selectedItem}
              segmentsById={segmentsById}
              speakers={speakers}
              isLoading={transcriptQuery.isLoading}
              onClose={() => setSelectedItem(null)}
              onJumpToSegment={(segId) => focusEvidence(segId, { setTab })}
            />
          </div>
        </div>
      )}

      <Modal
        open={mobileEvidenceOpen}
        onClose={() => setMobileEvidenceOpen(false)}
        title="Transcript evidence"
        size="md"
      >
        <EvidencePanel
          selectedItem={selectedItem}
          segmentsById={segmentsById}
          speakers={speakers}
          isLoading={transcriptQuery.isLoading}
          onClose={() => {
            setSelectedItem(null);
            setMobileEvidenceOpen(false);
          }}
          onJumpToSegment={(segId) => {
            setMobileEvidenceOpen(false);
            focusEvidence(segId, { setTab });
          }}
        />
      </Modal>
    </div>
  );
}

export default function MeetingWorkspacePage() {
  return (
    <Suspense fallback={<Skeleton variant="card" count={3} />}>
      <MeetingWorkspaceContent />
    </Suspense>
  );
}
