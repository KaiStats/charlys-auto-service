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

// Demo in-memory store. Replace with Postgres/Supabase + RLS in production.
const bookings: Booking[] = [];

export async function saveBooking(input: BookingInput): Promise<Booking> {
  const booking: Booking = {
    ...input,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
    status: "confirmed",
  };
  bookings.push(booking);
  console.log("[bookings] saved:", { id: booking.id, service_type: booking.service_type, slot: booking.slot, created_at: booking.created_at });
  return booking;
}

export function getAllBookings(): Booking[] {
  return [...bookings];
}
