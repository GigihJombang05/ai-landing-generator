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

function mapSpeechErrorToIndonesian(errorCode: string): string {
  switch (errorCode) {
    case "not-allowed":
    case "service-not-allowed":
      return "Izin mikrofon ditolak browser. Silakan izinkan akses mikrofon atau gunakan input teks.";
    case "no-speech":
      return "Suara tidak terdeteksi. Coba bicara lebih dekat ke mikrofon lalu klik tombol rekam lagi.";
    case "audio-capture":
      return "Mikrofon tidak ditemukan pada perangkat ini. Anda tetap bisa mengetik langsung.";
    case "network":
      return "Koneksi jaringan ke layanan pengenalan suara terganggu. Silakan coba lagi atau ketik manual.";
    case "aborted":
      return "";
    default:
      return "Input suara sedang tidak tersedia. Silakan gunakan input teks sebagai alternatif.";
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
  const latestFinalRef = useRef<string>("");
  const latestCombinedRef = useRef<string>("");
  const finalizeTimerRef = useRef<number | null>(null);
  const sessionIdRef = useRef<number>(0);
  const emittedSessionIdRef = useRef<number>(0);
  const lastEmitRef = useRef<{ text: string; at: number }>({ text: "", at: 0 });

  useEffect(() => {
    onResultRef.current = onResult;
  }, [onResult]);

  const clearFinalizeTimer = useCallback(() => {
    if (finalizeTimerRef.current !== null) {
      window.clearTimeout(finalizeTimerRef.current);
      finalizeTimerRef.current = null;
    }
  }, []);

  const emitOnce = useCallback(
    (sessionId: number, rawText: string) => {
      clearFinalizeTimer();
      const cleaned = rawText.replace(/\s+/g, " ").trim();
      if (!cleaned) return;
      if (emittedSessionIdRef.current === sessionId) {
        return;
      }

      const now = Date.now();
      if (
        lastEmitRef.current.text.toLowerCase() === cleaned.toLowerCase() &&
        now - lastEmitRef.current.at < 1800
      ) {
        emittedSessionIdRef.current = sessionId;
        return;
      }

      emittedSessionIdRef.current = sessionId;
      lastEmitRef.current = { text: cleaned, at: now };
      latestFinalRef.current = "";
      latestCombinedRef.current = "";
      setInterimTranscript("");
      onResultRef.current?.(cleaned);
    },
    [clearFinalizeTimer]
  );

  useEffect(() => {
    return () => {
      clearFinalizeTimer();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // Ignore cleanup errors
        }
        recognitionRef.current = null;
      }
    };
  }, [clearFinalizeTimer]);

  const stopListening = useCallback(() => {
    clearFinalizeTimer();
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors if already ended
      }
    }
    setIsListening(false);
  }, [clearFinalizeTimer]);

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

    clearFinalizeTimer();
    setErrorMessage(null);
    setInterimTranscript("");
    latestFinalRef.current = "";
    latestCombinedRef.current = "";
    sessionIdRef.current += 1;
    const activeSessionId = sessionIdRef.current;

    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        // Ignore abort error
      }
    }

    try {
      const recognition = new SpeechCtor();
      recognition.lang = lang;
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        if (sessionIdRef.current !== activeSessionId) return;
        setIsListening(true);
      };

      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        if (sessionIdRef.current !== activeSessionId) return;

        // Accumulate across ALL results (0..length-1) so multi-segment sentences are never truncated
        const finalParts: string[] = [];
        const interimParts: string[] = [];
        let allResultsFinal = event.results.length > 0;

        for (let i = 0; i < event.results.length; i += 1) {
          const result = event.results[i];
          const text = (result[0]?.transcript ?? "").trim();
          if (!text) continue;
          if (result.isFinal) {
            finalParts.push(text);
          } else {
            allResultsFinal = false;
            interimParts.push(text);
          }
        }

        const fullFinal = finalParts.join(" ").replace(/\s+/g, " ").trim();
        const combined = [...finalParts, ...interimParts]
          .join(" ")
          .replace(/\s+/g, " ")
          .trim();

        if (fullFinal) {
          latestFinalRef.current = fullFinal;
        }
        if (combined) {
          latestCombinedRef.current = combined;
          setInterimTranscript(combined);
        }

        // Wait briefly after all segments are final so trailing words aren't dropped; onend emits immediately if earlier
        clearFinalizeTimer();
        if (allResultsFinal && fullFinal) {
          finalizeTimerRef.current = window.setTimeout(() => {
            if (sessionIdRef.current !== activeSessionId) return;
            try {
              recognition.stop();
            } catch {
              // Ignore stop errors
            }
            emitOnce(activeSessionId, latestFinalRef.current || fullFinal);
          }, 420);
        }
      };

      recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
        if (sessionIdRef.current !== activeSessionId) return;
        clearFinalizeTimer();
        const message = mapSpeechErrorToIndonesian(event.error);
        if (message) {
          setErrorMessage(message);
        }
        setIsListening(false);
        setInterimTranscript("");
        latestFinalRef.current = "";
        latestCombinedRef.current = "";
      };

      recognition.onend = () => {
        if (sessionIdRef.current !== activeSessionId) return;
        clearFinalizeTimer();
        setIsListening(false);
        const completedTranscript = (
          latestFinalRef.current || latestCombinedRef.current
        ).trim();
        if (completedTranscript) {
          emitOnce(activeSessionId, completedTranscript);
        } else {
          setInterimTranscript("");
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setIsListening(false);
      setErrorMessage(
        "Gagal mengaktifkan mikrofon. Pastikan tab tidak sedang menggunakan mikrofon lain."
      );
    }
  }, [clearFinalizeTimer, emitOnce, lang]);

  const toggleListening = useCallback(() => {
    if (isListening) {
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
