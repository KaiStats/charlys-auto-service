"use client";

import MayaAvatar from "./MayaAvatar";
import MayaChat from "./MayaChat";
import MayaVoiceButton from "./MayaVoiceButton";
import { useMaya } from "./MayaProvider";

const PHONE_IN_TEXT = /(?:\d[\s().-]*){7,}/;

/** Maya in the lead role: mascot, voice and live chat set into the hero. */
export default function MayaStage() {
  const { messages, talking, requested } = useMaya();
  const said = messages.filter((m) => m.role === "user");
  // Steps complete only on real events: a message sent, a number given, a request accepted by the server.
  const done = [said.length > 0, requested || said.some((m) => PHONE_IN_TEXT.test(m.content)), requested];
  const current = done.indexOf(false);

  return (
    <section className="maya-stage" id="maya" aria-labelledby="maya-title">
      <div className="maya-stage-head">
        <div className="maya-stage-copy">
          <h2 id="maya-title">Talk to<br />Maya.</h2>
          <p>AI service assistant</p>
          <MayaVoiceButton />
        </div>
        <MayaAvatar talking={talking} variant="stage" />
      </div>
      <ol className="maya-steps" aria-label="How your request reaches the shop">
        {["Tell Maya", "Leave your number", "Request sent"].map((label, i) => (
          <li key={label} className={done[i] ? "done" : i === current ? "current" : ""} aria-current={i === current ? "step" : undefined}>
            {label}
            {done[i] && <span className="sr-only"> (done)</span>}
          </li>
        ))}
      </ol>
      <MayaChat />
      <p className="maya-stage-note">
        Maya is an automated assistant. She can’t diagnose your vehicle, guarantee a price, or confirm an
        appointment; the shop does that by phone.
      </p>
    </section>
  );
}
