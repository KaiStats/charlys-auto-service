"use client";

import { useEffect, useId, useRef, useState } from "react";

type Msg = { role: "user" | "assistant"; content: string };

const STARTERS = [
  "My check engine light is on.",
  "My car won’t start.",
  "My A/C isn’t blowing cold.",
  "I need an oil change.",
];

// Roughly how long Maya's avatar keeps "talking" after a reply lands.
const TALK_MS_PER_CHAR = 30;
const TALK_MAX_MS = 4000;

export default function MayaChat({ onTalkingChange }: { onTalkingChange?: (talking: boolean) => void }) {
  const inputId = useId();
  const [talking, setTalking] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "I’m Maya, the service intake assistant for Charly’s Auto Service. What’s going on with your vehicle?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => onTalkingChange?.(talking || loading), [talking, loading, onTalkingChange]);

  useEffect(() => {
    if (!talking) return;
    const last = messages[messages.length - 1]?.content ?? "";
    const t = setTimeout(() => setTalking(false), Math.min(last.length * TALK_MS_PER_CHAR, TALK_MAX_MS));
    return () => clearTimeout(t);
  }, [talking, messages]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || loading) return;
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
      if (!res.ok) throw new Error(data?.error || "Unable to reach Maya.");
      const reply =
        typeof data?.reply === "string" && data.reply.trim()
          ? data.reply
          : "Thanks — please call (702) 647-1920 and we’ll help you right away.";
      setMessages([...next, { role: "assistant", content: reply }]);
      setTalking(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="maya-chat">
      <div className="maya-messages" ref={listRef} aria-live="polite" aria-label="Conversation with Maya">
        {messages.map((m, i) => (
          <div key={i} className={`msg ${m.role === "user" ? "msg-user" : "msg-maya"}`}>
            <span className="msg-label">{m.role === "user" ? "You" : "Maya"}</span>
            {m.content}
          </div>
        ))}
        {loading && (
          <div className="msg msg-maya">
            <span className="msg-label">Maya</span>
            Typing…
          </div>
        )}
      </div>

      {messages.length <= 2 && (
        <div className="maya-starters" aria-label="Suggested messages">
          {STARTERS.map((s) => (
            <button key={s} type="button" className="starter" onClick={() => send(s)}>
              {s}
            </button>
          ))}
        </div>
      )}

      {error && <div className="maya-error" role="alert">{error} You can also call (702) 647-1920.</div>}

      <form
        className="maya-input-row"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <label htmlFor={inputId} style={{ position: "absolute", left: "-9999px" }}>
          Message Maya
        </label>
        <input
          id={inputId}
          className="maya-input"
          placeholder="Describe the issue (noise, light, leak, no-start...)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
          autoComplete="off"
        />
        <button className="maya-send" type="submit" disabled={loading || !input.trim()}>
          Send
        </button>
      </form>
    </div>
  );
}
