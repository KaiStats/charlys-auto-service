import { getSupabaseServer, hasSupabaseServerEnv } from "./supabase-server";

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

// Demo fallback only when Supabase env is not configured.
const memoryBookings: Booking[] = [];

export async function saveBooking(input: BookingInput): Promise<Booking> {
  const record = {
    customer_name: input.customer_name,
    phone: input.phone,
    service_type: input.service_type,
    urgency: input.urgency,
    address: input.address,
    slot: input.slot,
    notes: input.notes ?? null,
    status: "confirmed" as const,
    source: "maya",
  };

  if (hasSupabaseServerEnv()) {
    const supabase = getSupabaseServer();
    const { data, error } = await supabase
      .from("bookings")
      .insert(record)
      .select("id,created_at,status,customer_name,phone,service_type,urgency,address,slot,notes")
      .single();
    if (error) throw new Error(`Booking save failed: ${error.message}`);
    const booking = data as Booking;
    console.log("[bookings] saved(supabase):", { id: booking.id, service_type: booking.service_type, slot: booking.slot });
    return booking;
  }

  const booking: Booking = {
    ...input,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
    status: "confirmed",
  };
  memoryBookings.push(booking);
  console.log("[bookings] saved(memory):", { id: booking.id, service_type: booking.service_type, slot: booking.slot });
  return booking;
}
