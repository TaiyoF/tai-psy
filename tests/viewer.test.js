import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";

const source = readFileSync("assets/js/probability-viewer.js", "utf8");
const Viewer = runInNewContext(source + "\nProbabilityDistributionViewer", {
  document: { addEventListener() {} }
});

test("gamma plot, statistics and interval probability use beta as rate", () => {
  const viewer = Object.create(Viewer.prototype);
  const params = { alpha: 2, beta: 3 };
  viewer.state = { probability: { mode: "interval", a: 0, b: 1 } };
  assert.equal(viewer.calculateStatistics("gamma", params).expectation, 2 / 3);
  assert.ok(Math.abs(viewer.gammaDensity(params)(1) - 9 * Math.exp(-3)) < 1e-10);
  assert.ok(Math.abs(viewer.calculateProbability("gamma", params) - (1 - 4 * Math.exp(-3))) < 1e-8);
});

test("keep both inequality signs when rendering the probability", () => {
  const viewer = Object.create(Viewer.prototype);
  viewer.state = { probability: { mode: "interval", a: -1, b: 1 } };
  assert.equal(viewer.formatProbabilityText("normal", { mean: 0, stddev: 1 }), "P(-1 <= X <= 1) = 0.682689");
});
