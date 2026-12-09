"use client";
import { useEffect, useRef } from "react";

// Decorative speedometer: reads scroll speed while the road or the drive section is on screen.
export default function Speed() {
  const ref = useRef(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    const sections = document.querySelectorAll(".road, .drive");
    const seen = new Set();
    let last = scrollY, shown = 0, frame = 0;
    const tick = () => {
      const moved = Math.abs(scrollY - last);
      last = scrollY;
      shown += (Math.min(99, moved) - shown) * .12;
      el.textContent = `${String(Math.round(shown)).padStart(2, "0")} km/h`;
      frame = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) seen[e.isIntersecting ? "add" : "delete"](e.target);
      el.classList.toggle("on", seen.size > 0);
      if (!seen.size) { cancelAnimationFrame(frame); frame = 0; }
      else if (!frame) { last = scrollY; tick(); }
    }, { rootMargin: "0px 0px -80% 0px" }); // on only once a section reaches the top of the screen
    sections.forEach((section) => io.observe(section));
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  return <div className="speed" ref={ref} aria-hidden="true" />;
}
