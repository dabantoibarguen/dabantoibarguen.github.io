// Orders entries (projects, teaching entries...) newest first: by the last
// year of the period, then the first year, then the title in the page's language.
export function sortByPeriod(entries, lang) {
  return [...entries].sort((a, b) => {
    const lastA = a.data.to ?? a.data.from;
    const lastB = b.data.to ?? b.data.from;
    return (
      lastB - lastA ||
      b.data.from - a.data.from ||
      a.data.title[lang].localeCompare(b.data.title[lang], lang)
    );
  });
}