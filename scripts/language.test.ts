import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { runInNewContext } from "node:vm";

const script = readFileSync(join(import.meta.dirname, "..", "public", "language.js"), "utf8");

/**
 * public/language.js over a page as small as it needs: the anchors that are on
 * it with the language block each stands in, the earlier versions the page
 * names, and the language the tab has chosen. Says where it led and what is shown.
 */
function open(
  hash: string,
  page: { anchors?: Record<string, string>; earlier?: string; chosen?: string },
) {
  const seen = { led: [] as string[], shown: "", scrolledTo: "", stored: page.chosen ?? null };
  const on: Record<string, () => void> = {};
  const words = { dataset: { fi: "", en: "", sv: "" }, content: "" };
  const location = { hash, replace: (to: string) => seen.led.push(to) };
  const element = (id: string) => {
    const language = page.anchors?.[id];
    if (language === undefined) return null;
    return {
      closest: (selector: string) =>
        selector === "[data-lang]" ? { dataset: { lang: language } } : null,
      scrollIntoView: () => {
        seen.scrolledTo = id;
      },
    };
  };
  const radio = (language: string) => ({
    set checked(_: boolean) {
      seen.shown = language;
    },
  });
  runInNewContext(script, {
    decodeURIComponent,
    location,
    sessionStorage: {
      getItem: () => seen.stored,
      setItem: (_: string, value: string) => {
        seen.stored = value;
      },
    },
    window: {
      addEventListener: (name: string, run: () => void) => {
        on[name] = run;
      },
    },
    document: {
      title: "",
      documentElement: { lang: "" },
      addEventListener: () => {},
      querySelectorAll: () => [],
      querySelector: (selector: string) => {
        if (selector !== "[data-earlier]") return words;
        return page.earlier === undefined ? null : { dataset: { earlier: page.earlier } };
      },
      getElementById: (id: string) =>
        id.startsWith("lang-") ? radio(id.slice("lang-".length)) : element(id),
    },
  });
  return {
    seen,
    follow: (next: string) => {
      location.hash = next;
      on.hashchange?.();
    },
  };
}

const privacy = {
  anchors: { "privacy-2026-12-2": "en", "special_category-2026-11-1": "en" },
  earlier: "privacy-2026-12-1 privacy-2026-11-2 special_category-2026-11-draft-3",
};

test("a link to an earlier version leads to its text, and leaves the tab's language as it was", () => {
  for (const name of privacy.earlier.split(" ")) {
    const { seen } = open(`#${name}`, { ...privacy, chosen: "sv" });
    assert.deepEqual(seen.led, [`/legal/earlier/#${name}`]);
    assert.equal(seen.stored, "sv");
  }
  // Followed on the open page too, not only as it opens.
  const { seen, follow } = open("", privacy);
  assert.deepEqual(seen.led, []);
  follow("#privacy-2026-12-1");
  assert.deepEqual(seen.led, ["/legal/earlier/#privacy-2026-12-1"]);
});

test("a link to the version on the page stays, at its anchor and in its language", () => {
  const { seen } = open("#privacy-2026-12-2", { ...privacy, chosen: "sv" });
  assert.deepEqual(seen.led, []);
  assert.equal(seen.scrolledTo, "privacy-2026-12-2");
  assert.equal(seen.shown, "en");
  assert.equal(seen.stored, "sv");
});

test("any other link stays where it is, in the tab's language", () => {
  for (const hash of [
    "",
    "#",
    "#privacy-2026-12",
    "#privacy-2026-12-1%20privacy-2026-11-2",
    "#PRIVACY-2026-12-1",
    "#terms-2026-09-draft-1",
    "#//elsewhere.example",
    "#%E0%A4%A",
  ]) {
    const { seen } = open(hash, { ...privacy, chosen: "sv" });
    assert.deepEqual(seen.led, [], hash);
    assert.equal(seen.shown, "sv", hash);
  }
});

test("a page that names no earlier version, as the page of them, leads nowhere", () => {
  const { seen } = open("#privacy-2026-12-1", { anchors: {} });
  assert.deepEqual(seen.led, []);
  assert.equal(seen.shown, "fi");
});
