"use client";
import { useState, useRef, useEffect } from "react";

type Msg = { role: "user" | "assistant"; content: string };

const INITIAL: Msg[] = [
  {
    role: "assistant",
    content:
      "Hi! I'm Maya with Charly's Auto Service. What can I help you with today?",
  },
];

export default function MayaChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Msg[]>(INITIAL);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading, open]);

  async function send() {
    const text = input.trim();
    if (!text || loading) return;
    const next: Msg[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      const reply =
        typeof data.reply === "string"
          ? data.reply
          : "Sorry, something went wrong. Please call us directly.";
      setMessages([...next, { role: "assistant", content: reply }]);
    } catch {
      setMessages([
        ...next,
        {
          role: "assistant",
          content: "Sorry, I couldn't connect. Please call us at (702) 647-1920.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="maya-wrap" aria-live="polite">
      {open && (
        <div className="maya-panel" role="dialog" aria-label="Chat with Maya">
          <div className="maya-header">
            <div>
              <div className="maya-title">Maya</div>
              <div className="maya-sub">Charly’s Auto Service · Las Vegas</div>
            </div>
            <button className="maya-close" onClick={() => setOpen(false)} aria-label="Close chat">
              ✕
            </button>
          </div>
          <div className="maya-list" ref={listRef}>
            {messages.map((m, i) => (
              <div key={i} className={`maya-msg ${m.role === "user" ? "user" : "assistant"}`}>
                {m.content}
              </div>
            ))}
            {loading && <div className="maya-msg assistant muted">Maya is typing…</div>}
          </div>
          <div className="maya-inputrow">
            <input
              className="maya-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Type a message..."
              aria-label="Message Maya"
              disabled={loading}
            />
            <button className="maya-send" onClick={send} disabled={loading || !input.trim()}>
              Send
            </button>
          </div>
        </div>
      )}
      <button className="maya-fab" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="maya-chat">
        {open ? "Close" : "Chat with Maya"}
      </button>
    </div>
  );
}
