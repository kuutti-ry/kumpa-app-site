import { LINKS } from "./links.ts";

/**
 * The pages reached by their address only: the page of links, which a profile
 * elsewhere carries (docs/decisions.md, 62), and the manifesto, which is
 * handed on as a link (63). No page of the site links to one, the sitemap
 * does not name it, and it tells search engines to leave it alone;
 * scripts/check-site.ts holds all three.
 */
export const ADDRESS_ONLY: readonly string[] = [LINKS, "manifesto"];
