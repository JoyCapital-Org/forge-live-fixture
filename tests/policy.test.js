import test from "node:test";
import assert from "node:assert/strict";
import { allows, LABEL } from "../packages/policy/src/index.js";

test("allows a defined request", () => {
  assert.equal(allows({ id: 1 }), true);
});

test("refuses an undefined request", () => {
  assert.equal(allows(undefined), false);
});

test("label is present", () => {
  assert.equal(typeof LABEL, "string");
});
