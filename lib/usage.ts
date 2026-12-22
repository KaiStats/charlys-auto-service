import { createHash } from "node:crypto";
import type { NextRequest } from "next/server";
import { supabaseConfig } from "./bookings";

export type UsageKind = "chat" | "voice";
export type UsageResult = "ok" | "visitor" | "day" | "month";

/** A whole number from the environment, or the default. 0 is allowed and switches that feature off. */
function setting(name: string, fallback: number) {
  const raw = process.env[name]?.trim();
  return raw && /^\d+$/.test(raw) ? Number(raw) : fallback;
}

/**
 * How much Maya may be used. One chat is roughly 10 replies, so 1,000 replies is about 100 chats a month.
 * Days and months follow Las Vegas time. Change a number with its environment variable, then redeploy.
 */
const limits = (kind: UsageKind) =>
  kind === "chat"
    ? {
        visitorDay: setting("MAYA_CHAT_VISITOR_DAILY", 40),
        siteDay: setting("MAYA_CHAT_DAILY", 150),
        siteMonth: setting("MAYA_CHAT_MONTHLY", 1000),
      }
    : {
        visitorDay: setting("MAYA_VOICE_VISITOR_DAILY", 20),
        siteDay: setting("MAYA_VOICE_DAILY", 60),
        siteMonth: setting("MAYA_VOICE_MONTHLY", 300),
      };

/** Browsers always send Origin on a POST, so anything without this site's own is not our chat. */
export function sameOrigin(req: NextRequest) {
  try {
    return new URL(req.headers.get("origin") ?? "").host === (req.headers.get("x-forwarded-host") ?? req.headers.get("host"));
  } catch {
    return false;
  }
}

/** A keyed hash, so the visitor's address itself is never stored. One IPv6 household shares its first four groups. */
function visitorId(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anon";
  const network = ip.includes(":") ? ip.split(":").slice(0, 4).join(":") : ip;
  return createHash("sha256").update(`${process.env.SUPABASE_SERVICE_ROLE_KEY ?? ""}:${network}`).digest("hex").slice(0, 32);
}

// Backup for when the database can't be reached: the same limits, but counted separately by each server instance.
const memory = new Map<string, number>();
let memoryDay = "";

function takeFromMemory(kind: UsageKind, visitor: string): UsageResult {
  const max = limits(kind);
  const day = new Date().toLocaleDateString("en-CA", { timeZone: "America/Los_Angeles" });
  if (day !== memoryDay) {
    memory.clear();
    memoryDay = day;
  }
  const site = `${kind}:site`;
  const mine = `${kind}:${visitor}`;
  if ((memory.get(site) ?? 0) >= Math.min(max.siteDay, max.siteMonth)) return "day";
  if ((memory.get(mine) ?? 0) >= max.visitorDay) return "visitor";
  memory.set(site, (memory.get(site) ?? 0) + 1);
  memory.set(mine, (memory.get(mine) ?? 0) + 1);
  return "ok";
}

/** Counts one use of Maya and says whether it may go ahead. Call it just before spending money. */
export async function takeUsage(req: NextRequest, kind: UsageKind): Promise<UsageResult> {
  const visitor = visitorId(req);
  const max = limits(kind);
  const cfg = supabaseConfig();
  let result: UsageResult | undefined;
  if (cfg) {
    try {
      const res = await fetch(`${cfg.url}/rest/v1/rpc/maya_take`, {
        method: "POST",
        headers: { apikey: cfg.key, Authorization: `Bearer ${cfg.key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          p_kind: kind,
          p_visitor: visitor,
          p_visitor_day: max.visitorDay,
          p_site_day: max.siteDay,
          p_site_month: max.siteMonth,
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(3000),
      });
      if (!res.ok) throw new Error(`${res.status} ${(await res.text().catch(() => "")).slice(0, 200)}`);
      result = (await res.json()) as UsageResult;
    } catch (err) {
      console.error("[usage] Supabase:", err instanceof Error ? err.message : err);
    }
  }
  result ??= takeFromMemory(kind, visitor);
  if (result !== "ok") console.warn("[usage] limit reached:", { kind, limit: result });
  return result;
}
