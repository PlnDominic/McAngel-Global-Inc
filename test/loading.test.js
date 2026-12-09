import test from "node:test";
import assert from "node:assert/strict";
import { FRAMES, loadOrder, scene } from "../lib/loading.js";

test("loading scene starts on the stack and ends with a loaded truck", () => {
  assert.deepEqual(scene(0), { frame: 0, turn: 0, arrive: 0, lower: 0, release: 0, settle: 0 });
  const end = scene(1);
  assert.equal(end.frame, FRAMES - 1);
  assert.deepEqual([end.turn, end.arrive, end.lower, end.release], [1, 1, 1, 1]);
  assert.ok(Math.abs(end.settle) < 1e-9);
});

test("every frame is loaded once, every 4th first", () => {
  const order = loadOrder();
  assert.deepEqual(order.slice(0, 3), [0, 4, 8]);
  assert.equal(new Set(order).size, FRAMES);
});
