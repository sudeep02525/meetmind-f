"use client";

// 1. external libraries
import { useMemo } from "react";
import { FileText } from "lucide-react";

// 2. components
import { AudioPlayerBar } from "./AudioPlayer";
import TranscriptSegment from "./TranscriptSegment";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import Skeleton from "@/components/ui/Skeleton";

// 4. store
import usePlayerStore from "@/store/playerStore";

export default function TranscriptView({
  transcript,
  isLoading,
  isError,
  errorMessage,
  onRetry,
  durationSec = 0,
}) {
  const currentMs = usePlayerStore((s) => s.currentMs);
  const segments = useMemo(() => transcript?.segments || [], [transcript]);
  const speakers = transcript?.speakers || {};

  const activeSegId = useMemo(() => {
    if (!segments.length) return null;
    const match = segments.find(
      (s) => currentMs >= Number(s.startMs) && currentMs < Number(s.endMs)
    );
    return match?.segId || null;
  }, [segments, currentMs]);

  if (isLoading) {
    return (
      <Card>
        <Skeleton variant="line" count={8} />
      </Card>
    );
  }

  if (isError) {
    return <ErrorState message={errorMessage} onRetry={onRetry} />;
  }

  if (segments.length === 0) {
    return (
      <EmptyState
        icon={FileText}
        title="Transcript is being prepared"
        description="Once speech-to-text completes, timestamped segments will appear here."
      />
    );
  }

  return (
    <div className="space-y-4">
      <AudioPlayerBar fallbackDurationSec={transcript?.durationSec || durationSec} />

      <Card className="p-3 sm:p-4 space-y-1">
        {segments.map((segment) => (
          <TranscriptSegment
            key={segment.segId}
            segment={segment}
            isActive={segment.segId === activeSegId}
            speakers={speakers}
          />
        ))}
      </Card>
    </div>
  );
}
