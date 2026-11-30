import { ui, defaultLang } from "./ui.js";
import { routes } from "../data/routes.js";

export const languages = Object.keys(ui);

// Returns the text for a key in a language, e.g. t("es", "nav.home").
// Falls back to the default language, prints a warning
export function t(lang, key) {
  const text = ui[lang]?.[key];
  if (text !== undefined) return text;

  console.warn(`[i18n] "${key}" is missing in "${lang}". Using "${defaultLang}".`);
  return ui[defaultLang]?.[key] ?? key; // ?. "if" the key exists, ?? is an "else"
}

// Builds the address of a page in a language,
// e.g. getPath("es", "teaching") returns "/es/docencia/".
export function getPath(lang, pageKey) {
  const page = routes[pageKey];
  if (!page) {
    throw new Error(
      `[routes] Unknown page "${pageKey}". Check that data/routes.js and data/nav.js use the same keys.`
    );
  }

  const slug = page[lang];
  if (slug === undefined) {
    throw new Error(`[routes] The page "${pageKey}" has no name for "${lang}".`);
  }

  // An empty name is the language's home page: /en/
  return slug === "" ? `/${lang}/` : `/${lang}/${slug}/`;
}

// Returns the text of a Proficiencies item for a language:
// a plain string is returned as written; an object { key } is translated.
export function itemText(lang, item) {
  return typeof item === "string" ? item : t(lang, item.key);
}