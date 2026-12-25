import {
  fetchOrdersFromPostgres,
  findOrderByBookingCodeInPostgres,
  insertOrderToPostgres,
} from "@/lib/supabaseClient";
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

function writeOrdersCache(slug: string, orders: BusinessOrderRecord[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      getOrdersStorageKey(slug),
      JSON.stringify(orders.slice(0, 60))
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function saveBusinessOrder(
  slug: string,
  order: BusinessOrderRecord
): BusinessOrderRecord[] {
  const existing = getBusinessOrders(slug);
  const next = [order, ...existing].slice(0, 60);
  writeOrdersCache(slug, next);

  // Asynchronous sync to PostgreSQL (public.business_orders) when configured
  void insertOrderToPostgres(slug, order).then((ok) => {
    if (!ok) return;
    const current = getBusinessOrders(slug);
    const marked = current.map((item) =>
      item.id === order.id ? { ...item, syncedToDb: true } : item
    );
    writeOrdersCache(slug, marked);
  });

  return next;
}

export async function syncBusinessOrders(
  slug: string
): Promise<BusinessOrderRecord[]> {
  const localOrders = getBusinessOrders(slug);
  const remoteOrders = await fetchOrdersFromPostgres(slug);
  if (remoteOrders.length === 0) {
    return localOrders;
  }

  const byCode = new Map<string, BusinessOrderRecord>();
  for (const remote of remoteOrders) {
    byCode.set(remote.bookingCode.toUpperCase(), remote);
  }
  for (const local of localOrders) {
    const code = local.bookingCode.toUpperCase();
    if (!byCode.has(code)) {
      byCode.set(code, local);
    }
  }

  const merged = Array.from(byCode.values()).slice(0, 60);
  writeOrdersCache(slug, merged);
  return merged;
}

export async function lookupOrderByCode(
  slug: string,
  code: string
): Promise<BusinessOrderRecord | null> {
  const cleanCode = code.trim().toUpperCase();
  if (!cleanCode) return null;

  const localOrders = getBusinessOrders(slug);
  const localHit = localOrders.find(
    (ord) => ord.bookingCode.toUpperCase() === cleanCode
  );
  if (localHit) return localHit;

  return findOrderByBookingCodeInPostgres(slug, cleanCode);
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
  const year = new Date().getFullYear();
  const prefixMap: Record<BusinessFlowType, string> = {
    booking_schedule: "BK",
    catalog_cart: "INV",
    package_registration: "REG",
    appointment: "APT",
    lead_consultation: "KNS",
  };
  const prefix = prefixMap[flowType] ?? "TRX";
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${year}${randomDigits}`;
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
