"use client";

import { useMaya } from "./MayaProvider";

/** Opt-in voice. Renders nothing on devices without their own speech voices. */
export default function MayaVoiceButton() {
  const { voice } = useMaya();
  if (!voice.available) return null;
  return (
    <button type="button" className={`maya-voice ${voice.on ? "on" : ""}`} aria-pressed={voice.on} aria-label="Hear Maya out loud" onClick={voice.toggle}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true">
        <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z" />
        {voice.on ? <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" /> : <path d="m16 10 4 4m0-4-4 4" />}
      </svg>
      {voice.on ? "Voice on" : "Hear Maya"}
    </button>
  );
}
