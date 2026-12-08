"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Inertial scrolling for the whole site, plus one-shot reveals for elements marked .reveal.
// Does nothing for visitors who ask for reduced motion; without JS everything stays visible.
export default function Motion() {
  const path = usePathname();

  useEffect(() => {
    // Lenis only smooths wheels and trackpads; on touch screens its frame loop would be wasted work.
    if (calm() || !matchMedia("(pointer: fine)").matches) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true });
    return () => lenis.destroy();
  }, []);

  useEffect(() => {
    if (calm()) return;
    const items = [...document.querySelectorAll(".reveal:not(.in)")];
    // Anything already on screen stays put, so nothing blinks out after the page loads.
    for (const el of items) if (el.getBoundingClientRect().top < innerHeight) el.classList.add("in");
    document.documentElement.classList.add("motion");
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }, { rootMargin: "0px 0px -12% 0px" });
    items.forEach((el) => el.classList.contains("in") || io.observe(el));
    return () => io.disconnect();
  }, [path]);

  return null;
}
