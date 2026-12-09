"use client";
import { usePathname } from "next/navigation";
import { useState } from "react";

// Opening screen, only when the visit starts on the home page. CSS runs and removes it, so it never traps anyone.
export default function Preloader() {
  const path = usePathname();
  const [entry] = useState(path);
  if (entry !== "/") return null;
  return (
    // shortcut: the count is timed, not tied to asset loading; wire it up if the hero gets heavy enough to matter.
    <div className="preloader" aria-hidden="true">
      <span className="logo">MicAngel</span>
      <img src="/map.svg" width="360" height="142" alt="" />
      <span className="count" />
    </div>
  );
}
