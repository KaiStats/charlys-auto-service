export interface BookingInput {
  customer_name: string;
  phone: string;
  service_type:
    | "diagnostics"
    | "engine_repair"
    | "transmission"
    | "brakes_steering_suspension"
    | "ac_heating"
    | "electrical_lights"
    | "oil_change_maintenance"
    | "pre_purchase_inspection"
    | "other";
  urgency: string;
  address: string;
  slot: string;
  notes?: string;
}

export interface Booking extends BookingInput {
  id: string;
  created_at: string;
  status: "pending" | "confirmed";
}

const TABLE = "service_requests";

// shortcut: in-memory fallback only for local dev without Supabase env; production fails loudly instead.
const devBookings: Booking[] = [];

export function supabaseConfig() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return url && key ? { url: url.replace(/\/$/, ""), key } : null;
}

export async function saveBooking(input: BookingInput): Promise<Booking> {
  const cfg = supabaseConfig();
  if (!cfg) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY are not set; refusing to drop a customer request.");
    }
    const booking: Booking = { ...input, id: crypto.randomUUID(), created_at: new Date().toISOString(), status: "pending" };
    devBookings.push(booking);
    console.warn("[bookings] Supabase not configured; kept in memory (dev only):", booking.id);
    return booking;
  }

  const res = await fetch(`${cfg.url}/rest/v1/${TABLE}`, {
    method: "POST",
    headers: {
      apikey: cfg.key,
      Authorization: `Bearer ${cfg.key}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    body: JSON.stringify(input),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Supabase insert failed: ${res.status} ${await res.text().catch(() => "")}`.slice(0, 300));
  }
  const [row] = (await res.json()) as Booking[];
  console.log("[bookings] saved:", { id: row.id, service_type: row.service_type, created_at: row.created_at });
  return row;
}
