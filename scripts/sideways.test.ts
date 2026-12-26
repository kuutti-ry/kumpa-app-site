import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { sidewaysProblems } from "./sideways.ts";

// What in the look's style sheet keeps a page from being dragged sideways
// (scripts/sideways.ts); scripts/check-site.ts reads every style sheet of a build with it.

const ROOT = /^html\.si does not say overflow-x: clip in a rule of its own/;
const BODY = /^html\.si body does not say overflow-x: clip in a rule of its own/;

test("the root and the body both clipping sideways is accepted, however a style sheet writes it", () => {
  for (const css of [
    "html.si{--ink:#000;overflow-x:clip}html.si body{background-image:none;overflow-x:clip}",
    "html.si {\n  overflow-x: clip;\n}\n\nhtml.si   body {\n  OVERFLOW-X : CLIP ;\n}",
    "html.si,html.si body{overflow-x:clip}",
    "html.si body{overflow-x:clip}.x{color:red}html.si{overflow-x:clip;color:blue}",
    "html.si{color:red}html.si{overflow-x:clip}html.si body{overflow-x:clip}",
    "html.si{overflow-x:clip!important}html.si body{overflow-x: clip ! important ;color:red}",
  ]) {
    assert.deepEqual(sidewaysProblems(css), [], css);
  }
});

test("a style sheet that does not draw the look is left alone", () => {
  for (const css of [
    "",
    '@font-face{font-family:"Saiga";src:url(/fonts/saiga/a.woff2)}',
    "html{font-size:100%}body{margin:0}",
    ".prose html.si{color:red}",
  ]) {
    assert.deepEqual(sidewaysProblems(css), [], css);
  }
});

test("the root without the clip is refused, and so is the body without it", () => {
  const root = sidewaysProblems("html.si{color:red}html.si body{overflow-x:clip}");
  assert.equal(root.length, 1);
  assert.match(root[0] ?? "", ROOT);

  const body = sidewaysProblems("html.si{overflow-x:clip}html.si body{background-image:none}");
  assert.equal(body.length, 1);
  assert.match(body[0] ?? "", BODY);

  const neither = sidewaysProblems("html.si h1{font-weight:900}");
  assert.equal(neither.length, 2);
  assert.match(neither[0] ?? "", ROOT);
  assert.match(neither[1] ?? "", BODY);
});

test("another value, another axis or the shorthand is no clip sideways", () => {
  for (const declaration of [
    "overflow-x:hidden",
    "overflow-x:auto",
    "overflow-x:visible",
    "overflow-y:clip",
    "overflow:clip",
    "overflow-x:clip-path",
    "--overflow-x:clip",
  ]) {
    const problems = sidewaysProblems(
      `html.si{${declaration}}html.si body{color:red;${declaration}}`,
    );
    assert.equal(problems.length, 2, declaration);
  }
});

test("a clip under a condition, on another element or only named is none", () => {
  for (const css of [
    "@media (max-width:40em){html.si{overflow-x:clip}html.si body{overflow-x:clip}}html.si h1{color:red}",
    "@supports (overflow:clip){html.si,html.si body{overflow-x:clip}}html.si h1{color:red}",
    "html.si main{overflow-x:clip}html.si body main{overflow-x:clip}",
    "html.si:not(.x){overflow-x:clip}html.si body.x{overflow-x:clip}",
    "/* html.si{overflow-x:clip} html.si body{overflow-x:clip} */html.si h1{color:red}",
    'html.si h1::after{content:"html.si{overflow-x:clip}html.si body{overflow-x:clip}"}',
    "html.si h1{color:red;html.si{overflow-x:clip}html.si body{overflow-x:clip}}",
  ]) {
    assert.equal(sidewaysProblems(css).length, 2, css);
  }
});

test("a clip nested in the root's rule is not the body's own", () => {
  const problems = sidewaysProblems("html.si{overflow-x:clip;body{overflow-x:clip}}");
  assert.equal(problems.length, 1);
  assert.match(problems[0] ?? "", BODY);
});

test("what stands before a rule does not hide it: a condition, an import, a stray brace", () => {
  for (const css of [
    "@media print{html.si{color:#000}}html.si{overflow-x:clip}html.si body{overflow-x:clip}",
    '@charset "utf-8";html.si{overflow-x:clip}html.si body{overflow-x:clip}',
    "@import url(/fonts/saiga.css);\n@layer a, b;\nhtml.si, html.si body { overflow-x: clip }",
    "}html.si{overflow-x:clip}html.si body{overflow-x:clip}",
  ]) {
    assert.deepEqual(sidewaysProblems(css), [], css);
  }
});

test("the look's own style sheet clips sideways on the root and on the body", () => {
  const css = readFileSync(join(import.meta.dirname, "..", "src", "styles", "si.css"), "utf8");
  assert.deepEqual(sidewaysProblems(css), []);
});
