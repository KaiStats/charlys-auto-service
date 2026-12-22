import { NextRequest, NextResponse } from "next/server";
import { sameOrigin, takeUsage } from "@/lib/usage";

/** "Eryn" in the ElevenLabs voice library, chosen by the owner. */
const VOICE_ID = "kdnRe2koJdOK4Ovxn2DI";
const MODEL_ID = "eleven_v4_turbo";
const MAX_CHARS = 1000;

const fail = (error: string, status: number) =>
  NextResponse.json({ error }, { status, headers: { "Cache-Control": "no-store" } });

/** Lets the page offer "Hear Maya" only when her voice is set up. */
export async function GET() {
  return NextResponse.json({ available: Boolean(process.env.ELEVENLABS_API_KEY) }, { headers: { "Cache-Control": "no-store" } });
}

/** Turns one of Maya's replies into speech. The API key never leaves the server. */
export async function POST(req: NextRequest) {
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) return fail("Voice is not set up.", 503);
  if (!sameOrigin(req)) return fail("Forbidden.", 403);

  const body = await req.json().catch(() => null);
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  if (!text || text.length > MAX_CHARS) return fail("Invalid text.", 400);
  if ((await takeUsage(req, "voice")) !== "ok") return fail("Maya's voice has reached its limit.", 429);

  try {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}/stream?output_format=mp3_44100_128`, {
      method: "POST",
      headers: { "xi-api-key": key, "Content-Type": "application/json" },
      body: JSON.stringify({ text, model_id: MODEL_ID }),
      cache: "no-store",
      signal: req.signal,
    });
    if (!res.ok || !res.body) {
      console.error("[voice] ElevenLabs", res.status, (await res.text().catch(() => "")).slice(0, 300));
      // A bad key, an unpaid plan or a spent quota won't fix itself, so the page stops offering her voice.
      return fail("Voice is unavailable.", [401, 402, 403].includes(res.status) ? 503 : 502);
    }
    return new Response(res.body, { headers: { "Content-Type": "audio/mpeg", "Cache-Control": "no-store" } });
  } catch (err) {
    if (!req.signal.aborted) console.error("[voice] error:", err instanceof Error ? err.message : err);
    return fail("Voice is unavailable.", 502);
  }
}
