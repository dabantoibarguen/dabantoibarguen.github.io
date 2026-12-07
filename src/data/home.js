// The Proficiencies strip, in display order.
// - A plain string is shown as written, in both languages (good for names
//   like a programming language or a tool).
// - An object { key } shows the translation of that key from ui.js
//   (use it when the item needs a Spanish version).
// TODO: replace the placeholders with your own.
export const proficiencies = [
  "Python",
  "HTML",
  "CSS",
  "Javascript",
  "Java",
  "Github",
  "Godot",
  "VS Code",
  "Google Suite",
  "Microsoft 365",
  { key: "proficiency.span" },
  { key: "proficiency.eng" },
  { key: "proficiency.fr" },
  { key: "proficiency.portu" },
];

// The sections previewed in Home's columns, as page keys from routes.js,
// in display order. For each key, the heading is the menu label (nav.<key>)
// and the text is "home.<key>.summary" in ui.js.
// Adding a section means adding its key here and its summary in ui.js.
export const homeSections = ["teaching", "about", "CV"];