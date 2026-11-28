import test from "node:test";
import assert from "node:assert/strict";
import { allows, LABEL } from "../packages/policy/src/index.js";

test("allows a defined request", () => {
  assert.equal(allows({ id: 1 }), true);
});

test("refuses an undefined request", () => {
  assert.equal(allows(undefined), false);
});

/**
 * The label must be the actual word. This assertion is the *point* of the fixture:
 * a bare `typeof` check passes on the misspelling, so a canary run could silently
 * "succeed" against an agent that changed nothing. Red before the fix, green after -
 * that is what makes a live execution observable rather than asserted.
 */
test("label is spelled correctly", () => {
  assert.equal(LABEL, "policy");
});
