/**
 * The site once more in each palette of src/lib/palettes.ts, under /a/ to
 * /e/ (docs/decisions.md, 76 and 77). `pnpm build` runs it after the site is
 * built: each copy is built apart and only what differs from the site is put
 * into dist/, its pages with their links kept inside the copy, its style sheets
 * and its drawings. Scripts, fonts and the rest are the site's own files, and
 * nothing of the site itself is touched.
 */
import { execFileSync } from "node:child_process";
import {
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { redraw } from "../src/lib/palette-art.ts";
import {
  COPIES,
  type Copy,
  linksInside,
  PALETTES,
  paletteProperties,
} from "../src/lib/palettes.ts";

const root = join(import.meta.dirname, "..");
const read = (...path: string[]) => readFileSync(join(root, ...path), "utf8");

/** Every file of a folder, as its path in it. */
const filesOf = (folder: string) =>
  readdirSync(folder, { recursive: true, encoding: "utf8" }).filter((name) => /\.\w+$/.test(name));

function build(copy: Copy) {
  const made = join(root, "node_modules", ".cache", "palettes", copy);
  const out = join(root, "dist", copy);
  rmSync(made, { recursive: true, force: true });
  execFileSync(join(root, "node_modules", ".bin", "astro"), ["build", "--outDir", made], {
    cwd: root,
    env: { ...process.env, PALETTE: copy, ASTRO_TELEMETRY_DISABLED: "1" },
    stdio: ["ignore", "ignore", "inherit"],
  });

  // The drawings are files with colours of their own; a photo is the copy's
  // where it has one (src/palette-art/), since its backdrop is part of it.
  mkdirSync(join(out, "si-art"), { recursive: true });
  for (const file of readdirSync(join(root, "public", "si-art"))) {
    const own = join(root, "src", "palette-art", copy, file);
    if (existsSync(own)) copyFileSync(own, join(out, "si-art", file));
    else if (file.endsWith(".svg")) {
      writeFileSync(
        join(out, "si-art", file),
        redraw(file, read("public", "si-art", file), PALETTES[copy]),
      );
    }
  }
  const drawnHere = (text: string) =>
    text.replace(/\/si-art\/([\w-]+\.\w+)/g, (whole, file: string) =>
      existsSync(join(out, "si-art", file)) ? `/${copy}${whole}` : whole,
    );

  cpSync(join(made, "_astro"), join(out, "_astro"), { recursive: true });
  for (const file of filesOf(join(out, "_astro")).filter((name) => name.endsWith(".css"))) {
    const sheet = join(out, "_astro", file);
    writeFileSync(sheet, drawnHere(readFileSync(sheet, "utf8")));
  }
  // Who asks for more contrast reads the copy as the site is read then.
  writeFileSync(
    join(out, "palette.css"),
    `@media not all and (prefers-contrast: more) {\n${paletteProperties(copy)}\n${drawnHere(read("src", "styles", "palette.css"))}}\n`,
  );

  for (const page of filesOf(made).filter((name) => name.endsWith("index.html"))) {
    const html = drawnHere(linksInside(readFileSync(join(made, page), "utf8"), copy));
    mkdirSync(dirname(join(out, page)), { recursive: true });
    writeFileSync(join(out, page), html.replaceAll('"/_astro/', `"/${copy}/_astro/`));
  }
  rmSync(made, { recursive: true, force: true });
}

for (const copy of COPIES) build(copy);
console.log(`the site once more in other colours: ${COPIES.map((copy) => `/${copy}/`).join(", ")}`);
