"use client";

// 1. external libraries
import { useCallback, useEffect, useRef, useState } from "react";

const PREFERRED = [
  "audio/webm;codecs=opus",
  "audio/webm",
  "audio/mp4",
  "audio/ogg",
];

const pickMime = () => {
  if (typeof MediaRecorder === "undefined") return "";
  return PREFERRED.find((t) => MediaRecorder.isTypeSupported?.(t)) || "";
};

export default function useMediaRecorder() {
  const [state, setState] = useState("idle");
  const [seconds, setSeconds] = useState(0);
  const [blob, setBlob] = useState(null);
  const [error, setError] = useState("");
  // "mic" = the room through the microphone, "tab" = another browser tab's audio
  const [mode, setMode] = useState("mic");

  const recorderRef = useRef(null);
  const chunksRef = useRef([]);
  const streamRef = useRef(null);
  const timerRef = useRef(null);

  const stopTracks = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }, []);

  const start = useCallback(async (options = {}) => {
    const selectedMode = options.mode === "tab" ? "tab" : "mic";
    setMode(selectedMode);
    setError("");

    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices ||
      typeof MediaRecorder === "undefined"
    ) {
      setState("error");
      setError("Browser recording is not supported here. Upload an audio file instead.");
      return;
    }

    setState("requesting");
    try {
      let stream;

      if (selectedMode === "tab") {
        // Capture the meeting running in another tab (Chrome/Edge only).
        if (!navigator.mediaDevices.getDisplayMedia) {
          setState("error");
          setError(
            "This browser cannot record a browser tab. Use Chrome or Edge on a laptop, or upload an audio file."
          );
          return;
        }

        const displayStream = await navigator.mediaDevices.getDisplayMedia({
          video: true,
          audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
        });

        const audioTracks = displayStream.getAudioTracks();
        // video track ki zaroorat nahi — band kar do
        displayStream.getVideoTracks().forEach((track) => track.stop());

        if (!audioTracks.length) {
          setState("error");
          setError(
            "No tab audio was shared. Pick the meeting tab and tick 'Share tab audio', then try again."
          );
          return;
        }

        stream = new MediaStream(audioTracks);
        streamRef.current = stream;

        // user ne 'Stop sharing' dabaya to recording bhi band ho
        audioTracks[0].addEventListener("ended", () => {
          if (recorderRef.current && recorderRef.current.state !== "inactive") {
            clearInterval(timerRef.current);
            recorderRef.current.stop();
          }
        });
      } else {
        if (!navigator.mediaDevices.getUserMedia) {
          setState("error");
          setError("Microphone is not available here. Upload an audio file instead.");
          return;
        }
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            audio: { echoCancellation: true, noiseSuppression: true, channelCount: 1 },
          });
        } catch (micErr) {
          if (micErr?.name === "NotAllowedError" || micErr?.name === "PermissionDeniedError") {
            throw micErr;
          }
          // Fallback for devices that reject channelCount/processing constraints
          stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        }
        streamRef.current = stream;
      }
      const mimeType = pickMime();
      let recorder;
      try {
        recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
      } catch {
        recorder = new MediaRecorder(stream);
      }
      chunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data?.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const type = recorder.mimeType || mimeType || "audio/webm";
        setBlob(new Blob(chunksRef.current, { type }));
        setState("stopped");
        stopTracks();
      };

      recorder.start(1000);
      recorderRef.current = recorder;
      setSeconds(0);
      setState("recording");
      timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    } catch (err) {
      setState("error");
      if (selectedMode === "tab") {
        setError(
          err?.name === "NotAllowedError"
            ? "Tab sharing was cancelled. Press record again, pick the meeting tab and tick 'Share tab audio'."
            : "Could not capture that tab. Try the microphone mode, or upload an audio file instead."
        );
      } else {
        const name = err?.name || "";
        if (name === "NotAllowedError" || name === "PermissionDeniedError") {
          setError(
            "Microphone permission was blocked. Allow it in the browser, or upload an audio file instead."
          );
        } else if (name === "NotFoundError" || name === "DevicesNotFoundError") {
          setError(
            "No microphone found on this device. Connect/enable a mic, switch to 'Meeting audio' tab capture, or upload an audio file."
          );
        } else if (name === "NotReadableError" || name === "TrackStartError") {
          setError(
            "Microphone is in use by another app or blocked by system privacy settings. Close other audio apps or upload an audio file."
          );
        } else if (name === "SecurityError") {
          setError(
            "Browser recording requires HTTPS or localhost. Open via HTTPS/localhost or upload an audio file."
          );
        } else {
          setError(
            "Could not start recording on this device. Upload an audio file instead."
          );
        }
      }
    }
  }, [stopTracks]);

  const pause = useCallback(() => {
    if (recorderRef.current?.state === "recording") {
      recorderRef.current.pause();
      setState("paused");
      clearInterval(timerRef.current);
    }
  }, []);

  const resume = useCallback(() => {
    if (recorderRef.current?.state === "paused") {
      recorderRef.current.resume();
      setState("recording");
      timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    }
  }, []);

  const stop = useCallback(() => {
    clearInterval(timerRef.current);
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      recorderRef.current.stop();
    }
  }, []);

  const reset = useCallback(() => {
    clearInterval(timerRef.current);
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      recorderRef.current.onstop = null;
      recorderRef.current.stop();
    }
    stopTracks();
    setBlob(null);
    setSeconds(0);
    setState("idle");
    setError("");
  }, [stopTracks]);

  useEffect(() => {
    return () => {
      clearInterval(timerRef.current);
      stopTracks();
    };
  }, [stopTracks]);

  return { state, seconds, blob, error, mode, start, pause, resume, stop, reset };
}
