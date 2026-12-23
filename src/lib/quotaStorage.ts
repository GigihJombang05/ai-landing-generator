import { APP_CONFIG } from "@/config/appConfig";

export const GENERATE_COUNT_KEY = "ai_lp_usage_count";
const LEGACY_COUNT_KEY = "ai_lp_generate_count";

export function getGenerateCount(): number {
  if (typeof window === "undefined") {
    return 0;
  }

  try {
    const raw =
      window.localStorage.getItem(GENERATE_COUNT_KEY) ??
      window.localStorage.getItem(LEGACY_COUNT_KEY);
    if (!raw) return 0;
    const parsed = Number.parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

export function incrementGenerateCount(): number {
  const next = getGenerateCount() + 1;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(GENERATE_COUNT_KEY, String(next));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }
  return next;
}

export function canGenerateMore(currentCount: number): boolean {
  if (!APP_CONFIG.LIMIT_ENABLED) {
    return true;
  }
  return currentCount < APP_CONFIG.FREE_GENERATE_LIMIT;
}

export function getRemainingQuota(currentCount: number): number {
  return Math.max(0, APP_CONFIG.FREE_GENERATE_LIMIT - currentCount);
}
