(function () {
  "use strict";

  const metersInput = document.getElementById("meters");
  const feetInput = document.getElementById("feet");
  const inchesInput = document.getElementById("inches");
  const message = document.getElementById("message");

  function clearImperial() {
    feetInput.value = "";
    inchesInput.value = "";
  }

  function showInvalidInput(input) {
    message.textContent = input.validity.rangeUnderflow
      ? "Please enter a length of zero or more."
      : "Please enter a valid number.";
  }

  function clearMessage() {
    message.textContent = "Inches are rounded to 2 decimal places.";
  }

  function updateFromMeters() {
    if (metersInput.value === "") {
      clearImperial();
      clearMessage();
      return;
    }
    if (!metersInput.validity.valid) {
      clearImperial();
      showInvalidInput(metersInput);
      return;
    }

    const result = LengthConverter.metersToFeetInches(metersInput.valueAsNumber);
    feetInput.value = String(result.feet);
    inchesInput.value = String(result.inches);
    clearMessage();
  }

  function updateFromImperial() {
    const enteredInputs = [feetInput, inchesInput].filter((input) => input.value !== "");
    const invalidInput = enteredInputs.find((input) => !input.validity.valid);
    if (invalidInput) {
      metersInput.value = "";
      showInvalidInput(invalidInput);
      return;
    }
    if (enteredInputs.length === 0) {
      metersInput.value = "";
      clearMessage();
      return;
    }

    const feet = feetInput.value === "" ? 0 : feetInput.valueAsNumber;
    const inches = inchesInput.value === "" ? 0 : inchesInput.valueAsNumber;
    const meters = LengthConverter.feetInchesToMeters(feet, inches);
    metersInput.value = LengthConverter.formatMeters(meters);
    clearMessage();
  }

  metersInput.addEventListener("input", updateFromMeters);
  feetInput.addEventListener("input", updateFromImperial);
  inchesInput.addEventListener("input", updateFromImperial);
})();
