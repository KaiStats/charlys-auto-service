"use client";

import { useEffect, useRef, useState } from "react";
import MayaAvatar from "./MayaAvatar";
import MayaChat from "./MayaChat";
import { useMaya } from "./MayaProvider";
import MayaVoiceButton from "./MayaVoiceButton";

/**
 * Floating Maya button + chat panel. Steps aside while Maya is on stage in the hero, then
 * carries the same conversation down the page.
 */
export default function MayaWidget() {
  const [open, setOpen] = useState(false);
  const { talking } = useMaya();
  const [sectionVisible, setSectionVisible] = useState(true);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const section = document.getElementById("maya");
    if (!section) return;
    const io = new IntersectionObserver(([e]) => setSectionVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(section);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const hidden = sectionVisible && !open;

  return (
    <div className={`maya-widget ${hidden ? "is-hidden" : ""}`}>
      {open && (
        <div className="maya-panel" role="dialog" aria-label="Chat with Maya, AI service assistant">
          <div className="maya-panel-head">
            <MayaAvatar talking={talking} size={44} />
            <div>
              <div className="title">Maya</div>
              <div className="sub">AI assistant</div>
            </div>
            <MayaVoiceButton />
            <button type="button" className="maya-close" onClick={() => { setOpen(false); buttonRef.current?.focus(); }} aria-label="Close chat">
              ×
            </button>
          </div>
          <MayaChat />
        </div>
      )}
      <button
        ref={buttonRef}
        type="button"
        className="maya-fab"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Close chat with Maya" : "Chat with Maya, our AI service assistant"}
        tabIndex={hidden ? -1 : 0}
      >
        <MayaAvatar talking={talking} size={60} />
        {!open && <span className="maya-fab-label">Ask Maya</span>}
      </button>
    </div>
  );
}
