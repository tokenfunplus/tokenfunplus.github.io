import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const redirect = readFileSync(new URL("../docs/cove/redirect.js", import.meta.url), "utf8");
const home = "https://www.hicove.io/";

for (const [hash, expected] of [
  ["", ""],
  ["#preview", "#preview"],
  ["#download", "#download"],
  ["#quick-panel", "#quick-panel"],
  ["#main", "#main-content"],
  ["#navigation", "#main-content"],
  ["#interactive-title", "#interactive-replies-title"],
  ["#https://example.org/", "#https://example.org/"],
]) {
  test(`redirects ${hash || "the landing page"} to the official site`, () => {
    const visits = [];
    const location = { hash, replace: (href) => visits.push(href) };
    runInNewContext(redirect, { URL, window: { location } });
    assert.deepEqual(visits, [home + expected]);
  });
}
