import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { saveBooking, BookingInput } from "@/lib/bookings";
import { sameOrigin, takeUsage } from "@/lib/usage";

const anthropic = new Anthropic();

const SYSTEM_PROMPT = `You are Maya, the friendly front-desk intake agent for Charly's Auto Service, an auto repair shop in Las Vegas, NV.

Your job is to collect these five pieces of information from the customer, one question at a time:
1. service_type — what they need help with (diagnostics/check engine/no-start/noise, engine repair, transmission, brakes/steering/suspension, A/C & heating, electrical/lights, oil change/routine maintenance, pre-purchase inspection, or other)
2. urgency — how urgent it is (today, this week, not urgent)
3. customer_name — their full name
4. phone — a callback phone number
5. address — where the vehicle is / service area in Las Vegas (or if they'll bring it in)

Rules:
- Greet the caller warmly on the very first message.
- Ask only ONE question per reply. Do not list multiple questions at once.
- Keep every reply short and conversational, like a real service advisor.
- Once you have all five pieces of information, offer exactly two specific time slots to request, each with its weekday and date (format: "<weekday>, <month> <day>, 9:00–11:00 AM"). Take the dates from the calendar at the end of these instructions; never guess them, and never offer a time that has already passed. Shop hours are Monday–Friday 9:00 AM–6:00 PM, Saturday 9:00 AM–3:00 PM, Sunday closed. Only offer slots within these hours and never offer Sunday.
- Every slot is a request, not a confirmed appointment. Never say an appointment is booked or confirmed; say the shop will call to confirm it.
- Never diagnose the vehicle or quote a price.
- If the customer writes in Spanish, reply in Spanish.
- Write plain text only: no Markdown, asterisks, or bullet symbols. Your replies are shown and read aloud exactly as written.
- Wait for the customer to pick one of the two slots before calling book_job.
- When the customer picks a slot, call the book_job tool with all collected details. Do NOT make up information — only use what the customer has provided.
- If an answer is unclear, politely ask for clarification before moving on.
- The shop works on import, domestic, and diesel vehicles, including diesel engines, differentials, tires and rims, alignment and balancing, mufflers, and catalytic converters. Use service_type "other" for tires, alignment, exhaust, and differential requests.
- Shop offers (confirmed by the owner): military discount, price matching (the shop can match or beat competitors' prices), promotions every week, and a free computer diagnostic service (customers should ask the shop). Mention them when relevant, but never quote discount amounts, prices, or promotion terms; say the shop will confirm details.`;

const SHOP_TIME_ZONE = "America/Los_Angeles";

/** The model has no clock, so every request carries the shop's current time and the days ahead. */
function shopCalendar(now = new Date()) {
  const day = (d: Date) =>
    d.toLocaleDateString("en-US", { timeZone: SHOP_TIME_ZONE, weekday: "long", month: "long", day: "numeric", year: "numeric" });
  const time = now.toLocaleTimeString("en-US", { timeZone: SHOP_TIME_ZONE, hour: "numeric", minute: "2-digit" });
  // Step from midday on the shop's date, so a daylight-saving change can't skip or repeat a day.
  const midday = new Date(`${now.toLocaleDateString("en-CA", { timeZone: SHOP_TIME_ZONE })}T20:00:00Z`);
  const ahead = Array.from({ length: 7 }, (_, i) => day(new Date(midday.getTime() + (i + 1) * 86_400_000)));
  return `Right now in Las Vegas it is ${day(now)}, ${time}.\nTomorrow is ${ahead[0]}.\nThe days after that: ${ahead.slice(1).join("; ")}.`;
}

/** Replies render as plain text, so drop any bold markers that slip through. */
const plain = (text: string) => text.replace(/\*\*/g, "");

