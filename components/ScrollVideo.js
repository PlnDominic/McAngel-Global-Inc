"use client";
import { useEffect, useRef } from "react";

// Ties video time to scroll position inside the parent .scrub section.
// Sources load only when motion is allowed and data saver is off, so those visitors get the still image only.
export default function ScrollVideo({ wide, tall }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    const section = video.closest(".scrub");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData) return;

    // Start the download after the page has loaded so it doesn't compete with the page itself.
    const start = () => { video.src = tall && matchMedia("(orientation: portrait)").matches ? tall : wide; };
    if (document.readyState === "complete") start();
    else addEventListener("load", start, { once: true });
    let target = 0, frame = 0;
    const tick = () => {
      frame = 0;
      const diff = target - video.currentTime;
      if (Math.abs(diff) < 0.02) return;
      video.currentTime += diff * 0.25; // ease toward the scroll position instead of jumping
      frame = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      if (!video.duration) return;
      const { top, height } = section.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -top / (height - innerHeight)));
      target = progress * (video.duration - 0.05);
      frame ||= requestAnimationFrame(tick);
    };
    const onReady = () => { section.classList.add("ready"); onScroll(); };
    video.addEventListener("loadedmetadata", onReady, { once: true });
    video.addEventListener("loadeddata", onScroll, { once: true }); // seeks before data arrives can be dropped
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("load", start);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [wide, tall]);

  return <video ref={ref} className="scrub-video" muted playsInline preload="auto" aria-hidden="true" tabIndex={-1} />;
}
