import { SITE } from "../site.ts";
import { MARKS } from "./marks.ts";

/**
 * The page the association's profiles elsewhere link to (docs/decisions.md,
 * 62), laid out as a link service lays such a page out: a card with the
 * language switch at its top, the mark, the name, a line about the app, the
 * channels' marks in a row, then each link as a pill, its picture at its
 * start and its words in the middle. The site's small print closes it, and a
 * wide screen shows the page's own address as a QR code in its corner. It is
 * a page of the site, so nobody else stands between a profile and the site.
 *
 * Its text is src/content/pages/<language>/linktree.md: the line about the
 * app, a paragraph that holds only the channels' links, and a list whose
 * every item is one link. A page's text holds no picture (scripts/
 * check-content.ts), so a link's picture is chosen here, by where it leads.
 */
export const LINKS = "linktree";

/** The page's own address, which the code of public/links/qr.svg holds. */
export const LINKS_ADDRESS = "https://kumpa.fi/linktree/";

/**
 * A link's picture, by where it leads: the home page's photo for the waiting
 * list and the app page's three drawings for the rest (public/si-art). A link
 * to anywhere else stands without one.
 */
const PICTURES: readonly (readonly [leadsTo: RegExp, picture: string])[] = [
  [/^\/#[a-z]+-waitlist$/, "/si-art/emma.webp"],
  [/^\/app\/$/, "/si-art/step-browse.svg"],
  [/^\/about\/$/, "/si-art/step-profile.svg"],
  [/^mailto:/, "/si-art/step-talk.svg"],
];

const ROW = /<p>((?:\s*<a [^>]*>[^<]*<\/a>)+)\s*<\/p>/g;
const LINK = /<a ([^>]*)>([^<]*)<\/a>/g;
const ITEM = /<li><a ([^>]*)>/g;
const hrefOf = (attributes: string) => /(?:^|\s)href="([^"]*)"/.exec(attributes)?.[1] ?? "";

/**
 * The page's text as the page draws it. A paragraph that holds only links is
 * the channels' row, and in it a link to a channel of src/site.ts is the
 * channel's mark, its words kept for a screen reader; a link to anywhere else
 * keeps its words. A link of the list gets its picture before its words.
 * Every other paragraph is left as it is.
 */
export function drawLinks(html: string): string {
  return html
    .replace(ROW, (_row, links: string) => {
      const drawn = links.replace(LINK, (link: string, attributes: string, words: string) => {
        const channel = SITE.social.find((known) => known.href === hrefOf(attributes));
        if (!channel) return link;
        return `<a ${attributes}><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${MARKS[channel.mark]}"/></svg><span class="visually-hidden">${words}</span></a>`;
      });
      return `<p class="links-channels">${drawn.trim()}</p>`;
    })
    .replace(ITEM, (item: string, attributes: string) => {
      const picture = PICTURES.find(([leadsTo]) => leadsTo.test(hrefOf(attributes)))?.[1];
      return picture ? `${item}<img src="${picture}" alt="" width="48" height="48" />` : item;
    });
}
