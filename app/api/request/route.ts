import { NextResponse } from "next/server";
import { saveBooking, type BookingInput } from "@/lib/bookings";

function mapService(service: string): BookingInput["service_type"] {
  const s = service.toLowerCase();
  if (s.includes("engine") && !s.includes("check")) return "engine_repair";
  if (s.includes("transmission")) return "transmission";
  if (s.includes("brake") || s.includes("suspension") || s.includes("steering")) return "brakes_steering_suspension";
  if (s.includes("a/c") || s.includes("ac") || s.includes("heat") || s.includes("hvac")) return "ac_heating";
  if (s.includes("electrical") || s.includes("light") || s.includes("no-start") || s.includes("battery")) return "electrical_lights";
  if (s.includes("oil") || s.includes("maintenance")) return "oil_change_maintenance";
  if (s.includes("pre-purchase") || s.includes("inspection")) return "pre_purchase_inspection";
  if (s.includes("check engine") || s.includes("diagnos")) return "diagnostics";
  return "other";
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body?.name || "").slice(0, 100).trim();
    const phone = String(body?.phone || "").slice(0, 40).trim();
    const vehicle = String(body?.vehicle || "").slice(0, 120).trim();
    const service = String(body?.service || "Other").slice(0, 120).trim();
    const message = String(body?.message || "").slice(0, 2000).trim();

    if (!name || !phone || !message) {
      return NextResponse.json({ error: "Name, phone, and issue are required." }, { status: 400 });
    }

    const record = await saveBooking({
      customer_name: name,
      phone,
      service_type: mapService(service),
      urgency: "website request",
      address: "Bring-in / not specified (website form)",
      slot: "Pending confirmation (shop will call)",
      notes: `[Website request] service=${service}; vehicle=${vehicle || "Not provided"}; issue=${message}`.slice(0, 500),
    });

    console.log("[service-request]", { id: record.id, service, vehicle: vehicle || undefined });

    return NextResponse.json({
      ok: true,
      id: record.id,
      reply: "Request received. Maya has your details and the shop will follow up by phone to confirm. For urgent (non-emergency) issues, call (702) 647-1920.",
    });
  } catch (err) {
    console.error("request error", err);
    return NextResponse.json({ error: "Unable to submit request." }, { status: 500 });
  }
}
