import { apiFetchJson } from "@/lib/apiClient";
import { supabase } from "@/lib/supabaseClient";
import type { BusinessFlowType, BusinessOrderRecord } from "@/types/generator";

interface BusinessOrderDbRow {
  id: string;
  site_slug?: string;
  siteSlug?: string;
  slug?: string;
  booking_code?: string;
  bookingCode?: string;
  order_code?: string;
  orderCode?: string;
  flow_type?: BusinessOrderRecord["flowType"];
  flowType?: BusinessOrderRecord["flowType"];
  customer_name?: string;
  customerName?: string;
  customer_phone?: string;
  customerPhone?: string;
  notes?: string | null;
  order_date?: string | null;
  booking_date?: string | null;
  date?: string | null;
  item_id?: string | null;
  itemId?: string | null;
  item_name?: string | null;
  itemName?: string | null;
  slots?: string[] | null;
  slot_time?: string | null;
  quantity?: number | null;
  cart_items?: BusinessOrderRecord["cartItems"] | null;
  cartItems?: BusinessOrderRecord["cartItems"] | null;
  items?: unknown;
  fulfillment_mode?: BusinessOrderRecord["fulfillmentMode"] | null;
  fulfillmentMode?: BusinessOrderRecord["fulfillmentMode"] | null;
  total_amount?: number;
  totalAmount?: number;
  status?: BusinessOrderRecord["status"];
  whatsapp_url?: string | null;
  whatsappUrl?: string | null;
  created_at?: string;
  createdAt?: string;
}

