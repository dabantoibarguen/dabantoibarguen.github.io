// The allowed values for project fields. The schema (content.config.js) and
// the Projects page both read from here. The words shown for each value live
// in ui.js:  tag.<key>   link.<type>   ai.<value>
// TODO: change these lists as your projects need.

export const tagKeys = ["automation", "game", "app", "tool", "wip", "academic"];
export const linkTypes = ["github", "itch", "website"];
export const aiValues = ["none", "assisted"];