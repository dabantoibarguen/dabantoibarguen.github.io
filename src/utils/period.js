// Text for a period: "2023–2026", or just "2023" when there is no end year.
export function formatPeriod(from, to) {
  return to !== undefined && to !== from ? `${from}–${to}` : `${from}`;
}