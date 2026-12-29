"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResultLike {
  readonly isFinal: boolean;
  readonly length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionResultListLike {
  readonly length: number;
  [index: number]: SpeechRecognitionResultLike;
}

interface SpeechRecognitionEventLike extends Event {
  readonly resultIndex: number;
  readonly results: SpeechRecognitionResultListLike;
}

interface SpeechRecognitionErrorEventLike extends Event {
  readonly error: string;
  readonly message?: string;
}

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

interface WindowWithSpeech extends Window {
  SpeechRecognition?: SpeechRecognitionConstructor;
  webkitSpeechRecognition?: SpeechRecognitionConstructor;
}

interface UseSpeechRecognitionOptions {
  lang?: string;
  onResult?: (transcript: string) => void;
}

export interface UseSpeechRecognitionReturn {
  isSupported: boolean;
  isListening: boolean;
  interimTranscript: string;
  errorMessage: string | null;
  startListening: () => void;
  stopListening: () => void;
  toggleListening: () => void;
  clearError: () => void;
}

const AUTO_RESTART_DELAY_MS = 220;
const STOP_FLUSH_FALLBACK_MS = 280;
const MAX_CONSECUTIVE_RESTART_ERRORS = 4;

function normalizeSpaces(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

/**
 * Safely append a new speech segment to accumulated text without overwriting
 * earlier words or duplicating identical tail phrases after a mobile auto-restart.
 */
function appendTranscriptSafe(base: string, addition: string): string {
  const cleanBase = normalizeSpaces(base);
  const cleanAdd = normalizeSpaces(addition);
  if (!cleanAdd) return cleanBase;
  if (!cleanBase) return cleanAdd;

  const lowerBase = cleanBase.toLowerCase();
  const lowerAdd = cleanAdd.toLowerCase();

  // If browser repeated the exact tail phrase after restart, avoid duplication
  if (lowerBase.endsWith(lowerAdd)) {
    return cleanBase;
  }
  // If browser returned the full previous transcript + new words
  if (lowerAdd.startsWith(lowerBase)) {
    return cleanAdd;
  }

  // Check small word-boundary overlap (1..4 words) at the seam
  const baseWords = cleanBase.split(" ");
  const addWords = cleanAdd.split(" ");
  const maxOverlap = Math.min(4, baseWords.length, addWords.length);
  for (let overlap = maxOverlap; overlap >= 1; overlap -= 1) {
    const tail = baseWords.slice(-overlap).join(" ").toLowerCase();
    const head = addWords.slice(0, overlap).join(" ").toLowerCase();
    if (tail === head) {
      return [...baseWords, ...addWords.slice(overlap)].join(" ");
    }
  }

  return `${cleanBase} ${cleanAdd}`;
}

function mapFatalSpeechErrorToIndonesian(errorCode: string): string | null {
  switch (errorCode) {
    case "not-allowed":
    case "service-not-allowed":
      return "Izin mikrofon ditolak browser. Silakan izinkan akses mikrofon di pengaturan browser atau ketik langsung.";
    case "audio-capture":
      return "Mikrofon tidak ditemukan pada perangkat ini. Anda tetap bisa mengetik langsung.";
    case "network":
      return "Koneksi ke layanan pengenalan suara sedang terganggu. Silakan coba lagi atau lanjutkan dengan mengetik.";
    case "no-speech":
    case "aborted":
      return null;
    default:
      return null;
  }
}

const emptySubscribe = () => () => {};

function getSpeechSupportedSnapshot(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  const speechWindow = window as WindowWithSpeech;
  return Boolean(
    speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition
  );
}

function getSpeechSupportedServerSnapshot(): boolean {
  return true;
}

export function useSpeechRecognition({
  lang = "id-ID",
  onResult,
}: UseSpeechRecognitionOptions = {}): UseSpeechRecognitionReturn {
  const isSupported = useSyncExternalStore(
    emptySubscribe,
    getSpeechSupportedSnapshot,
    getSpeechSupportedServerSnapshot
  );
  const [isListening, setIsListening] = useState<boolean>(false);
  const [interimTranscript, setInterimTranscript] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const onResultRef = useRef(onResult);

  // Manual user-intent ref: stays true across silence pauses & browser auto-restarts
  // until the user explicitly clicks Stop / Selesai (or permission is denied).
  const isListeningRef = useRef<boolean>(false);

  // Accumulated finalized transcript across all auto-restarts in the current session
  const finalTranscriptRef = useRef<string>("");
  // Current recognition instance's finalized & interim chunks (committed on instance end)
  const instanceFinalRef = useRef<string>("");
  const instanceInterimRef = useRef<string>("");

  const restartTimerRef = useRef<number | null>(null);
  const stopFlushTimerRef = useRef<number | null>(null);
  const consecutiveErrorsRef = useRef<number>(0);
  const sessionIdRef = useRef<number>(0);
  const emittedSessionIdRef = useRef<number>(0);

  useEffect(() => {
    onResultRef.current = onResult;
  }, [onResult]);

  const clearTimers = useCallback(() => {
    if (restartTimerRef.current !== null) {
      window.clearTimeout(restartTimerRef.current);
      restartTimerRef.current = null;
    }
    if (stopFlushTimerRef.current !== null) {
      window.clearTimeout(stopFlushTimerRef.current);
      stopFlushTimerRef.current = null;
    }
  }, []);

  const commitInstanceBuffers = useCallback(() => {
    const pendingFinal = normalizeSpaces(instanceFinalRef.current);
    const pendingInterim = normalizeSpaces(instanceInterimRef.current);
    const toCommit = pendingFinal
      ? appendTranscriptSafe(pendingFinal, pendingInterim)
      : pendingInterim;

    if (toCommit) {
      finalTranscriptRef.current = appendTranscriptSafe(
        finalTranscriptRef.current,
        toCommit
      );
    }
    instanceFinalRef.current = "";
    instanceInterimRef.current = "";
  }, []);

  const emitAccumulatedOnce = useCallback(
    (sessionId: number) => {
      if (emittedSessionIdRef.current === sessionId) {
        return;
      }
      commitInstanceBuffers();
      const fullText = normalizeSpaces(finalTranscriptRef.current);
      emittedSessionIdRef.current = sessionId;
      finalTranscriptRef.current = "";
      instanceFinalRef.current = "";
      instanceInterimRef.current = "";
      setInterimTranscript("");

      if (fullText) {
        onResultRef.current?.(fullText);
      }
    },
    [commitInstanceBuffers]
  );

  const spawnRecognitionInstance = useCallback(
    (activeSessionId: number) => {
      if (typeof window === "undefined") return;
      if (!isListeningRef.current || sessionIdRef.current !== activeSessionId) {
        return;
      }

      const speechWindow = window as WindowWithSpeech;
      const SpeechCtor =
        speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;

      if (!SpeechCtor) {
        isListeningRef.current = false;
        setIsListening(false);
        setErrorMessage(
          "Browser ini belum mendukung Web Speech API. Gunakan Google Chrome / Edge terbaru, atau ketik langsung pada kolom yang tersedia."
        );
        return;
      }

      // Cleanly release any previous instance before spawning a fresh one
      if (recognitionRef.current) {
        try {
          recognitionRef.current.onstart = null;
          recognitionRef.current.onresult = null;
          recognitionRef.current.onerror = null;
          recognitionRef.current.onend = null;
          recognitionRef.current.abort();
        } catch {
          // Ignore cleanup errors
        }
        recognitionRef.current = null;
      }

      instanceFinalRef.current = "";
      instanceInterimRef.current = "";

      try {
        const recognition = new SpeechCtor();
        recognition.lang = lang;
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.maxAlternatives = 1;

        recognition.onstart = () => {
          if (sessionIdRef.current !== activeSessionId) return;
          consecutiveErrorsRef.current = 0;
          setIsListening(true);
        };

        recognition.onresult = (event: SpeechRecognitionEventLike) => {
          if (sessionIdRef.current !== activeSessionId) return;
          consecutiveErrorsRef.current = 0;

          const finalParts: string[] = [];
          const interimParts: string[] = [];

          for (let i = 0; i < event.results.length; i += 1) {
            const result = event.results[i];
            const piece = normalizeSpaces(result[0]?.transcript ?? "");
            if (!piece) continue;
            if (result.isFinal) {
              finalParts.push(piece);
            } else {
              interimParts.push(piece);
            }
          }

          const instanceFinal = normalizeSpaces(finalParts.join(" "));
          const instanceInterim = normalizeSpaces(interimParts.join(" "));
          instanceFinalRef.current = instanceFinal;
          instanceInterimRef.current = instanceInterim;

          // Combine previous auto-restarted finals + current finals + live interim words
          const withFinal = appendTranscriptSafe(
            finalTranscriptRef.current,
            instanceFinal
          );
          const livePreview = appendTranscriptSafe(withFinal, instanceInterim);
          setInterimTranscript(livePreview);
        };

        recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
          if (sessionIdRef.current !== activeSessionId) return;

          const errCode = event.error;

          // Calmly ignore light/pause errors while user is still actively speaking
          if (
            (errCode === "no-speech" || errCode === "aborted") &&
            isListeningRef.current
          ) {
            return;
          }

          // Fatal permission / hardware errors: stop cleanly and notify user politely
          if (
            errCode === "not-allowed" ||
            errCode === "service-not-allowed" ||
            errCode === "audio-capture"
          ) {
            isListeningRef.current = false;
            clearTimers();
            setIsListening(false);
            const friendly = mapFatalSpeechErrorToIndonesian(errCode);
            if (friendly) {
              setErrorMessage(friendly);
            }
            emitAccumulatedOnce(activeSessionId);
            return;
          }

          // Transient network/other errors: allow gentle retry while active
          consecutiveErrorsRef.current += 1;
          if (
            !isListeningRef.current ||
            consecutiveErrorsRef.current >= MAX_CONSECUTIVE_RESTART_ERRORS
          ) {
            isListeningRef.current = false;
            clearTimers();
            setIsListening(false);
            const friendly = mapFatalSpeechErrorToIndonesian(errCode);
            if (friendly) {
              setErrorMessage(friendly);
            }
            emitAccumulatedOnce(activeSessionId);
          }
        };

        recognition.onend = () => {
          if (sessionIdRef.current !== activeSessionId) return;

          // Preserve everything spoken in this segment into finalTranscriptRef
          commitInstanceBuffers();

          if (isListeningRef.current) {
            // Keep accumulated text visible without flicker while restarting
            setInterimTranscript(finalTranscriptRef.current);

            if (restartTimerRef.current !== null) {
              window.clearTimeout(restartTimerRef.current);
            }
            restartTimerRef.current = window.setTimeout(() => {
              restartTimerRef.current = null;
              if (
                isListeningRef.current &&
                sessionIdRef.current === activeSessionId
              ) {
                spawnRecognitionInstance(activeSessionId);
              }
            }, AUTO_RESTART_DELAY_MS);
            return;
          }

          // User manually pressed Stop / Selesai: finalize cleanly and emit once
          clearTimers();
          setIsListening(false);
          emitAccumulatedOnce(activeSessionId);
        };

        recognitionRef.current = recognition;
        recognition.start();
      } catch {
        // Mobile Chrome occasionally throws InvalidStateError if mic wasn't released yet
        if (
          isListeningRef.current &&
          consecutiveErrorsRef.current < MAX_CONSECUTIVE_RESTART_ERRORS
        ) {
          consecutiveErrorsRef.current += 1;
          restartTimerRef.current = window.setTimeout(() => {
            restartTimerRef.current = null;
            if (
              isListeningRef.current &&
              sessionIdRef.current === activeSessionId
            ) {
              spawnRecognitionInstance(activeSessionId);
            }
          }, AUTO_RESTART_DELAY_MS + 100);
          return;
        }

        isListeningRef.current = false;
        clearTimers();
        setIsListening(false);
        setErrorMessage(
          "Gagal mengaktifkan mikrofon. Pastikan izin mikrofon aktif dan tidak sedang dipakai aplikasi lain."
        );
      }
    },
    [clearTimers, commitInstanceBuffers, emitAccumulatedOnce, lang]
  );

  useEffect(() => {
    return () => {
      isListeningRef.current = false;
      clearTimers();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.onstart = null;
          recognitionRef.current.onresult = null;
          recognitionRef.current.onerror = null;
          recognitionRef.current.onend = null;
          recognitionRef.current.abort();
        } catch {
          // Ignore cleanup errors
        }
        recognitionRef.current = null;
      }
    };
  }, [clearTimers]);

  const stopListening = useCallback(() => {
    const activeSessionId = sessionIdRef.current;
    isListeningRef.current = false;
    clearTimers();
    setIsListening(false);

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors if already ended
      }
    }

    // Fallback flush in case browser doesn't trigger onend immediately after stop()
    stopFlushTimerRef.current = window.setTimeout(() => {
      stopFlushTimerRef.current = null;
      emitAccumulatedOnce(activeSessionId);
    }, STOP_FLUSH_FALLBACK_MS);
  }, [clearTimers, emitAccumulatedOnce]);

  const startListening = useCallback(() => {
    if (typeof window === "undefined") {
      return;
    }

    const speechWindow = window as WindowWithSpeech;
    const SpeechCtor =
      speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;

    if (!SpeechCtor) {
      setErrorMessage(
        "Browser ini belum mendukung Web Speech API. Gunakan Google Chrome / Edge terbaru, atau ketik langsung pada kolom yang tersedia."
      );
      return;
    }

    clearTimers();
    setErrorMessage(null);
    setInterimTranscript("");
    finalTranscriptRef.current = "";
    instanceFinalRef.current = "";
    instanceInterimRef.current = "";
    consecutiveErrorsRef.current = 0;

    sessionIdRef.current += 1;
    const activeSessionId = sessionIdRef.current;
    isListeningRef.current = true;
    setIsListening(true);

    spawnRecognitionInstance(activeSessionId);
  }, [clearTimers, spawnRecognitionInstance]);

  const toggleListening = useCallback(() => {
    if (isListeningRef.current || isListening) {
      stopListening();
    } else {
      startListening();
    }
  }, [isListening, startListening, stopListening]);

  const clearError = useCallback(() => {
    setErrorMessage(null);
  }, []);

  return {
    isSupported,
    isListening,
    interimTranscript,
    errorMessage,
    startListening,
    stopListening,
    toggleListening,
    clearError,
  };
}
