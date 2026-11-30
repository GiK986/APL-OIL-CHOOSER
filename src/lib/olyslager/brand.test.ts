// src/lib/olyslager/brand.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { BRANDS, DEFAULT_BRAND, ENABLED_BRANDS, parseBrand } from "./brand.ts";

test("BRANDS lists every configured brand; both are enabled and eurol is the default", () => {
  assert.deepEqual([...BRANDS], ["fuchs", "eurol"]);
  assert.deepEqual([...ENABLED_BRANDS], ["fuchs", "eurol"]);
  assert.equal(DEFAULT_BRAND, "eurol");
});

test("parseBrand accepts every enabled brand id", () => {
  assert.equal(parseBrand("eurol"), "eurol");
  assert.equal(parseBrand("fuchs"), "fuchs");
});

test("parseBrand rejects other casing, unknown ids and non-strings", () => {
  for (const value of ["Eurol", "EUROL", " eurol", "", "total", null, undefined, 1, {}, ["eurol"]]) {
    assert.equal(parseBrand(value), null, `expected null for ${JSON.stringify(value)}`);
  }
});
