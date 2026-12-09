// Timeline of the truck-loading scene: scroll progress (0-1) to what the canvas should show.
export const FRAMES = 45;

const span = (p, from, to) => Math.min(1, Math.max(0, (p - from) / (to - from)));
const ease = (t) => t * t * (3 - 2 * t);

export function scene(p) {
  return {
    frame: Math.round(span(p, 0, .45) * (FRAMES - 1)),
    turn: ease(span(p, .45, .6)),    // side view dissolves into the front view
    arrive: ease(span(p, .7, .8)),   // stacker body leaves, empty truck rises
    lower: ease(span(p, .8, .93)),   // container comes down onto the trailer
    release: ease(span(p, .93, 1)),  // spreader lifts out
    settle: Math.sin(span(p, .93, .97) * Math.PI),
  };
}

// Every 4th frame first, so a fast scroller has something close to draw.
export const loadOrder = (count = FRAMES) =>
  [...Array(count).keys()].sort((a, b) => (a % 4 !== 0) - (b % 4 !== 0) || a - b);
