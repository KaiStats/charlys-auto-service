"use client";

import { useEffect, useRef, useState } from "react";
import MayaAvatar from "./MayaAvatar";
import MayaChat from "./MayaChat";

/** Floating Maya button + chat panel. Hidden while the on-page Maya section is in view. */
export default function MayaWidget() {
  const [open, setOpen] = useState(false);
  const [talking, setTalking] = useState(false);
  const [sectionVisible, setSectionVisible] = useState(false);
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
              <div className="sub">AI service assistant · Charly&apos;s Auto</div>
            </div>
            <button type="button" className="maya-close" onClick={() => { setOpen(false); buttonRef.current?.focus(); }} aria-label="Close chat">
              ×
            </button>
          </div>
          <MayaChat onTalkingChange={setTalking} />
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
