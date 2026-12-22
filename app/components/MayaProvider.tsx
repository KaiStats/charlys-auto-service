"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useMayaVoice } from "./useMayaVoice";

export type Msg = { role: "user" | "assistant"; content: string };

export const GREETING =
  "I’m Maya, the service intake assistant for Charly’s Auto Service. What’s going on with your vehicle?";

// Roughly how long Maya's mouth keeps moving after a reply lands when her voice is off.
const TALK_MS_PER_CHAR = 30;
const TALK_MAX_MS = 4000;

type MayaContextValue = {
  messages: Msg[];
  input: string;
  setInput: (v: string) => void;
  loading: boolean;
  error: string | null;
  /** True once the server has accepted an appointment request from this conversation. */
  requested: boolean;
  talking: boolean;
  send: (text: string) => Promise<void>;
  voice: { available: boolean; on: boolean; toggle: () => void };
};

const MayaContext = createContext<MayaContextValue | null>(null);

export function useMaya() {
  const v = useContext(MayaContext);
  if (!v) throw new Error("useMaya must be used inside <MayaProvider>");
  return v;
}

/** One conversation shared by the hero stage and the floating widget. */
export default function MayaProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [requested, setRequested] = useState(false);
  const [mouthing, setMouthing] = useState(false);
  const [voiceOn, setVoiceOn] = useState(false);
  const { available, speaking, unlock, say, stop } = useMayaVoice();
  const talkTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const mouthe = useCallback((text: string) => {
    if (talkTimer.current) clearTimeout(talkTimer.current);
    setMouthing(true);
    talkTimer.current = setTimeout(() => setMouthing(false), Math.min(text.length * TALK_MS_PER_CHAR, TALK_MAX_MS));
  }, []);

  // She greets the visitor as the page settles, then rests.
  useEffect(() => {
    const t = setTimeout(() => mouthe(GREETING), 900);
    return () => {
      clearTimeout(t);
      if (talkTimer.current) clearTimeout(talkTimer.current);
    };
  }, [mouthe]);

  function toggleVoice() {
    const on = !voiceOn;
    setVoiceOn(on);
    if (!on) return stop();
    unlock();
    const last = messages.filter((m) => m.role === "assistant").pop();
    say(last?.content ?? GREETING);
  }

  async function send(text: string) {
    const content = text.trim();
    if (!content || loading) return;
    stop();
    setError(null);
    const next: Msg[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json().catch(() => ({}));
      // At the usage limit the server still sends a line for Maya to say, with the shop's number in it.
      const limited = res.status === 429 && typeof data?.reply === "string";
      if (!res.ok && !limited) throw new Error("Maya couldn’t answer just then. Your message is back in the box, so you can try again.");
      const reply =
        typeof data?.reply === "string" && data.reply.trim()
          ? data.reply
          : "Thanks — please call (702) 647-1920 and we’ll help you right away.";
      setMessages([...next, { role: "assistant", content: reply }]);
      if (data?.booking) setRequested(true);
      if (voiceOn && available && !limited) say(reply);
      else mouthe(reply);
    } catch (err) {
      // Never leave an unanswered message in the history; hand the words back to retry.
      setMessages(messages);
      setInput(content);
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <MayaContext.Provider
      value={{
        messages, input, setInput, loading, error, requested, send,
        talking: speaking || mouthing,
        voice: { available, on: voiceOn, toggle: toggleVoice },
      }}
    >
      {children}
    </MayaContext.Provider>
  );
}
