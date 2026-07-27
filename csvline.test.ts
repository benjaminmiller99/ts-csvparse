import { parseLine } from "./csvline.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
test("quotes", () => {
  assert.deepEqual(parseLine('a,"b,c",d'), ["a", "b,c", "d"]);
  assert.deepEqual(parseLine('"he said ""hi"""'), ['he said "hi"']);
});
