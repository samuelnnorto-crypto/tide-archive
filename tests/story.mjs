import { replay, scenes, endings } from "../core.js";
import test from "node:test";
import assert from "node:assert/strict";
test("every published ending is reachable in four choices", () => {
  const got = new Set();
  function visit(path) {
    let s = replay(path);
    if (!scenes[s.id]) {
      assert.equal(path.length, 4);
      got.add(s.id);
      return;
    }
    scenes[s.id][5].forEach(([_, key], i) => {
      if (key !== "both" || s.both) visit([...path, i]);
    });
  }
  visit([]);
  assert.deepEqual(got, new Set(Object.keys(endings)));
});
test("locked ending cannot be forced", () =>
  assert.throws(() => replay([0, 0, 0, 2])));
test("two sources and both witnesses unlock the broadcast", () =>
  assert.equal(replay([0, 1, 1, 2]).id, "chorus"));
