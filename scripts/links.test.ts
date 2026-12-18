import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { LOCALES } from "../src/i18n/locales.ts";
import { drawLinks, LINKS, LINKS_ADDRESS } from "../src/lib/links.ts";
import { MARKS } from "../src/lib/marks.ts";
import { SITE } from "../src/site.ts";

// The page of links (docs/decisions.md, 62).

const root = join(import.meta.dirname, "..");
// What pageHtml gives a link that leaves the site.
const outward = 'target="_blank" rel="noopener noreferrer" ';
const [own] = SITE.social;
assert.ok(own);

test("a paragraph of the channels' links becomes the row of their marks, their words kept for a screen reader", () => {
  assert.ok(SITE.social.length > 1);
  const written = SITE.social
    .map((channel) => `<a ${outward}href="${channel.href}">${channel.name}</a>`)
    .join("\n");
  const drawn = SITE.social
    .map(
      (channel) =>
        `<a ${outward}href="${channel.href}"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${MARKS[channel.mark]}"/></svg><span class="visually-hidden">${channel.name}</span></a>`,
    )
    .join("\n");
  assert.equal(
    drawLinks(`<p>A line.</p>\n<p>${written}</p>\n<ul></ul>`),
    `<p>A line.</p>\n<p class="links-channels">${drawn}</p>\n<ul></ul>`,
  );
});

test("a link of the row to somewhere that is no channel of the site keeps its words", () => {
  const other = `<a ${outward}href="https://example.com/">Somewhere</a>`;
  const html = drawLinks(`<p><a ${outward}href="${own.href}">${own.name}</a> ${other}</p>`);
  assert.ok(html.startsWith(`<p class="links-channels"><a ${outward}href="${own.href}"><svg `));
  assert.ok(html.endsWith(`</span></a> ${other}</p>`));
  assert.equal(html.match(/<svg /g)?.length, 1);
});

test("a link of the list gets the picture of where it leads, before its words", () => {
  const item = (href: string) => `<ul>\n<li><a href="${href}">Words</a></li>\n</ul>`;
  const picture = (href: string) =>
    /^<ul>\n<li><a href="[^"]*"><img src="([^"]+)" alt="" width="48" height="48" \/>Words<\/a><\/li>\n<\/ul>$/.exec(
      drawLinks(item(href)),
    )?.[1];
  const pictures = ["/#fi-waitlist", "/app/", "/about/", `mailto:${SITE.contactEmail}`].map(
    picture,
  );
  assert.equal(new Set(pictures).size, 4);
  for (const one of pictures) assert.ok(one && existsSync(join(root, "public", one)), one);
  for (const locale of LOCALES) assert.equal(picture(`/#${locale}-waitlist`), pictures[0]);
});

test("a link of the list to anywhere else stands without a picture", () => {
  for (const href of ["/", "/#fi-other", "/app/help/", "/about/contact/", own.href, "tel:112"]) {
    const item = `<ul>\n<li><a ${outward}href="${href}">Words</a></li>\n</ul>`;
    assert.equal(drawLinks(item), item);
  }
});

test("a paragraph with words of its own is left as it is", () => {
  for (const text of [
    "<p>A line about the app.</p>",
    `<p>See <a ${outward}href="${own.href}">${own.name}</a>.</p>`,
    '<p><a href="/app/">One</a> and <a href="/about/">two</a></p>',
    "",
  ]) {
    assert.equal(drawLinks(text), text);
  }
});

// The page's own text, read as the page reads it: its blocks, parted by an empty line.
const blocks = (locale: string) => {
  const text = readFileSync(join(root, "src", "content", "pages", locale, `${LINKS}.md`), "utf8");
  const body = text.slice(text.indexOf("\n---\n", 4) + 5);
  return body.trim().split(/\n{2,}/);
};
const ROW = /^(?:\[[^\]]+\]\([^)\s]+\)\s*)+$/;
const ITEM = /^- \[([^[\]]+)\]\(([^)\s]+)\)$/;
const channels = (locale: string) =>
  [...(blocks(locale)[1] ?? "").matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)].map(([, name, href]) => ({
    name,
    href,
  }));
const listed = (locale: string) =>
  (blocks(locale)[2] ?? "").split("\n").map((line) => {
    const [, words, href] = ITEM.exec(line) ?? [];
    return { words, href };
  });

test("the page's text is a line about the app, the channels' row and the list of links, in every language", () => {
  for (const locale of LOCALES) {
    const [line, row, list, ...more] = blocks(locale);
    assert.deepEqual(more, [], locale);
    assert.ok(line && !line.includes("]("), locale);
    assert.match(row ?? "", ROW, locale);
    for (const item of (list ?? "").split("\n")) assert.match(item, ITEM, `${locale}: ${item}`);
  }
});

test("every link of the row is a channel of the site by its own name and address, the same in every language", () => {
  const known = SITE.social.map(({ name, href }) => ({ name, href }));
  assert.ok(channels("en").length > 0);
  for (const locale of LOCALES) {
    for (const channel of channels(locale))
      assert.deepEqual(
        known.filter((one) => one.href === channel.href),
        [channel],
      );
    assert.deepEqual(channels(locale), channels("en"), locale);
  }
});

test("the list leads to the same places in every language, the waiting list in the reader's own first", () => {
  const [, ...others] = listed("en");
  assert.ok(others.length > 0);
  for (const locale of LOCALES) {
    const [first, ...rest] = listed(locale);
    assert.equal(first?.href, `/#${locale}-waitlist`);
    assert.deepEqual(
      rest.map((item) => item.href),
      others.map((item) => item.href),
      locale,
    );
    for (const item of listed(locale)) assert.ok(item.words?.trim(), locale);
  }
});

test("the code for a phone is drawn for the page's own address", () => {
  assert.equal(LINKS_ADDRESS, `https://kumpa.fi/${LINKS}/`);
  const code = readFileSync(join(root, "public", "links", "qr.svg"), "utf8");
  assert.ok(code.includes(`<title>${LINKS_ADDRESS}</title>`));
});
