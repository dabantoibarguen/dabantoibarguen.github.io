// Small functions shared by the filter bars (Projects and Teaching Experience).

// Switches a chip on or off, and returns true if it is now on.
export function toggleChip(button) {
  const turnOn = button.getAttribute("aria-pressed") !== "true";
  button.setAttribute("aria-pressed", String(turnOn));
  return turnOn;
}

// True when an item has every one of the selected values.
// (An item may have more values than the ones selected.)
export function hasAll(itemValues, selected) {
  return [...selected].every((value) => itemValues.includes(value));
}