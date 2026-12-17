"use client";

// 1. external libraries
import { useRef, useState } from "react";
import { FileAudio, UploadCloud, X } from "lucide-react";

// 6. utils
import { ACCEPTED_AUDIO_ACCEPT } from "@/utils/audio";
import { formatBytes } from "@/utils/format";

// 7. constants
import { MAX_UPLOAD_MB } from "@/constants/api.constants";

export default function AudioDropZone({
  selectedFile,
  onFilePicked,
  onClearFile,
}) {
  const fileInputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  return (
    <div className="space-y-3">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          onFilePicked?.(e.dataTransfer.files?.[0]);
        }}
        onClick={() => fileInputRef.current?.click()}
        className={`cursor-pointer rounded-card border-2 border-dashed px-6 py-10 text-center transition-colors ${
          dragging
            ? "border-sky-500 bg-[#E6F1FA]/70"
            : "border-slate-300/80 bg-[#F8FBFE] hover:bg-[#EFF6FC]"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={ACCEPTED_AUDIO_ACCEPT}
          className="hidden"
          onChange={(e) => onFilePicked?.(e.target.files?.[0])}
        />
        <UploadCloud className="mx-auto h-8 w-8 text-[#0284C7]" />
        <p className="mt-3 text-sm font-medium text-ink">
          Drag and drop audio here, or{" "}
          <span className="text-[#0F243D] underline">browse</span>
        </p>
        <p className="mt-1 text-xs text-muted">
          webm, wav, mp3, m4a, ogg, flac, mp4 up to {MAX_UPLOAD_MB} MB
        </p>
      </div>

      {selectedFile ? (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-cream/80 px-3.5 py-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileAudio className="h-4 w-4 shrink-0 text-[#0284C7]" />
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-ink">
                {selectedFile.name}
              </p>
              <p className="text-[11px] text-muted tabular-nums">
                {formatBytes(selectedFile.size)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClearFile}
            aria-label="Remove file"
            className="text-muted hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
