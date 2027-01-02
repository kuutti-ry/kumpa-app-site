import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { redraw } from "../src/lib/palette-art.ts";
import {
  COPIES,
  channels,
  chosen,
  contrast,
  copyOf,
  linksInside,
  PALETTES,
  paletteProperties,
} from "../src/lib/palettes.ts";

// The site in other colours, under /a/ to /e/ (docs/decisions.md, 76 and 77).

const root = join(import.meta.dirname, "..");

test("a build is of the site itself, or of a palette there is", () => {
  assert.equal(chosen(""), undefined);
  for (const copy of COPIES) assert.equal(chosen(copy), copy);
  for (const other of ["f", "A", "ab", "toString"]) assert.throws(() => chosen(other), /PALETTE/);
});

test("an address is of a copy only under its folder", () => {
  for (const copy of COPIES) {
    assert.equal(copyOf(`/${copy}/`), copy);
    assert.equal(copyOf(`/${copy}/app/`), copy);
    assert.equal(copyOf(`/${copy}`), undefined);
  }
  for (const own of ["/", "/about/", "/app/", "/child-safety/", "/legal/a/"]) {
    assert.equal(copyOf(own), undefined);
  }
});

test("a link to a page stays in the copy, with its anchor, and no other link changes", () => {
  const moved: [string, string][] = [
    ["/", "/b/"],
    ["/app/", "/b/app/"],
    ["/#en-waitlist", "/b/#en-waitlist"],
    ["/about/?x=1#sv-contact", "/b/about/?x=1#sv-contact"],
    ["/about/", "/b/about/"],
  ];
  for (const [from, to] of moved) {
    assert.equal(
      linksInside(`<a class="x" href="${from}">Go</a>`, "b"),
      `<a class="x" href="${to}">Go</a>`,
    );
  }
  for (const href of [
    "#content",
    "https://kumpa.fi/app/",
    "//elsewhere.example/",
    "mailto:hello@kumpa.fi",
    "/brand/kumpa.svg",
    "/b/app/",
  ]) {
    assert.equal(linksInside(`<a href="${href}">Go</a>`, "b"), `<a href="${href}">Go</a>`);
  }
  const loaded = '<link rel="canonical" href="/app/"><area data-href="/app/">';
  assert.equal(linksInside(loaded, "b"), loaded);
});

test("a colour is written as the channels the style sheet reads", () => {
  assert.equal(channels("#ffffff"), "0 0% 100.0%");
  assert.equal(channels("#000000"), "0 0% 0.0%");
  assert.equal(channels("#ff0000"), "0.0 100.0% 50.0%");
  assert.equal(channels("#00ff00"), "120.0 100.0% 50.0%");
  assert.equal(channels("#0000ff"), "240.0 100.0% 50.0%");
  assert.equal(channels("#ff00ff"), "300.0 100.0% 50.0%");
});

test("contrast is counted as WCAG counts it, whichever colour comes first", () => {
  assert.equal(contrast("#000000", "#ffffff"), 21);
  assert.equal(contrast("#ffffff", "#000000"), 21);
  assert.equal(contrast("#4174d9", "#4174d9"), 1);
  assert.equal(contrast("#767676", "#ffffff").toFixed(2), "4.54");
});

test("what is read is read in every palette, at 4.5 to 1 or more", () => {
  for (const copy of COPIES) {
    const p = PALETTES[copy];
    const read: [string, string][] = [
      ...[p.ground, p.card, p.lavenderSoft, p.skySoft, p.orangeSoft].flatMap(
        (ground): [string, string][] => [
          [p.ink, ground],
          [p.quiet, ground],
          [p.link, ground],
        ],
      ),
      ...[p.lime, p.coral, p.lavender, p.sky, p.orange].map((fill): [string, string] => [
        p.on,
        fill,
      ]),
      ["#ffffff", p.action],
      ["#ffffff", p.actionHover],
    ];
    for (const [words, ground] of read) {
      assert.ok(
        contrast(words, ground) >= 4.5,
        `${copy}: ${words} on ${ground} is ${contrast(words, ground).toFixed(2)}`,
      );
    }
  }
});

