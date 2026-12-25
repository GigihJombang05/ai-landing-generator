import type { BusinessOrderRecord, StoredSiteRecord } from "@/types/generator";

const SUPABASE_URL = (process.env.NEXT_PUBLIC_SUPABASE_URL || "")
  .trim()
  .replace(/\/+$/, "");
const SUPABASE_ANON_KEY = (
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
).trim();

export function isSupabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

function buildRestHeaders(extra?: Record<string, string>): Record<string, string> {
  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    "Content-Type": "application/json",
    ...extra,
  };
}

interface GeneratedSiteRow {
  slug: string;
  brand_name: string;
  brief: StoredSiteRecord["brief"];
  landing_page: StoredSiteRecord["landingPage"];
  agent_logs: StoredSiteRecord["agentLogs"];
  revisions: StoredSiteRecord["revisions"];
  payment_proof?: StoredSiteRecord["paymentProof"];
  published_at?: string | null;
  created_at: string;
  updated_at: string;
}

interface BusinessOrderRow {
  id: string;
  site_slug: string;
  booking_code: string;
  flow_type: BusinessOrderRecord["flowType"];
  customer_name: string;
  customer_phone: string;
  notes?: string | null;
  order_date?: string | null;
  item_id?: string | null;
  item_name?: string | null;
  slots?: string[] | null;
  quantity?: number | null;
  cart_items?: BusinessOrderRecord["cartItems"] | null;
  fulfillment_mode?: BusinessOrderRecord["fulfillmentMode"] | null;
  total_amount: number;
  status: BusinessOrderRecord["status"];
  whatsapp_url?: string | null;
  created_at: string;
}

function rowToStoredSite(row: GeneratedSiteRow): StoredSiteRecord {
  return {
    slug: row.slug,
    brief: row.brief,
    landingPage: row.landing_page,
    agentLogs: Array.isArray(row.agent_logs) ? row.agent_logs : [],
    revisions: Array.isArray(row.revisions) ? row.revisions : [],
    paymentProof: row.payment_proof ?? null,
    publishedAt: row.published_at ?? null,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function rowToBusinessOrder(row: BusinessOrderRow): BusinessOrderRecord {
  const formattedCreated = row.created_at
    ? new Date(row.created_at).toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";

  return {
    id: row.id,
    bookingCode: row.booking_code,
    flowType: row.flow_type,
    customerName: row.customer_name,
    customerPhone: row.customer_phone,
    notes: row.notes ?? undefined,
    date: row.order_date ?? undefined,
    itemId: row.item_id ?? undefined,
    itemName: row.item_name ?? undefined,
    slots: Array.isArray(row.slots) ? row.slots : undefined,
    quantity: row.quantity ?? undefined,
    cartItems: Array.isArray(row.cart_items) ? row.cart_items : undefined,
    fulfillmentMode: row.fulfillment_mode ?? undefined,
    totalAmount: Number(row.total_amount) || 0,
    status: row.status || "Menunggu Konfirmasi",
    whatsappUrl: row.whatsapp_url || "",
    createdAt: formattedCreated,
    syncedToDb: true,
  };
}

export async function upsertSiteToPostgres(
  record: StoredSiteRecord
): Promise<boolean> {
  if (!isSupabaseConfigured() || typeof window === "undefined") {
    return false;
  }

  try {
    const payload: GeneratedSiteRow = {
      slug: record.slug,
      brand_name: record.landingPage.brandName || record.brief.brandName,
      brief: record.brief,
      landing_page: record.landingPage,
      agent_logs: record.agentLogs,
      revisions: record.revisions,
      payment_proof: record.paymentProof ?? null,
      published_at: record.publishedAt,
      created_at: record.createdAt || new Date().toISOString(),
      updated_at: record.updatedAt || new Date().toISOString(),
    };

    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/generated_sites?on_conflict=slug`,
      {
        method: "POST",
        headers: buildRestHeaders({
          Prefer: "resolution=merge-duplicates,return=minimal",
        }),
        body: JSON.stringify(payload),
      }
    );
    return res.ok;
  } catch {
    return false;
  }
}

export async function fetchSiteFromPostgres(
  slug: string
): Promise<StoredSiteRecord | null> {
  if (!isSupabaseConfigured() || typeof window === "undefined" || !slug) {
    return null;
  }

  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/generated_sites?slug=eq.${encodeURIComponent(slug)}&select=*&limit=1`,
      {
        method: "GET",
        headers: buildRestHeaders(),
      }
    );
    if (!res.ok) return null;
    const rows = (await res.json()) as GeneratedSiteRow[];
    if (!Array.isArray(rows) || rows.length === 0) return null;
    return rowToStoredSite(rows[0]);
  } catch {
    return null;
  }
}

export async function insertOrderToPostgres(
  slug: string,
  order: BusinessOrderRecord
): Promise<boolean> {
  if (!isSupabaseConfigured() || typeof window === "undefined") {
    return false;
  }

  try {
    const payload = {
      id: order.id,
      site_slug: slug,
      booking_code: order.bookingCode,
      flow_type: order.flowType,
      customer_name: order.customerName,
      customer_phone: order.customerPhone,
      notes: order.notes ?? null,
      order_date: order.date ?? null,
      item_id: order.itemId ?? null,
      item_name: order.itemName ?? null,
      slots: order.slots ?? [],
      quantity: order.quantity ?? 1,
      cart_items: order.cartItems ?? [],
      fulfillment_mode: order.fulfillmentMode ?? null,
      total_amount: order.totalAmount,
      status: order.status,
      whatsapp_url: order.whatsappUrl,
    };

    const res = await fetch(`${SUPABASE_URL}/rest/v1/business_orders`, {
      method: "POST",
      headers: buildRestHeaders({ Prefer: "return=minimal" }),
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function fetchOrdersFromPostgres(
  slug: string
): Promise<BusinessOrderRecord[]> {
  if (!isSupabaseConfigured() || typeof window === "undefined" || !slug) {
    return [];
  }

  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/business_orders?site_slug=eq.${encodeURIComponent(slug)}&select=*&order=created_at.desc&limit=50`,
      {
        method: "GET",
        headers: buildRestHeaders(),
      }
    );
    if (!res.ok) return [];
    const rows = (await res.json()) as BusinessOrderRow[];
    if (!Array.isArray(rows)) return [];
    return rows.map(rowToBusinessOrder);
  } catch {
    return [];
  }
}

export async function findOrderByBookingCodeInPostgres(
  slug: string,
  bookingCode: string
): Promise<BusinessOrderRecord | null> {
  const cleanCode = bookingCode.trim().toUpperCase();
  if (!isSupabaseConfigured() || typeof window === "undefined" || !cleanCode) {
    return null;
  }

  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/business_orders?site_slug=eq.${encodeURIComponent(slug)}&booking_code=eq.${encodeURIComponent(cleanCode)}&select=*&limit=1`,
      {
        method: "GET",
        headers: buildRestHeaders(),
      }
    );
    if (!res.ok) return null;
    const rows = (await res.json()) as BusinessOrderRow[];
    if (!Array.isArray(rows) || rows.length === 0) return null;
    return rowToBusinessOrder(rows[0]);
  } catch {
    return null;
  }
}
