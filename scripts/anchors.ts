/**
 * Whether a page has the anchor a link names, as a browser reads the two.
 * Markdown writes the ä of a link as %C3%A4 and the ä of an id as itself. What
 * cannot be decoded is looked for as it is written.
 */
export function hasAnchor(html: string, anchor: string): boolean {
  let id = anchor;
  try {
    id = decodeURIComponent(anchor);
  } catch {
    // A stray % names no character: no id of the site has one.
  }
  return new RegExp(`\\sid="${id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`).test(html);
}
