// Attributes for a link. Web links open in a new tab, and the accessible
// name says so; other links (like mailto:) keep their default behavior.
// label: the link's accessible name. newTabText: "opens in a new tab".
export function linkAttrs(url, label, newTabText) {
  if (!url.startsWith("http")) return {};
  return {
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": `${label} (${newTabText})`,
  };
}