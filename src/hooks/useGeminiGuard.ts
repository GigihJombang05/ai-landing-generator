"use client";

import { useEffect, useState } from "react";
import {
  getGeminiGuardSnapshot,
  subscribeGeminiGuard,
  type GeminiGuardSnapshot,
} from "@/lib/aiClient";

export interface UseGeminiGuardState extends GeminiGuardSnapshot {
  isLocked: boolean;
}

export function useGeminiGuard(): UseGeminiGuardState {
  const [snapshot, setSnapshot] = useState<GeminiGuardSnapshot>(() =>
    getGeminiGuardSnapshot()
  );

  useEffect(() => {
    const sync = () => {
      setSnapshot(getGeminiGuardSnapshot());
    };
    sync();
    const unsubscribe = subscribeGeminiGuard(sync);
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (snapshot.cooldownRemainingSec <= 0) return;
    const timer = window.setInterval(() => {
      setSnapshot(getGeminiGuardSnapshot());
    }, 1000);
    return () => window.clearInterval(timer);
  }, [snapshot.cooldownRemainingSec]);

  return {
    ...snapshot,
    isLocked: snapshot.isBusy || snapshot.cooldownRemainingSec > 0,
  };
}
