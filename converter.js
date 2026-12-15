(function (root) {
  "use strict";

  const METERS_PER_INCH = 0.0254;
  const INCHES_PER_FOOT = 12;

  function requireNonNegativeFinite(value, name) {
    if (!Number.isFinite(value) || value < 0) {
      throw new RangeError(`${name} must be a non-negative number.`);
    }
  }

  function metersToFeetInches(meters) {
    requireNonNegativeFinite(meters, "Meters");
    const totalHundredthsOfAnInch = Math.round((meters / METERS_PER_INCH) * 100);
    const feet = Math.floor(totalHundredthsOfAnInch / (INCHES_PER_FOOT * 100));
    const inches = (totalHundredthsOfAnInch % (INCHES_PER_FOOT * 100)) / 100;
    return { feet, inches };
  }

  function feetInchesToMeters(feet, inches) {
    requireNonNegativeFinite(feet, "Feet");
    requireNonNegativeFinite(inches, "Inches");
    return (feet * INCHES_PER_FOOT + inches) * METERS_PER_INCH;
  }

  function formatMeters(meters) {
    return String(Number(meters.toFixed(3)));
  }

  const api = { metersToFeetInches, feetInchesToMeters, formatMeters };
  root.LengthConverter = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof globalThis === "undefined" ? this : globalThis);
