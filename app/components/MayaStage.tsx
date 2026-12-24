"use client";

import MayaAvatar from "./MayaAvatar";
import MayaChat from "./MayaChat";
import MayaVoiceButton from "./MayaVoiceButton";
import { useMaya } from "./MayaProvider";
import { MAYA_PAUSED } from "@/lib/maya";

const PHONE_IN_TEXT = /(?:\d[\s().-]*){7,}/;

/** Her place in the hero while she is switched off: no chat, just the two ways to reach the shop. */
function PausedStage() {
  return (
    <section className="maya-stage is-paused" id="maya" aria-labelledby="maya-title">
      <div className="maya-stage-head">
        <div className="maya-stage-copy">
          <h2 id="maya-title">Call the shop.</h2>
        </div>
        <MayaAvatar talking={false} variant="stage" />
      </div>
      <div className="maya-paused">
        <p>Maya is taking a break. Call us, or send the request form and we’ll call you back.</p>
        <a className="btn btn-primary" href="tel:+17026471920">Call (702) 647-1920</a>
        <a className="btn btn-ghost" href="#appointment">Request service</a>
      </div>
    </section>
  );
}

export default function MayaStage() {
  return MAYA_PAUSED ? <PausedStage /> : <LiveStage />;
}

/** Maya in the lead role: mascot, voice and live chat set into the hero. */
function LiveStage() {
  const { messages, talking, requested } = useMaya();
  const said = messages.filter((m) => m.role === "user");
  // Steps complete only on real events: a message sent, a number given, a request accepted by the server.
  const done = [said.length > 0, requested || said.some((m) => PHONE_IN_TEXT.test(m.content)), requested];
  const current = done.indexOf(false);

  return (
    <section className={`maya-stage ${messages.length ? "is-chatting" : ""}`} id="maya" aria-labelledby="maya-title">
      <div className="maya-stage-head">
        <div className="maya-stage-copy">
          <h2 id="maya-title">Talk to Maya.</h2>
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
        Maya is automated. She can’t diagnose, guarantee a price, or confirm a time; the shop does that by phone.
      </p>
    </section>
  );
}
