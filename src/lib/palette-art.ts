/**
 * The site's drawings in the colours of a palette (src/lib/palettes.ts). A
 * drawing is a file with colours of its own, which no style sheet reaches, so
 * each copy of the site has its own, made by scripts/build-palettes.ts.
 */
import type { Palette } from "./palettes.ts";

const INK = "#19083E";
const CREAM = "#FFF6F0";

const replaceLast = (text: string, from: string, to: string) => {
  const at = text.lastIndexOf(from);
  if (at === -1) throw new Error(`No ${from} to redraw`);
  return text.slice(0, at) + to + text.slice(at + from.length);
};

/** What a drawing's colours are for, before the colours every file shares. */
function drawn(file: string, svg: string, p: Palette): string {
  const dark = p.scheme === "dark";
  // Lines drawn straight on the page take the page's ink; on a fill, its dark.
  if (["corner.svg", "home-front.svg", "icon-picture.svg"].includes(file)) {
    return svg.replaceAll(INK, p.ink);
  }
  if (file.startsWith("step-")) return replaceLast(svg, INK, p.coral);
  if (file === "wave-lavender.svg") return svg.replaceAll("#D8AEFD", p.wave);
  if (file === "arrow.svg") return svg.replaceAll(CREAM, "#FFFFFF");
  if (file === "app-art.svg") {
    // The trail under the phone lies on the page; the phone shows the app in
    // the same palette, its like button as the screens draw it.
    const trailed = replaceLast(svg, INK, p.ink);
    const like = trailed
      .replace("#567EDB", p.like ?? (dark ? p.lime : p.coral))
      .replace(`stroke="${CREAM}" stroke-width="8.18"`, `stroke="${p.on}" stroke-width="8.18"`);
    if (!dark) return like;
    const screen = like.indexOf('<g clip-path="url(#si-phone-screen)">');
    const star = like.indexOf("#FF8C5B");
    const inside = like
      .slice(screen, star)
      .replaceAll(INK, "ink")
      .replaceAll(CREAM, p.card)
      .replaceAll("ink", p.ink);
    const frame = like.slice(0, screen).replaceAll(INK, p.line).replaceAll(CREAM, p.ground);
    return frame + inside + like.slice(star);
  }
  return svg;
}

/** One of the site's drawings (public/si-art/) in a palette's colours. */
export function redraw(file: string, svg: string, p: Palette): string {
  const { lime, lavender, sky, orange, coral, shape } = { ...p, ...p.art };
  const shared: Record<string, string> = {
    [INK]: p.on,
    // What is cream in a drawing is paper: the page's own on a light page.
    [CREAM]: p.scheme === "dark" ? p.ink : p.ground,
    "#E1FE22": lime,
    "#E4FE22": lime,
    "#804DFD": shape,
    "#A684CB": p.art?.bar ?? "#9c7fd1",
    "#D6ACFD": lavender,
    "#D8AEFD": lavender,
    "#D9AEFD": lavender,
    "#DDAFFD": lavender,
    "#ECD9FB": p.lavenderSoft,
    "#FF8469": p.coral,
    "#FF8C5B": p.coral,
    "#FF9A4B": orange,
    "#FF915D": orange,
    "#92D0F0": sky,
    "#8ECEEF": sky,
  };
  // A shape in coral may be calmer than the point colour; a stroke in it is that colour.
  let out = drawn(file, svg, p).replaceAll('fill="#FF8469"', `fill="${coral}"`);
  for (const [from, to] of Object.entries(shared)) out = out.replaceAll(from, to);
  return out;
}
