/**
 * What in the look's style sheet keeps a page from being dragged sideways.
 *
 * The strokes beside a headline hang past its last word (src/styles/si.css),
 * so on a narrow window they reach past its edge, and the look cuts off what
 * leaves the window: `overflow-x: clip` on the body. A browser gives the
 * body's overflow to the window when the root says nothing of its own. Safari
 * on an iPhone then lets the page be dragged across to what was cut, by as
 * much as the strokes stick out. With the same clip on the root, the body's
 * stays with the body, and nothing is left to drag to.
 *
 * So a style sheet that draws the look says `overflow-x: clip` for `html.si`
 * and for `html.si body`, each in a rule of its own standing, not inside a
 * condition. Only that axis: `overflow: clip` would cut the page off below
 * the window too.
 *
 * Run by scripts/check-site.ts over every style sheet of a build.
 */
export function sidewaysProblems(css: string): string[] {
  const rules = standingRules(css);
  const drawsTheLook = rules.some(({ selectors }) =>
    selectors.some((selector) => selector.startsWith("html.si")),
  );
  if (!drawsTheLook) return [];
  const problems: string[] = [];
  for (const who of ["html.si", "html.si body"]) {
    const clips = rules.some(
      ({ selectors, body }) =>
        selectors.includes(who) &&
        /(?:^|;)\s*overflow-x\s*:\s*clip\s*(?:!\s*important\s*)?(?:;|$)/i.test(body),
    );
    if (!clips) {
      problems.push(
        `${who} does not say overflow-x: clip in a rule of its own; without it on both, Safari on an iPhone lets a page be dragged sideways to what hangs past the window`,
      );
    }
  }
  return problems;
}

/** The rules that hold whatever the window is: those inside no other block. */
function standingRules(css: string): { selectors: string[]; body: string }[] {
  // Comments, strings and addresses can hold any braces: what is left is rules.
  const text = css.replace(
    /\/\*[\s\S]*?\*\/|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|url\([^)]*\)/gi,
    " ",
  );
  const rules: { selectors: string[]; body: string }[] = [];
  let depth = 0;
  let start = 0;
  let open = 0;
  for (let at = 0; at < text.length; at++) {
    if (text[at] === "{") {
      if (depth === 0) open = at;
      depth++;
    } else if (text[at] === "}") {
      if (depth === 0) {
        // A brace that closes nothing: the next rule starts after it.
        start = at + 1;
        continue;
      }
      depth--;
      if (depth > 0) continue;
      // An @import or @charset before a rule ends at its semicolon. An at-rule
      // with a block stays in the list under its own name, which is nobody's.
      const prelude = text.slice(start, open);
      rules.push({
        selectors: prelude
          .slice(prelude.lastIndexOf(";") + 1)
          .split(",")
          .map((selector) => selector.trim().replace(/\s+/g, " ")),
        body: text.slice(open + 1, at),
      });
      start = at + 1;
    }
  }
  return rules;
}
