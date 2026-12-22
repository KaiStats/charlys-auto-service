"use client";

import { useEffect, useId, useRef } from "react";
import { GREETING, useMaya } from "./MayaProvider";

const STARTERS = [
  { label: "Check engine light", text: "My check engine light is on." },
  { label: "Won’t start", text: "My car won’t start." },
  { label: "A/C not cold", text: "My A/C isn’t blowing cold." },
  { label: "Oil change", text: "I need an oil change." },
];

/** Transcript, starter questions and composer. Rendered by both Maya surfaces. */
export default function MayaChat() {
  const inputId = useId();
  const { messages, input, setInput, loading, error, requested, send } = useMaya();
  const listRef = useRef<HTMLDivElement>(null);
  const transcript = [{ role: "assistant" as const, content: GREETING }, ...messages];

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading, requested]);

  return (
    <div className="maya-chat">
      <div className="maya-messages" ref={listRef} aria-live="polite" aria-label="Conversation with Maya">
        {transcript.map((m, i) => (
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
        {requested && (
          <div className="maya-requested" role="status">
            Appointment request received. The shop will call you to confirm it.
          </div>
        )}
      </div>

      {messages.length === 0 && (
        <div className="maya-starters" aria-label="Suggested messages">
          {STARTERS.map((s) => (
            <button key={s.label} type="button" className="starter" onClick={() => send(s.text)}>
              {s.label}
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
          placeholder="What’s your car doing?"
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
