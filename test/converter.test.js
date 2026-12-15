const test = require("node:test");
const assert = require("node:assert/strict");
const {
  feetInchesToMeters,
  formatMeters,
  metersToFeetInches
} = require("../converter.js");

test("converts meters to feet and decimal inches", () => {
  assert.deepEqual(metersToFeetInches(1.7), { feet: 5, inches: 6.93 });
});

test("rounds inches to hundredths and carries into feet", () => {
  assert.deepEqual(metersToFeetInches(0.3048), { feet: 1, inches: 0 });
  assert.deepEqual(metersToFeetInches(0.30479), { feet: 1, inches: 0 });
});

test("converts feet and inches to meters", () => {
  assert.equal(formatMeters(feetInchesToMeters(5, 6)), "1.676");
  assert.equal(formatMeters(1.23456), "1.235");
  assert.equal(formatMeters(1), "1");
});

test("normalizes inches above twelve when converting to meters", () => {
  assert.equal(formatMeters(feetInchesToMeters(2, 14)), "0.965");
});

test("rejects negative lengths", () => {
  assert.throws(() => metersToFeetInches(-1), RangeError);
  assert.throws(() => feetInchesToMeters(1, -1), RangeError);
});
