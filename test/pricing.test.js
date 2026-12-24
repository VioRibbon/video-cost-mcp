import { test } from "node:test";
import assert from "node:assert/strict";
import { compareVideoModels, estimateCost, listModels } from "../dist/pricing.js";

test("compare ranks cheapest first within each currency, no FX mixing", () => {
  const r = compareVideoModels(10);
  const cny = r.byCurrency.CNY;
  assert.equal(cny[0].plan, "diamond annual");
  assert.equal(cny[0].estimatedCost, 8.7);
  assert.ok(cny.every((e, i) => i === 0 || cny[i - 1].estimatedCost <= e.estimatedCost));
  assert.equal(r.byCurrency.USD.length, 1);
  assert.equal(r.byCurrency.USD[0].estimatedCost, 0.63);
});

test("compare filters by resolution", () => {
  assert.deepEqual(compareVideoModels(5, "720p").byCurrency, {});
  assert.ok(compareVideoModels(5, "1080p").byCurrency.CNY.length > 0);
});

test("estimate returns cheapest plan and the rest", () => {
  const r = estimateCost("kling", "Kling 4.5", 60);
  assert.equal(r.cheapest.plan, "diamond annual");
  assert.equal(r.cheapest.estimatedCost, 52.2);
  assert.equal(r.otherPlans.length, 2);
  assert.ok(r.cheapest.source && r.cheapest.updatedAt);
});

test("estimate throws on unknown model, listing known ones", () => {
  assert.throws(() => estimateCost("Runway", "Gen-4", 10), /Unknown provider\/model.*Kling \/ Kling 4\.5/);
});

test("list_models returns the whole table", () => {
  const r = listModels();
  assert.equal(r.count, r.entries.length);
  assert.ok(r.entries.every((e) => e.pricePerSecond > 0 && e.source && e.updatedAt));
});
