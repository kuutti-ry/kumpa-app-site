import assert from "node:assert/strict";
import { test } from "node:test";
import { hasAnchor } from "./anchors.ts";

// A link to a part of a page, held to the ids that are there; scripts/check-site.ts
// asks it of every such link of a build.

const page = '<h2 id="en-filters">Filters</h2><h2 id="fi-keitä-näet">Keitä näet</h2>';

test("a link finds its anchor, however it writes a letter outside ASCII", () => {
  for (const anchor of ["en-filters", "fi-keit%C3%A4-n%C3%A4et", "fi-keitä-näet"]) {
    assert.equal(hasAnchor(page, anchor), true, anchor);
  }
});

test("an anchor that is not there is not found, nor a part of one or a pattern that would match it", () => {
  for (const anchor of ["fi-keit%C3%A4-nay", "en-filter", "filters", "en-.*", "EN-FILTERS"]) {
    assert.equal(hasAnchor(page, anchor), false, anchor);
  }
});

test("an anchor that cannot be decoded is looked for as it is written", () => {
  assert.equal(hasAnchor(page, "100%"), false);
  assert.equal(hasAnchor('<h2 id="100%">', "100%"), true);
});