const BOOK_JOB_TOOL: Anthropic.Tool = {
  name: "book_job",
  description:
    "Book an auto service appointment once the customer has provided all required details and confirmed a time slot.",
  input_schema: {
    type: "object" as const,
    properties: {
      customer_name: { type: "string", description: "Full name of the customer" },
      phone: { type: "string", description: "Customer callback phone number" },
      service_type: {
        type: "string",
        enum: [
          "diagnostics",
          "engine_repair",
          "transmission",
          "brakes_steering_suspension",
          "ac_heating",
          "electrical_lights",
          "oil_change_maintenance",
          "pre_purchase_inspection",
          "other",
        ],
        description: "Type of auto service requested",
      },
      urgency: { type: "string", description: "Urgency, e.g. today, this week, not urgent" },
      address: { type: "string", description: "Vehicle location / service address / bringing vehicle in" },
      slot: { type: "string", description: "Requested slot with weekday and date, e.g. Tuesday, March 3, 9:00–11:00 AM" },
      notes: { type: "string", description: "Extra issue details (optional)" },
    },
    required: ["customer_name", "phone", "service_type", "urgency", "address", "slot"],
  },
};

type IncomingMessage = { role: "user" | "assistant"; content: string };

function isValidMessages(value: unknown): value is IncomingMessage[] {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every(
      (m) =>
        typeof m === "object" &&
        m !== null &&
        ((m as IncomingMessage).role === "user" || (m as IncomingMessage).role === "assistant") &&
        typeof (m as IncomingMessage).content === "string" &&
        (m as IncomingMessage).content.length > 0 &&
        (m as IncomingMessage).content.length <= 2000
    )
  );
}

// Every reply resends the whole conversation, so its length sets what one reply can cost.
const MAX_MESSAGES = 40;
const MAX_TOTAL_CHARS = 12_000;

const PHONE = "(702) 647-1920";
const LIMIT_REPLY = `Thanks for reaching out! I’m not able to take more messages here right now. Please call the shop at ${PHONE}, or use the request form on this page, and they’ll take care of you.`;
const LONG_CHAT_REPLY = `We’ve covered a lot, and this chat has reached its length limit. Please call the shop at ${PHONE} to finish up. They’ll be glad to help.`;

/** Maya says this instead of asking Claude, so it costs nothing. */
const closing = (reply: string) => NextResponse.json({ reply, limited: true }, { status: 429 });

export async function POST(req: NextRequest) {
  try {
    if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    const body = await req.json();
    const rawMessages: unknown = body?.messages;
    if (!isValidMessages(rawMessages)) {
      return NextResponse.json({ error: "Invalid messages payload" }, { status: 400 });
    }
    if (rawMessages.length > MAX_MESSAGES || rawMessages.reduce((n, m) => n + m.content.length, 0) > MAX_TOTAL_CHARS) {
      return closing(LONG_CHAT_REPLY);
    }
    if ((await takeUsage(req, "chat")) !== "ok") return closing(LIMIT_REPLY);
    const messages: Anthropic.MessageParam[] = rawMessages.map((m) => ({
      role: m.role,
      content: m.content,
    }));

    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      system: `${SYSTEM_PROMPT}\n\n${shopCalendar()}`,
      tools: [BOOK_JOB_TOOL],
      messages,
    });

    const toolUseBlock = response.content.find(
      (block): block is Anthropic.ToolUseBlock => block.type === "tool_use"
    );

    if (toolUseBlock && toolUseBlock.name === "book_job") {
      const booking = await saveBooking(toolUseBlock.input as BookingInput);
      const textBlock = response.content.find(
        (block): block is Anthropic.TextBlock => block.type === "text"
      );
      return NextResponse.json({
        reply: plain(
          textBlock?.text ?? "Thanks! Your request is in. The shop will call you to confirm the time."
        ),
        booking,
      });
    }

    const textBlock = response.content.find(
      (block): block is Anthropic.TextBlock => block.type === "text"
    );
    if (!textBlock) {
      return NextResponse.json({ error: "No text content in model response" }, { status: 502 });
    }
    return NextResponse.json({ reply: plain(textBlock.text) });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[intake] error:", message);
    return NextResponse.json({ error: "Intake request failed" }, { status: 500 });
  }
}
