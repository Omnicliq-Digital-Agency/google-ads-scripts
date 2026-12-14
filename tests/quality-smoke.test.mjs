import assert from "node:assert/strict";
import test from "node:test";

test("CI validation uses a non-deployment event", () => {
  assert.equal(process.env.GITHUB_EVENT_NAME ?? "push", "push");
});
