"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { STAGES, party, startRun, takeItem, selectUpgrade, completeStage } = require("../src/engine");

test("nine stages are evenly distributed across three areas", () => {
  assert.equal(STAGES.length, 9);
  assert.equal(new Set(STAGES.map(stage => stage.area)).size, 3);
});

test("missing player slots become AI companions", () => {
  const slots = party(["Ana", "Ben"]);
  assert.equal(slots.length, 15);
  assert.equal(slots.filter(slot => slot.controller === "human").length, 2);
  assert.equal(slots.filter(slot => slot.controller === "bot").length, 13);
});

test("invalid or duplicate player names are rejected", () => {
  assert.throws(() => party(["Ana", "ana"]), /unique/);
  assert.throws(() => party(Array(16).fill("x")), /up to 15/);
});

test("item collection is idempotent and immutable", () => {
  const run = startRun(["Ana"]);
  const updated = takeItem(run, "key-1");
  assert.deepEqual(run.inventory, []);
  assert.deepEqual(updated.inventory, ["key-1"]);
  assert.strictEqual(takeItem(updated, "key-1"), updated);
});

test("only supported upgrades may be selected", () => {
  const run = startRun();
  assert.deepEqual(selectUpgrade(run, "healing").upgrades, ["healing"]);
  assert.throws(() => selectUpgrade(run, "flight"), /Unknown/);
});

test("stage progression requires each stage objective", () => {
  let run = startRun();
  assert.throws(() => completeStage(run, "defeat-boss"), /not satisfied/);
  for (const stage of STAGES) run = completeStage(run, stage.objective);
  assert.equal(run.currentStage, 9);
  assert.equal(run.finished, true);
  assert.throws(() => completeStage(run, "defeat-boss"), /complete/);
});
