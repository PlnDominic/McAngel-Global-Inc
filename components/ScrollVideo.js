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

    // The poster is the first frame, so nothing downloads until the visitor scrolls.
    const start = () => {
      video.muted = true;
      video.src = tall && matchMedia("(orientation: portrait)").matches ? tall : wide;
      // iPhones fetch no frames until the video has been played once; refused in Low Power Mode, where the still stays.
      video.play()?.then(() => video.pause()).catch(() => {});
    };
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      start();
    }, { rootMargin: "150% 0px" });
    const watch = () => near.observe(section);
    if (scrollY > 0) watch();
    else addEventListener("scroll", watch, { once: true, passive: true });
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
      const distance = height - document.documentElement.clientHeight;
      if (distance <= 0) return;
      const progress = Math.min(1, Math.max(0, -top / distance));
      target = progress * (video.duration - 0.05);
      frame ||= requestAnimationFrame(tick);
    };
    const onReady = () => { section.classList.add("ready"); onScroll(); };
    video.addEventListener("loadeddata", onReady, { once: true });
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", watch);
      near.disconnect();
      video.removeEventListener("loadeddata", onReady);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [wide, tall]);

  return <video ref={ref} className="scrub-video" muted playsInline preload="auto" aria-hidden="true" tabIndex={-1} />;
}
