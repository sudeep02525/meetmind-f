"use client";

// 1. external libraries
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Mic, UploadCloud } from "lucide-react";

// 2. components
import AudioDropZone from "./AudioDropZone";
import AudioRecorder from "./AudioRecorder";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";

// 4. store
import { toast } from "@/store/uiStore";

// 5. services
import { createMeeting } from "@/services/meetingService";

// 6. utils
import { probeAudioFile, validateAudioFile } from "@/utils/audio";
import { applyFieldErrors, messageFor } from "@/utils/errors";

// 7. constants & validators
import { LANGUAGE_HINTS } from "@/constants/meeting.constants";
import { meetingSchema } from "@/validators/meeting.validators";

export default function MeetingForm({ projectId }) {
  const router = useRouter();

  const [mode, setMode] = useState("record");
  const [audioBlob, setAudioBlob] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [audioError, setAudioError] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);

  const todayLocal = new Date().toISOString().slice(0, 10);

  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(meetingSchema),
    defaultValues: {
      title: "",
      agenda: "",
      meetingDate: todayLocal,
      languageHint: "",
      consentAccepted: false,
    },
  });

  const consentAccepted = watch("consentAccepted");

  const handleFilePicked = async (file) => {
    if (!file) return;
    const syncErr = validateAudioFile(file);
    if (syncErr) {
      setAudioError(syncErr);
      setSelectedFile(null);
      return;
    }
    const contentErr = await probeAudioFile(file);
    if (contentErr) {
      setAudioError(contentErr);
      setSelectedFile(null);
      return;
    }
    setAudioError("");
    setAudioBlob(null);
    setSelectedFile(file);
  };

  const onSubmit = async (values) => {
    if (!audioBlob && !selectedFile) {
      setAudioError("Record audio or choose an audio file first.");
      return;
    }
    setAudioError("");

    const formData = new FormData();
    formData.append("title", values.title.trim());
    formData.append("agenda", values.agenda?.trim() || "");
    formData.append(
      "meetingDate",
      new Date(`${values.meetingDate}T10:00:00+05:30`).toISOString()
    );
    formData.append("consentAccepted", "true");
    if (values.languageHint) {
      formData.append("languageHint", values.languageHint);
    }

    if (audioBlob) {
      formData.append("audio", audioBlob, `recording-${Date.now()}.webm`);
    } else if (selectedFile) {
      formData.append("audio", selectedFile);
    }

    setUploading(true);
    setUploadProgress(0);
    try {
      const created = await createMeeting(projectId, formData, (event) => {
        if (event.total) {
          setUploadProgress(Math.round((event.loaded / event.total) * 100));
        }
      });
      const meetingId = created?.meeting?._id || created?._id;
      toast.success("Meeting uploaded. Starting transcription...");
      router.push(`/meetings/${meetingId}`);
    } catch (error) {
      if (!applyFieldErrors(error, setError)) {
        toast.error(messageFor(error));
      }
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="space-y-4">
        <div className="flex items-center gap-1.5 rounded-full bg-cream p-1">
          <button
            type="button"
            onClick={() => setMode("record")}
            className={`flex flex-1 items-center justify-center gap-2 rounded-full py-2 text-xs font-medium transition-colors ${
              mode === "record"
                ? "bg-white text-ink shadow-sm"
                : "text-muted hover:text-ink"
            }`}
          >
            <Mic className="h-3.5 w-3.5" />
            <span>Record in browser</span>
          </button>
          <button
            type="button"
            onClick={() => setMode("upload")}
            className={`flex flex-1 items-center justify-center gap-2 rounded-full py-2 text-xs font-medium transition-colors ${
              mode === "upload"
                ? "bg-white text-ink shadow-sm"
                : "text-muted hover:text-ink"
            }`}
          >
            <UploadCloud className="h-3.5 w-3.5" />
            <span>Upload audio file</span>
          </button>
        </div>

        {mode === "record" ? (
          <AudioRecorder
            attachedBlob={audioBlob}
            onAttachRecording={(blob) => {
              setAudioError("");
              setSelectedFile(null);
              setAudioBlob(blob);
              toast.success("Recording attached");
            }}
            onClearRecording={() => setAudioBlob(null)}
          />
        ) : (
          <AudioDropZone
            selectedFile={selectedFile}
            onFilePicked={handleFilePicked}
            onClearFile={() => setSelectedFile(null)}
          />
        )}

        {audioError ? <p className="text-xs text-danger">{audioError}</p> : null}
      </Card>

      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <Input
            label="Meeting title"
            placeholder="Sprint 12 login & launch sync"
            required
            error={errors.title?.message}
            {...register("title")}
          />

          <Textarea
            label="Agenda"
            placeholder="Topics covered, goals, or participants..."
            rows={3}
            error={errors.agenda?.message}
            {...register("agenda")}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="Meeting date"
              type="date"
              required
              error={errors.meetingDate?.message}
              {...register("meetingDate")}
            />

            <Select
              label="Language hint"
              options={LANGUAGE_HINTS}
              error={errors.languageHint?.message}
              {...register("languageHint")}
            />
          </div>

          <div className="space-y-1">
            <label className="flex items-start gap-2.5 rounded-control border border-line bg-slate-50/70 p-3 text-xs text-ink cursor-pointer">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 rounded border-line text-primary focus:ring-primary/40"
                {...register("consentAccepted")}
              />
              <span>
                I have informed the participants that this meeting is being recorded.
              </span>
            </label>
            {errors.consentAccepted?.message ? (
              <p className="text-xs text-danger">{errors.consentAccepted.message}</p>
            ) : null}
          </div>

          {uploading ? (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-muted">
                <span>Uploading audio...</span>
                <span className="font-mono tabular-nums">{uploadProgress}%</span>
              </div>
              <progress
                value={uploadProgress}
                max={100}
                className="h-2 w-full overflow-hidden rounded-full accent-primary"
              />
            </div>
          ) : null}

          <Button
            type="submit"
            fullWidth
            disabled={!consentAccepted || uploading}
            loading={uploading}
            loadingText={`Uploading ${uploadProgress}%`}
          >
            Create meeting
          </Button>
        </form>
      </Card>
    </div>
  );
}
