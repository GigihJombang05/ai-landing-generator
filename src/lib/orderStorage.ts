import type { BusinessFlowType, BusinessOrderRecord } from "@/types/generator";

export function getOrdersStorageKey(slug: string): string {
  const safeSlug = (slug || "default").trim().toLowerCase() || "default";
  return `ai_lp_orders_${safeSlug}`;
}

export function getBusinessOrders(slug: string): BusinessOrderRecord[] {
  if (typeof window === "undefined") {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(getOrdersStorageKey(slug));
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is BusinessOrderRecord =>
        Boolean(item) &&
        typeof item === "object" &&
        typeof (item as BusinessOrderRecord).id === "string" &&
        typeof (item as BusinessOrderRecord).bookingCode === "string"
    );
  } catch {
    return [];
  }
}

export function saveBusinessOrder(
  slug: string,
  order: BusinessOrderRecord
): BusinessOrderRecord[] {
  const existing = getBusinessOrders(slug);
  const next = [order, ...existing].slice(0, 50);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(
        getOrdersStorageKey(slug),
        JSON.stringify(next)
      );
    } catch {
      // Ignore storage quota errors
    }
  }
  return next;
}

export function clearBusinessOrders(slug: string): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.removeItem(getOrdersStorageKey(slug));
  } catch {
    // Ignore storage errors
  }
}

export function formatRupiah(amount: number): string {
  if (!Number.isFinite(amount) || amount <= 0) {
    return "Gratis";
  }
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function generateOrderId(): string {
  return `ord-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;
}

export function generateBookingCode(flowType: BusinessFlowType): string {
  const prefixMap: Record<BusinessFlowType, string> = {
    booking_schedule: "BKG",
    catalog_cart: "ORD",
    package_registration: "REG",
    appointment: "APT",
    lead_consultation: "KNS",
  };
  const prefix = prefixMap[flowType] ?? "TRX";
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${randomDigits}`;
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
