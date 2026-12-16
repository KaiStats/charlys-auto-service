"use client";

import { useEffect, useRef, useState } from "react";

type Msg = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "My check engine light is on.",
  "My car won’t start.",
  "My A/C isn’t getting cold.",
  "I need routine maintenance.",
];

export default function MayaChat() {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Hi, I’m Maya. I can help with service questions and booking requests for Charly’s Auto Service. What’s going on with your car?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    const next: Msg[] = [...messages, { role: "user", content: trimmed }];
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
      setMessages((m) => [...m, { role: "assistant", content: String(data.reply ?? "") }]);
    } catch (err) {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content:
            err instanceof Error
              ? `Sorry — ${err.message} You can also call the shop at (702) 647-1920.`
              : "Sorry, something went wrong. Please call (702) 647-1920.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="maya-card" aria-label="Maya service concierge">
      <div className="maya-card-head">
        <div className="maya-card-title">
          Maya
          <span>Service concierge</span>
        </div>
        <div className="maya-status">Online</div>
      </div>

      <div className="maya-suggestions" aria-label="Suggested questions">
        {SUGGESTIONS.map((s) => (
          <button key={s} type="button" className="suggestion" onClick={() => send(s)} disabled={loading}>
            {s}
          </button>
        ))}
      </div>

      <div className="maya-messages" ref={listRef} aria-live="polite" aria-label="Conversation with Maya">
        {messages.map((m, i) => (
          <div key={i} className={`msg ${m.role}`}>
            <span className="msg-label">{m.role === "user" ? "You" : "Maya"}</span>
            <div className="msg-bubble">{m.content}</div>
          </div>
        ))}
        {loading && (
          <div className="msg assistant">
            <span className="msg-label">Maya</span>
            <div className="msg-bubble typing">Typing…</div>
          </div>
        )}
      </div>

      <form
        className="maya-form"
        onSubmit={(e) => {
          e.preventDefault();
          void send(input);
        }}
      >
        <label htmlFor="maya-input" className="sr-only" style={{position:'absolute',left:'-9999px'}}>Message Maya</label>
        <input
          id="maya-input"
          className="maya-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Tell us what’s going on..."
          disabled={loading}
          maxLength={2000}
          autoComplete="off"
        />
        <button className="maya-send" type="submit" disabled={loading || !input.trim()}>
          Send
        </button>
      </form>

      <p className="maya-disclosure">
        Maya is an AI assistant for Charly&apos;s Auto Service and can help with service questions and booking requests.
        She can&apos;t provide a definitive diagnosis, guaranteed price, or confirmed appointment without shop confirmation.
        If there&apos;s an emergency or anyone is unsafe, call 911. Prefer to talk? <a href="tel:+17026471920">(702) 647-1920</a>.
      </p>
    </div>
  );
}
