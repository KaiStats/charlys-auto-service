"use client";

import { useEffect, useState } from "react";

const FRAME_MS = 170;

/** Maya's wrench mascot. While `talking`, alternates mouth-open and mouth-closed frames. */
export default function MayaAvatar({
  talking,
  size = 56,
  variant = "face",
}: {
  talking: boolean;
  size?: number;
  /** "stage" is the large, full-figure version used in the hero (sized in CSS). */
  variant?: "face" | "stage";
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!talking) return setOpen(false);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setOpen(true);
    const t = setInterval(() => setOpen((o) => !o), FRAME_MS);
    return () => clearInterval(t);
  }, [talking]);

  const stage = variant === "stage";
  const [w, h] = stage ? [560, 600] : [size, size];
  const src = stage ? "/images/maya/maya-stage" : "/images/maya/maya";
  return (
    <span
      className={`${stage ? "maya-figure" : "maya-avatar"} ${talking ? "talking" : ""}`}
      style={stage ? undefined : { width: size, height: size }}
      aria-hidden="true"
    >
      <img src={`${src}-idle.webp`} alt="" width={w} height={h} />
      <img src={`${src}-talk.webp`} alt="" width={w} height={h} style={{ opacity: open ? 1 : 0 }} />
    </span>
  );
}