function normalizeRemoteOrder(raw: BusinessOrderDbRow): BusinessOrderRecord | null {
  const bookingCode = (
    raw.bookingCode ||
    raw.booking_code ||
    raw.orderCode ||
    raw.order_code ||
    ""
  ).trim();
  const customerName = (raw.customerName || raw.customer_name || "").trim();
  if (!bookingCode || !customerName) return null;

  const createdRaw = raw.createdAt || raw.created_at || "";
  let formattedCreated = createdRaw;
  if (createdRaw && !Number.isNaN(Date.parse(createdRaw))) {
    formattedCreated = new Date(createdRaw).toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  const parsedSlots = Array.isArray(raw.slots)
    ? raw.slots
    : typeof raw.slot_time === "string" && raw.slot_time.trim()
      ? raw.slot_time
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      : undefined;

  const rawItemsArray = Array.isArray(raw.cartItems)
    ? raw.cartItems
    : Array.isArray(raw.cart_items)
      ? raw.cart_items
      : Array.isArray(raw.items)
        ? (raw.items as Array<{
            itemId?: string;
            name?: string;
            price?: number;
            qty?: number;
          }>)
        : undefined;

  const firstItemMeta =
    rawItemsArray && rawItemsArray.length > 0 ? rawItemsArray[0] : undefined;

  return {
    id: String(raw.id || `ord-${bookingCode}`),
    bookingCode,
    flowType: raw.flowType || raw.flow_type || "booking_schedule",
    customerName,
    customerPhone: raw.customerPhone || raw.customer_phone || "",
    notes: raw.notes ?? undefined,
    date: raw.date ?? raw.booking_date ?? raw.order_date ?? undefined,
    itemId: raw.itemId ?? raw.item_id ?? firstItemMeta?.itemId ?? undefined,
    itemName: raw.itemName ?? raw.item_name ?? firstItemMeta?.name ?? undefined,
    slots: parsedSlots,
    quantity: raw.quantity ?? firstItemMeta?.qty ?? undefined,
    cartItems:
      (raw.flowType || raw.flow_type) === "catalog_cart" && rawItemsArray
        ? rawItemsArray.map((it, idx) => ({
            itemId: it.itemId || `item-${idx}`,
            name: it.name || "Item",
            price: Number(it.price) || 0,
            qty: Number(it.qty) || 1,
          }))
        : undefined,
    fulfillmentMode:
      raw.fulfillmentMode ?? raw.fulfillment_mode ?? undefined,
    totalAmount: Number(raw.totalAmount ?? raw.total_amount ?? 0) || 0,
    status: raw.status || "Menunggu Konfirmasi",
    whatsappUrl: raw.whatsappUrl || raw.whatsapp_url || "",
    createdAt: formattedCreated,
    syncedToDb: true,
  };
}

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

async function postOrderToRestApi(
  slug: string,
  order: BusinessOrderRecord
): Promise<boolean> {
  const serializedItems =
    order.cartItems && order.cartItems.length > 0
      ? order.cartItems
      : order.itemName
        ? [
            {
              itemId: order.itemId ?? "item-1",
              name: order.itemName,
              price:
                order.quantity && order.quantity > 0
                  ? Math.round(order.totalAmount / order.quantity)
                  : order.totalAmount,
              qty: order.quantity ?? 1,
            },
          ]
        : [];

  const res = await apiFetchJson("/api/orders", {
    method: "POST",
    body: JSON.stringify({
      id: order.id,
      slug,
      siteSlug: slug,
      orderCode: order.bookingCode,
      bookingCode: order.bookingCode,
      flowType: order.flowType,
      customerName: order.customerName,
      customerPhone: order.customerPhone,
      notes: order.notes ?? null,
      bookingDate: order.date ?? null,
      orderDate: order.date ?? null,
      date: order.date ?? null,
      slotTime:
        order.slots && order.slots.length > 0 ? order.slots.join(", ") : null,
      slots: order.slots ?? [],
      itemId: order.itemId ?? null,
      itemName: order.itemName ?? null,
      quantity: order.quantity ?? 1,
      items: serializedItems,
      cartItems: order.cartItems ?? [],
      fulfillmentMode: order.fulfillmentMode ?? null,
      totalAmount: order.totalAmount,
      status: order.status,
      whatsappUrl: order.whatsappUrl,
      createdAt: order.createdAt,
    }),
  });
  return res.ok;
}

async function fetchOrdersFromRestApi(
  slug: string
): Promise<{ ok: boolean; orders: BusinessOrderRecord[] }> {
  if (!slug) return { ok: false, orders: [] };
  const res = await apiFetchJson<unknown>(
    `/api/orders/${encodeURIComponent(slug)}`,
    { method: "GET" }
  );
  if (!res.ok || !res.data) {
    return { ok: false, orders: [] };
  }

  const rawArray = Array.isArray(res.data)
    ? res.data
    : Array.isArray((res.data as { orders?: unknown[] }).orders)
      ? (res.data as { orders: unknown[] }).orders
      : Array.isArray((res.data as { data?: unknown[] }).data)
        ? (res.data as { data: unknown[] }).data
        : [];

  const parsed = rawArray
    .map((row) => normalizeRemoteOrder(row as BusinessOrderDbRow))
    .filter((item): item is BusinessOrderRecord => item !== null);

  return { ok: true, orders: parsed };
}

async function insertOrderIntoSupabase(
  slug: string,
  order: BusinessOrderRecord
): Promise<boolean> {
  if (!supabase) return false;
  try {
    const { error } = await supabase.from("business_orders").insert({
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
    });
    return !error;
  } catch {
    return false;
  }
}

export function saveBusinessOrder(
  slug: string,
  order: BusinessOrderRecord
): BusinessOrderRecord[] {
  const existing = getBusinessOrders(slug);
  const next = [order, ...existing].slice(0, 60);
  writeOrdersCache(slug, next);

  void postOrderToRestApi(slug, order).then(async (apiOk) => {
    const synced = apiOk || (await insertOrderIntoSupabase(slug, order));
    if (!synced) return;
    const current = getBusinessOrders(slug);
    const marked = current.map((item) =>
      item.id === order.id ? { ...item, syncedToDb: true } : item
    );
    writeOrdersCache(slug, marked);
  });

  return next;
}

export async function saveBusinessOrderAsync(
  slug: string,
  order: BusinessOrderRecord
): Promise<{ orders: BusinessOrderRecord[]; syncedToDb: boolean }> {
  // Priority 1: Central PostgreSQL REST API (POST ${API_URL}/api/orders)
  const apiOk = await postOrderToRestApi(slug, order);
  // Priority 2: Direct Supabase fallback if configured and REST API offline
  const syncedToDb = apiOk || (await insertOrderIntoSupabase(slug, order));

  const finalOrder: BusinessOrderRecord = {
    ...order,
    syncedToDb,
  };
  const existing = getBusinessOrders(slug).filter(
    (item) => item.id !== finalOrder.id
  );
  const next = [finalOrder, ...existing].slice(0, 60);
  writeOrdersCache(slug, next);
  return { orders: next, syncedToDb };
}

export async function syncBusinessOrders(
  slug: string
): Promise<{ orders: BusinessOrderRecord[]; apiConnected: boolean }> {
  const localOrders = getBusinessOrders(slug);
  if (!slug) {
    return { orders: localOrders, apiConnected: false };
  }

  let remoteOrders: BusinessOrderRecord[] = [];
  let apiConnected = false;

  // Priority 1: Central PostgreSQL REST API (GET ${API_URL}/api/orders/${slug})
  const apiResult = await fetchOrdersFromRestApi(slug);
  if (apiResult.ok) {
    remoteOrders = apiResult.orders;
    apiConnected = true;
  } else if (supabase) {
    // Priority 2: Direct Supabase fallback if configured
    try {
      const { data, error } = await supabase
        .from("business_orders")
        .select("*")
        .eq("site_slug", slug)
        .order("created_at", { ascending: false })
        .limit(60);

      if (!error && Array.isArray(data)) {
        remoteOrders = (data as BusinessOrderDbRow[])
          .map(normalizeRemoteOrder)
          .filter((item): item is BusinessOrderRecord => item !== null);
        apiConnected = true;
      }
    } catch {
      // Keep local fallback
    }
  }

  if (remoteOrders.length === 0) {
    return { orders: localOrders, apiConnected };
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
  return { orders: merged, apiConnected };
}

export async function getBookedSlotsAsync(
  slug: string,
  itemId: string,
  date: string
): Promise<string[]> {
  const booked = new Set<string>();

  for (const ord of getBusinessOrders(slug)) {
    if (ord.itemId === itemId && ord.date === date && Array.isArray(ord.slots)) {
      ord.slots.forEach((s) => booked.add(s));
    }
  }

  // Priority 1: Fetch latest orders from GET ${API_URL}/api/orders/${slug}
  const apiResult = await fetchOrdersFromRestApi(slug);
  if (apiResult.ok) {
    for (const ord of apiResult.orders) {
      if (
        ord.itemId === itemId &&
        ord.date === date &&
        Array.isArray(ord.slots)
      ) {
        ord.slots.forEach((s) => booked.add(s));
      }
    }
    return Array.from(booked);
  }

  // Priority 2: Direct Supabase fallback if configured
  if (supabase && slug && itemId && date) {
    try {
      const { data, error } = await supabase
        .from("business_orders")
        .select("slots")
        .eq("site_slug", slug)
        .eq("item_id", itemId)
        .eq("order_date", date);

      if (!error && Array.isArray(data)) {
        for (const row of data as Array<{ slots?: string[] | null }>) {
          if (Array.isArray(row.slots)) {
            row.slots.forEach((s) => booked.add(s));
          }
        }
      }
    } catch {
      // Keep local fallback slots
    }
  }

  return Array.from(booked);
}

export async function searchOrdersAsync(
  slug: string,
  query: string
): Promise<{ orders: BusinessOrderRecord[]; fromApi: boolean }> {
  const cleanQuery = query.trim().toLowerCase();
  if (!cleanQuery) return { orders: [], fromApi: false };

  const matchesQuery = (ord: BusinessOrderRecord): boolean => {
    return (
      ord.bookingCode.toLowerCase().includes(cleanQuery) ||
      ord.customerName.toLowerCase().includes(cleanQuery) ||
      ord.customerPhone.toLowerCase().includes(cleanQuery) ||
      (ord.itemName || "").toLowerCase().includes(cleanQuery)
    );
  };

  // Priority 1: Check central REST API orders (GET /api/orders/:slug)
  const apiResult = await fetchOrdersFromRestApi(slug);
  if (apiResult.ok) {
    const apiHits = apiResult.orders.filter(matchesQuery);
    if (apiHits.length > 0) {
      return { orders: apiHits, fromApi: true };
    }
  }

  // Priority 2: Direct Supabase fallback
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("business_orders")
        .select("*")
        .eq("site_slug", slug)
        .order("created_at", { ascending: false })
        .limit(60);

      if (!error && Array.isArray(data)) {
        const remote = (data as BusinessOrderDbRow[])
          .map(normalizeRemoteOrder)
          .filter((item): item is BusinessOrderRecord => item !== null)
          .filter(matchesQuery);
        if (remote.length > 0) {
          return { orders: remote, fromApi: true };
        }
      }
    } catch {
      // Fallback to local cache
    }
  }

  // Priority 3: LocalStorage cache
  const localHits = getBusinessOrders(slug).filter(matchesQuery);
  return { orders: localHits, fromApi: apiResult.ok };
}

export async function lookupOrderByCode(
  slug: string,
  code: string
): Promise<BusinessOrderRecord | null> {
  const cleanCode = code.trim().toUpperCase();
  if (!cleanCode) return null;

  const { orders } = await searchOrdersAsync(slug, cleanCode);
  if (orders.length === 0) return null;

  return (
    orders.find((ord) => ord.bookingCode.toUpperCase() === cleanCode) ??
    orders[0]
  );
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
    booking_schedule: "BKG",
    catalog_cart: "INV",
    package_registration: "REG",
    appointment: "APT",
    custom_order: "ORD",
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
