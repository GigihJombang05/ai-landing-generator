"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

const emptySubscribe = () => () => {};

function getSpeechSynthesisSupported(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  return (
    "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined"
  );
}

function getSpeechSynthesisServerSnapshot(): boolean {
  return true;
}

export interface UseSpeechSynthesisReturn {
  isSupported: boolean;
  isSpeaking: boolean;
  lastSpokenText: string;
  speak: (text: string, onEnd?: () => void) => void;
  stop: () => void;
}

export function useSpeechSynthesis(lang = "id-ID"): UseSpeechSynthesisReturn {
  const isSupported = useSyncExternalStore(
    emptySubscribe,
    getSpeechSynthesisSupported,
    getSpeechSynthesisServerSnapshot
  );
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [lastSpokenText, setLastSpokenText] = useState("");
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore cleanup errors
        }
      }
    };
  }, []);

  const stop = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cancel errors
      }
    }
    utteranceRef.current = null;
    setIsSpeaking(false);
  }, []);

  const speak = useCallback(
    (text: string, onEnd?: () => void) => {
      const cleaned = text.trim();
      if (!cleaned) {
        onEnd?.();
        return;
      }

      if (
        typeof window === "undefined" ||
        !("speechSynthesis" in window) ||
        typeof SpeechSynthesisUtterance === "undefined"
      ) {
        onEnd?.();
        return;
      }

      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(cleaned);
        utterance.lang = lang;
        utterance.rate = 1.02;
        utterance.pitch = 1;

        const voices = window.speechSynthesis.getVoices();
        const preferredVoice =
          voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ||
          voices.find((v) => v.lang.toLowerCase().startsWith("id"));
        if (preferredVoice) {
          utterance.voice = preferredVoice;
        }

        utterance.onstart = () => {
          setIsSpeaking(true);
          setLastSpokenText(cleaned);
        };

        utterance.onend = () => {
          setIsSpeaking(false);
          utteranceRef.current = null;
          onEnd?.();
        };

        utterance.onerror = () => {
          setIsSpeaking(false);
          utteranceRef.current = null;
          onEnd?.();
        };

        utteranceRef.current = utterance;
        window.speechSynthesis.speak(utterance);
      } catch {
        setIsSpeaking(false);
        onEnd?.();
      }
    },
    [lang]
  );

  return {
    isSupported,
    isSpeaking,
    lastSpokenText,
    speak,
    stop,
  };
}
