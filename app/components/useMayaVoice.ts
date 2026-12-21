"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

/** Natural-sounding system voices, best first. Anything else in the right language still works. */
const PREFERRED = /Samantha|Ava|Allison|Aria|Jenny|Zira|Paulina|Mónica|Sabina/i;

const synth = () => (typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : null);

function subscribe(cb: () => void) {
  const s = synth();
  s?.addEventListener?.("voiceschanged", cb);
  return () => s?.removeEventListener?.("voiceschanged", cb);
}

/** On-device voices only: remote voices would send the conversation to a third party. */
function pickVoice(lang: "en" | "es") {
  const local = synth()?.getVoices().filter((v) => v.localService && v.lang.toLowerCase().startsWith(lang)) ?? [];
  return local.find((v) => PREFERRED.test(v.name)) ?? local.find((v) => v.default) ?? local[0];
}

const looksSpanish = (t: string) =>
  (t.match(/[¿¡ñ]|\b(el|los|las|que|para|usted|su|gracias|carro|por)\b/gi) ?? []).length >= 2;

/** Reads Maya's replies aloud with the visitor's own device. No API key, no audio leaves the browser. */
export function useMayaVoice() {
  const available = useSyncExternalStore(subscribe, () => Boolean(pickVoice("en")), () => false);
  const [speaking, setSpeaking] = useState(false);

  const stop = useCallback(() => {
    synth()?.cancel();
    setSpeaking(false);
  }, []);

  const say = useCallback((text: string) => {
    const s = synth();
    const voice = pickVoice(looksSpanish(text) ? "es" : "en");
    if (!s || !voice || !text) return;
    s.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice;
    u.lang = voice.lang;
    u.onstart = () => setSpeaking(true);
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    s.speak(u);
  }, []);

  useEffect(() => () => synth()?.cancel(), []);

  return { available, speaking, say, stop };
}
