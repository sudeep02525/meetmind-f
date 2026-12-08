"use client";

// 2. components
import EvidencePanel from "@/components/meetings/EvidencePanel";
import Modal from "@/components/ui/Modal";

export default function EvidenceRailAndModal({
  selectedItem,
  segmentsById,
  speakers,
  isLoading,
  mobileOpen,
  onCloseMobile,
  onClearSelection,
  onJumpToSegment,
}) {
  return (
    <>
      <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-20">
        <EvidencePanel
          selectedItem={selectedItem}
          segmentsById={segmentsById}
          speakers={speakers}
          isLoading={isLoading}
          onClose={onClearSelection}
          onJumpToSegment={onJumpToSegment}
        />
      </div>

      <Modal
        open={mobileOpen}
        onClose={onCloseMobile}
        title="Transcript evidence"
        size="md"
      >
        <EvidencePanel
          selectedItem={selectedItem}
          segmentsById={segmentsById}
          speakers={speakers}
          isLoading={isLoading}
          onClose={() => {
            onClearSelection();
            onCloseMobile();
          }}
          onJumpToSegment={(segId) => {
            onCloseMobile();
            onJumpToSegment(segId);
          }}
        />
      </Modal>
    </>
  );
}
