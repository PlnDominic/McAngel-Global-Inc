"use client";
import { useEffect, useRef } from "react";

const RAD = Math.PI / 180;
const HOME = [-79.6, 43.8]; // Woodbridge, Ontario
// Illustrative directions for "worldwide", not a list of served routes.
const ENDS = [[-0.1, 51.5], [-0.2, 5.6], [55.3, 25.2], [-46.6, -23.5], [3.4, 6.5], [72.9, 19.1]];

const vec = ([lon, lat]) => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];

// Great-circle points between two places, lifted above the surface in the middle.
function arc(a, b, steps = 48) {
  const u = vec(a), v = vec(b);
  const angle = Math.acos(u[0] * v[0] + u[1] * v[1] + u[2] * v[2]);
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps, lift = 1 + 0.18 * Math.sin(Math.PI * t);
    const p = Math.sin((1 - t) * angle), q = Math.sin(t * angle);
    return u.map((c, k) => ((c * p + v[k] * q) / Math.sin(angle)) * lift);
  });
}

export default function Globe() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const section = canvas.closest("section");
    const ctx = canvas.getContext("2d");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const arcs = ENDS.map((end) => arc(HOME, end));
    const dots = [];
    let frame = 0, intro = still ? 1 : 0, started = 0, alive = true;

    const draw = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const scrolled = still ? 0 : Math.min(1, Math.max(0, -section.getBoundingClientRect().top / section.offsetHeight));
      const portrait = w < h;
      const R = (portrait ? w * 0.9 : Math.max(w * 0.44, h * 0.66)) * (1 + scrolled * 0.25);
      const cx = w * (portrait ? 0.7 : 0.64), cy = h * (portrait ? 0.16 : 0.14) + R * 0.86;
      const yaw = (48 - 40 * (1 - intro) - scrolled * 55) * RAD, tilt = 22 * RAD;
      const project = ([x, y, z]) => {
        const x1 = x * Math.cos(yaw) + z * Math.sin(yaw), z1 = z * Math.cos(yaw) - x * Math.sin(yaw);
        const y2 = y * Math.cos(tilt) - z1 * Math.sin(tilt), z2 = y * Math.sin(tilt) + z1 * Math.cos(tilt);
        return [cx + x1 * R, cy - y2 * R, z2];
      };

      const glow = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.12);
      glow.addColorStop(0, "rgba(40,110,255,0)");
      glow.addColorStop(0.46, "rgba(60,135,255,.6)");
      glow.addColorStop(1, "rgba(40,110,255,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#04070f";
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#cfd8ea";
      const size = Math.max(1.5, R / 300);
      for (const dot of dots) {
        const [px, py, pz] = project(dot);
        if (pz <= 0 || px < 0 || px > w || py < 0 || py > h) continue;
        ctx.globalAlpha = 0.25 + pz * 0.7;
        ctx.fillRect(px, py, size, size);
      }
      ctx.globalAlpha = 1;

      ctx.strokeStyle = ctx.fillStyle = "#ff7a1a";
      ctx.lineWidth = 1.5;
      const spot = (x, y, r, fill) => {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        if (fill) ctx.fill(); else ctx.stroke();
      };
      for (const points of arcs) {
        const shown = points.slice(0, Math.ceil(points.length * intro)).map(project);
        ctx.beginPath();
        let pen = false;
        for (const [px, py, pz] of shown) {
          if (pz <= 0) { pen = false; continue; }
          if (pen) ctx.lineTo(px, py); else ctx.moveTo(px, py);
          pen = true;
        }
        ctx.stroke();
        const end = shown.at(-1);
        if (end && end[2] > 0) spot(end[0], end[1], 3, true);
      }
      const [hx, hy, hz] = project(vec(HOME));
      if (hz > 0) { spot(hx, hy, 5, true); spot(hx, hy, 11, false); }
    };

    const request = () => { frame ||= requestAnimationFrame(tick); };
    function tick(now) {
      frame = 0;
      if (intro < 1) {
        started ||= now;
        const t = Math.min(1, (now - started) / 1600);
        intro = 1 - (1 - t) ** 3;
        if (t < 1) request();
      }
      draw();
    }

    const load = async () => {
      try {
        const flat = await (await fetch("/land.json")).json();
        for (let i = 0; i < flat.length; i += 2) dots.push(vec([flat[i], flat[i + 1]]));
      } catch {
        // The globe still shows its glow and flight arcs without the land dots.
      }
      if (alive) { canvas.classList.add("ready"); request(); }
    };
    const whenIdle = () => (window.requestIdleCallback || setTimeout)(load);
    if (document.readyState === "complete") whenIdle();
    else addEventListener("load", whenIdle, { once: true });

    // Redraws on scroll and resize only; nothing runs while the page is still.
    if (!still) addEventListener("scroll", request, { passive: true });
    addEventListener("resize", request);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      removeEventListener("load", whenIdle);
      removeEventListener("scroll", request);
      removeEventListener("resize", request);
    };
  }, []);

  return <canvas ref={ref} className="globe" aria-hidden="true" />;
}
