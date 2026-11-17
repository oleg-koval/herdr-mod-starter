import assert from "node:assert/strict";
import { test } from "node:test";
import { summarizeAgents } from "../mods/starter-panel/domain/summary.js";

test("summaries keep status order, explicit zero counts and immutable input", () => {
  const agents = Object.freeze(
    ["working", "blocked", "working", "done"].map((status) =>
      Object.freeze({ status }),
    ),
  );
  const rows = summarizeAgents(agents);
  assert.deepEqual(
    rows.map(({ count }) => count),
    [1, 2, 1, 0],
  );
  assert.deepEqual(
    rows.map(({ status }) => status),
    ["blocked", "working", "done", "idle"],
  );
  assert.equal(agents[0].status, "working");
});

test("an empty agent list shows four zero counts", () => {
  assert.deepEqual(
    summarizeAgents([]).map(({ count }) => count),
    [0, 0, 0, 0],
  );
});
