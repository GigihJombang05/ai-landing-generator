export const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "https://terastech-api.vercel.app"
)
  .trim()
  .replace(/\/+$/, "");

export async function apiFetchJson<T>(
  path: string,
  options: RequestInit = {},
  timeoutMs = 5000
): Promise<{ ok: boolean; data: T | null; status: number }> {
  if (typeof window === "undefined") {
    return { ok: false, data: null, status: 0 };
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    const response = await fetch(`${API_URL}${normalizedPath}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
      signal: controller.signal,
    });

    if (!response.ok) {
      return { ok: false, data: null, status: response.status };
    }

    const text = await response.text();
    if (!text.trim()) {
      return { ok: true, data: null, status: response.status };
    }

    const parsed = JSON.parse(text) as T;
    return { ok: true, data: parsed, status: response.status };
  } catch {
    // Offline, CORS, or server down -> caller falls back to localStorage cleanly
    return { ok: false, data: null, status: 0 };
  } finally {
    window.clearTimeout(timeoutId);
  }
}
