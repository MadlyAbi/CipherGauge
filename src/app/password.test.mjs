import test from "node:test";
import assert from "node:assert/strict";
import { webcrypto } from "node:crypto";
import { CHARSET, generatePassword } from "./password.mjs";

test("generates the requested length using allowed characters", () => {
  for (const length of [15, 20, 128]) {
    const result = generatePassword(length, webcrypto);
    assert.equal(result.length, length);
    assert.ok([...result].every(c => CHARSET.includes(c)));
  }
});

test("rejects out-of-range and non-integer lengths", () => {
  for (const length of [0, 14, 129, 20.5, "20"]) {
    assert.throws(() => generatePassword(length, webcrypto), RangeError);
  }
});

test("fails closed without secure randomness", () => {
  assert.throws(() => generatePassword(20, {}), /Secure random/);
});

test("rejects biased bytes before mapping to the alphabet", () => {
  const rng = { getRandomValues(bytes) {
    bytes.fill(255);
    bytes[1] = 0;
    bytes[2] = 1;
    return bytes;
  } };
  assert.equal(generatePassword(20, rng), "ab".repeat(10));
});
