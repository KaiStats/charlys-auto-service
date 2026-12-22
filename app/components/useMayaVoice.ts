"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const ENDPOINT = "/api/voice";
/** A moment of silence, played inside the visitor's click so phones let later replies play on their own. */
const SILENCE = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";

/** Speaks Maya's replies in her own voice. Audio is made on the server, and only once the visitor turns her voice on. */
export function useMayaVoice() {
  const [available, setAvailable] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const player = useRef<HTMLAudioElement | null>(null);
  const request = useRef<AbortController | null>(null);
  // Lines already spoken on this page, so turning her voice off and on doesn't pay for the same words twice.
  const spoken = useRef(new Map<string, string>());

  useEffect(() => {
    const clips = spoken.current;
    let live = true;
    fetch(ENDPOINT)
      .then((r) => r.json())
      .then((d) => live && setAvailable(d?.available === true))
      .catch(() => {});
    return () => {
      live = false;
      request.current?.abort();
      player.current?.pause();
      clips.forEach((url) => URL.revokeObjectURL(url));
      clips.clear();
    };
  }, []);

  const stop = useCallback(() => {
    request.current?.abort();
    player.current?.pause();
    setSpeaking(false);
  }, []);

  /** Call straight from the click that turns her voice on. */
  const unlock = useCallback(() => {
    if (player.current) return;
    const audio = new Audio(SILENCE);
    player.current = audio;
    audio.play().catch(() => {});
  }, []);

  const say = useCallback(async (text: string) => {
    const audio = player.current;
    if (!audio || !text) return;
    request.current?.abort();
    const ctl = new AbortController();
    request.current = ctl;
    try {
      let url = spoken.current.get(text);
      if (!url) {
        const res = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text }),
          signal: ctl.signal,
        });
        // 503 means her voice is switched off or out of credit; the chat carries on in text.
        if (res.status === 503) setAvailable(false);
        if (!res.ok) return;
        url = URL.createObjectURL(await res.blob());
        spoken.current.set(text, url);
      }
      if (ctl.signal.aborted) return;
      audio.onplaying = () => setSpeaking(true);
      audio.onended = audio.onpause = audio.onerror = () => setSpeaking(false);
      audio.src = url;
      await audio.play();
    } catch {
      // Interrupted by a newer line, or playback was blocked. The words are on screen either way.
    }
  }, []);

  return { available, speaking, unlock, say, stop };
}
