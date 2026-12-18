"use client";

import { useEffect, useState } from "react";

const FRAME_MS = 170;

/** Maya's wrench mascot. While `talking`, alternates mouth-open and mouth-closed frames. */
export default function MayaAvatar({ talking, size = 56 }: { talking: boolean; size?: number }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!talking) return setOpen(false);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setOpen(true);
    const t = setInterval(() => setOpen((o) => !o), FRAME_MS);
    return () => clearInterval(t);
  }, [talking]);

  return (
    <span className={`maya-avatar ${talking ? "talking" : ""}`} style={{ width: size, height: size }} aria-hidden="true">
      <img src="/images/maya/maya-idle.webp" alt="" width={size} height={size} />
      <img src="/images/maya/maya-talk.webp" alt="" width={size} height={size} style={{ opacity: open ? 1 : 0 }} />
    </span>
  );
}
