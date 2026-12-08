"use client";

import { useEffect, useRef } from "react";

function pointOnRoad(distance, straight, radius) {
  if (distance <= straight) return [distance, 0];

  const turn = (distance - straight) / radius;
  if (turn >= Math.PI / 2) {
    return [straight + radius, radius + distance - straight - radius * Math.PI / 2];
  }
  return [straight + radius * Math.sin(turn), radius * (1 - Math.cos(turn))];
}

export default function RoadTruck() {
  const ref = useRef(null);

  useEffect(() => {
    const truck = ref.current;
    const stage = truck.parentElement;
    const line = stage.querySelector(".road-centerline");
    let frame = 0;

    function update() {
      frame = 0;
      const style = getComputedStyle(truck);
      if (style.animationName !== "drive-road") {
        truck.style.removeProperty("--trailer-angle");
        return;
      }

      const stageBox = stage.getBoundingClientRect();
      const lineBox = line.getBoundingClientRect();
      const radius = lineBox.width;
      if (!radius) return;

      // The inset path extends 20% past the stage on its left and bottom edges.
      const pathWidth = stageBox.width * .7;
      const pathHeight = stageBox.height * 1.2 - (lineBox.top - stageBox.top);
      const straight = pathWidth - radius;
      const perimeter = 2 * (pathWidth + pathHeight - radius) + radius * Math.PI / 2;
      const distance = Number.parseFloat(style.offsetDistance) / 100 * perimeter;
      const cabAngle = Math.max(0, Math.min(Math.PI / 2, (distance - straight) / radius));
      const [hitchX, hitchY] = pointOnRoad(distance, straight, radius);
      const [axleX, axleY] = pointOnRoad(distance - truck.offsetWidth * .58, straight, radius);
      const trailerAngle = Math.atan2(hitchY - axleY, hitchX - axleX);

      truck.style.setProperty("--trailer-angle", `${trailerAngle - cabAngle}rad`);
    }

    const schedule = () => { frame ||= requestAnimationFrame(update); };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        addEventListener("scroll", schedule, { passive: true });
        schedule();
      } else {
        removeEventListener("scroll", schedule);
      }
    });
    observer.observe(stage);
    addEventListener("resize", schedule);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, []);

  return <div className="road-truck" ref={ref} aria-hidden="true" />;
}