/** A colour as somebody without red, green or blue cones sees it (Machado et al., 2009). */
const SEEN: Record<string, number[][]> = {
  protanopia: [
    [0.152286, 1.052583, -0.204868],
    [0.114503, 0.786281, 0.099216],
    [-0.003882, -0.048116, 1.051998],
  ],
  deuteranopia: [
    [0.367322, 0.860646, -0.227968],
    [0.280085, 0.672501, 0.047413],
    [-0.01182, 0.04294, 0.968881],
  ],
  tritanopia: [
    [1.255528, -0.076749, -0.178779],
    [-0.078411, 0.930809, 0.147602],
    [0.004733, 0.691367, 0.3039],
  ],
};
const seen = (hex: string, sight: number[][]) => {
  const light = [1, 3, 5].map((at) => {
    const value = Number.parseInt(hex.slice(at, at + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return `#${sight
    .map((row) => {
      const value = Math.min(
        1,
        Math.max(
          0,
          row.reduce((sum, w, at) => sum + w * (light[at] ?? 0), 0),
        ),
      );
      const shown = value <= 0.0031308 ? 12.92 * value : 1.055 * value ** (1 / 2.4) - 0.055;
      return Math.round(shown * 255)
        .toString(16)
        .padStart(2, "0");
    })
    .join("")}`;
};

test("words and the button to the app are read by people who are colour blind", () => {
  // Navy on the brighter pink holds 4.5 to 1, and 3.1 to an eye without red cones.
  assert.ok(
    contrast(seen("#140d40", SEEN.protanopia ?? []), seen("#f02283", SEEN.protanopia ?? [])) < 3.2,
  );
  for (const copy of COPIES) {
    const p = PALETTES[copy];
    const read: [string, string][] = [
      [p.onWay, p.way],
      [p.on, p.lime],
      [p.ink, p.ground],
      [p.link, p.ground],
      [p.quiet, p.ground],
      ["#ffffff", p.action],
    ];
    for (const [words, ground] of read) {
      assert.ok(contrast(words, ground) >= 4.5, `${copy}: ${words} on ${ground}`);
      for (const [name, sight] of Object.entries(SEEN)) {
        const held = contrast(seen(words, sight), seen(ground, sight));
        assert.ok(held >= 4.5, `${copy}: ${words} on ${ground} is ${held.toFixed(2)} with ${name}`);
      }
    }
  }
});

test("a palette gives every property its styles ask for", () => {
  const css = readFileSync(join(root, "src", "styles", "palette.css"), "utf8");
  const asked = new Set([...css.matchAll(/var\((--p-[\w-]+)\)/g)].map(([, name = ""]) => name));
  assert.ok(asked.size > 0);
  for (const copy of COPIES) {
    const given = paletteProperties(copy);
    for (const name of asked) assert.ok(given.includes(`  ${name}: `), `${copy}: ${name}`);
    assert.doesNotMatch(given, /undefined|NaN/);
  }
});

test("no drawing keeps a colour of the site's own look", () => {
  const folder = join(root, "public", "si-art");
  const site = new Set<string>();
  const drawings = readdirSync(folder).filter((file) => file.endsWith(".svg"));
  for (const file of drawings) {
    for (const [colour] of readFileSync(join(folder, file), "utf8").matchAll(/#[0-9a-f]{6}\b/gi))
      site.add(colour.toLowerCase());
  }
  assert.ok(site.size > 10);
  for (const copy of COPIES) {
    const { art, ...palette } = PALETTES[copy];
    const own = new Set<string>([
      ...Object.values(palette),
      ...Object.values(art ?? {}),
      "#ffffff",
    ]);
    for (const file of drawings) {
      const svg = redraw(file, readFileSync(join(folder, file), "utf8"), PALETTES[copy]);
      for (const [colour] of svg.matchAll(/#[0-9a-f]{6}\b/gi)) {
        const kept = site.has(colour.toLowerCase()) && !own.has(colour.toLowerCase());
        assert.ok(!kept, `${copy}: ${file} keeps ${colour}`);
      }
    }
  }
});
