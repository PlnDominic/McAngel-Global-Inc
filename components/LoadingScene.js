"use client";
import { useEffect, useRef } from "react";
import { loadOrder, scene } from "@/lib/loading";

const mix = (a, b, t) => a + (b - a) * t;
const BG = "#fdfdfd"; // the pictures' own white
// Pixel boxes [x, y, width, height] inside the source pictures.
const SPREADER = [200, 0, 880, 232], BOX_FRONT = [206, 232, 870, 191], STACKER = [440, 423, 400, 297]; // front.webp, 1280x720
const BOX_RIG = [23, 33, 779, 210]; // mcangel-rig.webp, 1200x340

// Scroll-scrubbed canvas: a frame sequence for the lift, then layers for the set-down onto the truck.
// The last picture is the rig at exactly the place of .loading-exit, which then drives away.
export default function LoadingScene() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const section = canvas.closest(".scrub");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData) return;

    const ctx = canvas.getContext("2d");
    const exit = section.querySelector(".loading-exit");
    const dir = innerWidth < 700 ? "sm" : "lg";
    const frames = [], front = new Image(), rig = new Image();
    let raf = 0, last = "", started = false;

    const draw = () => {
      raf = 0;
      const { top, height } = section.getBoundingClientRect();
      // shortcut: .83 matches the drive-off range in globals.css; change both together.
      const distance = (height - document.documentElement.clientHeight) * .83;
      const p = Math.min(1, Math.max(0, -top / distance));
      const W = canvas.clientWidth, H = canvas.clientHeight;
      const s = scene(p);
      // Nearest frame already loaded.
      let near = null;
      for (let d = 0; d < 45 && !near; d++) near = frames[s.frame - d] || frames[s.frame + d];
      if (!near || !front.naturalWidth || !rig.naturalWidth) return;

      const key = [p.toFixed(4), W, H, near.src].join();
      if (key === last) return;
      last = key;

      const dpr = Math.min(devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = BG;
      ctx.fillRect(0, 0, W, H);

      const tw = exit.offsetWidth || Math.min(W * .76, 640);
      const ground = H / 2 + tw * .263;
      const fw = Math.min(W * .8, tw * 1.25), k = fw / 1280;
      const fx = (W - fw) / 2, fy = ground - 702 * k;
      const part = ([x, y, w, h], to, img = front) => ctx.drawImage(img, x, y, w, h, ...to);
      const onFront = ([x, y, w, h]) => [fx + x * k, fy + y * k, w * k, h * k];

      if (s.turn < 1) {
        ctx.globalAlpha = 1 - s.turn;
        ctx.filter = s.turn ? `blur(${s.turn * 10}px)` : "none";
        ctx.drawImage(near, fx + s.turn * fw * .25, ground - 680 * k, fw, fw * 9 / 16);
        ctx.filter = "none";
      }
      if (!s.turn) return void (ctx.globalAlpha = 1);

      if (!s.arrive) {
        const grow = mix(.85, 1, s.turn);
        ctx.globalAlpha = s.turn;
        ctx.save();
        ctx.translate(W / 2, ground);
        ctx.scale(grow, grow);
        ctx.translate(-W / 2, -ground);
        ctx.drawImage(front, fx, fy, fw, fw * 9 / 16);
        ctx.restore();
        ctx.globalAlpha = 1;
        return;
      }
      ctx.globalAlpha = 1;

      const rk = tw / 1200;
      const rx = (W - tw) / 2, ry = H / 2 - 170 * rk + tw * .13;
      const rise = (1 - s.arrive) * (H - ry) + s.settle * 3;
      const target = [rx + BOX_RIG[0] * rk, ry + BOX_RIG[1] * rk + s.settle * 3, BOX_RIG[2] * rk, BOX_RIG[3] * rk];

      // Stacker body sinks away behind the arriving truck.
      if (s.arrive < 1) {
        const [x, y, w, h] = onFront(STACKER);
        ctx.globalAlpha = 1 - s.arrive;
        part(STACKER, [x, y + s.arrive * h, w, h]);
        ctx.globalAlpha = 1;
      }

      // Truck, with the container painted out until it has landed.
      ctx.globalCompositeOperation = "darken";
      ctx.drawImage(rig, rx, ry + rise, tw, 340 * rk);
      ctx.globalCompositeOperation = "source-over";
      if (s.lower < 1) {
        ctx.fillStyle = BG;
        ctx.fillRect(target[0] - 1, ry + rise + BOX_RIG[1] * rk - 1, target[2] + 2, target[3] + 1);
      }

      const from = onFront(BOX_FRONT);
      const box = from.map((v, i) => mix(v, target[i], s.lower));
      if (s.lower === 0) part(BOX_FRONT, box);
      else if (s.lower < 1) part(BOX_RIG, box, rig);

      // Spreader rides on the container, then lifts out of frame.
      const sw = box[2] * SPREADER[2] / BOX_FRONT[2], sh = sw * SPREADER[3] / SPREADER[2];
      const sy = box[1] - sh - s.release * (box[1] + 40);
      if (s.release < 1) part(SPREADER, [box[0] + (box[2] - sw) / 2, sy, sw, sh]);
    };

    const schedule = () => { raf ||= requestAnimationFrame(draw); };
    const ready = () => { section.classList.add("ready"); schedule(); };

    const load = () => {
      if (started) return;
      started = true;
      for (const [img, src] of [[front, "/loading/lift/front.webp"], [rig, "/loading/mcangel-rig.webp"]]) {
        img.onload = schedule;
        img.src = src;
      }
      for (const i of loadOrder()) {
        const img = new Image();
        img.onload = () => { frames[i] = img; ready(); };
        img.src = `/loading/lift/${dir}/${String(i + 1).padStart(2, "0")}.webp`;
      }
    };

    // Nothing downloads until the visitor is close.
    const near = new IntersectionObserver(([entry]) => entry.isIntersecting && load(), { rootMargin: "150% 0px" });
    near.observe(section);
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      near.disconnect();
      cancelAnimationFrame(raf);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, []);

  return <canvas ref={ref} className="loading-canvas" aria-hidden="true" />;
}
