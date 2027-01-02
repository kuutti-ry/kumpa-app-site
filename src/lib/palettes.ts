/**
 * The whole site once more in other colours, to look at side by side (docs/
 * decisions.md, 76 and 77): /a/, light, /b/, dark, /c/, light in navy, blue,
 * cream and pink, and that palette calmer, as a light theme, /d/, and a dark
 * one, /e/. Every page, text and script is the site's own; only colours
 * differ. A colour is changed here and nowhere else: each copy's style sheet
 * and drawings are made from it (scripts/build-palettes.ts).
 */
export interface Palette {
  name: string;
  scheme: "light" | "dark";
  /** The page, and a card on it. */
  ground: string;
  card: string;
  /** Words on the page, quieter words, and outlines. */
  ink: string;
  quiet: string;
  line: string;
  hairline: string;
  /** The hard shadow under a card or a button. */
  drop: string;
  /** Words and lines on a bright fill (lime, coral, lavender, sky, orange). */
  on: string;
  link: string;
  /** The button that sends, and the same one pressed. */
  action: string;
  actionHover: string;
  lime: string;
  /** The point colour. */
  coral: string;
  /** The button to the app, and its words: read by everybody, however they see red and green. */
  way: string;
  onWay: string;
  /** Extras: one place each, never a main colour. */
  lavender: string;
  sky: string;
  orange: string;
  /** The same extras as a quiet surface under ordinary words. */
  lavenderSoft: string;
  skySoft: string;
  orangeSoft: string;
  /** The large shape behind the picture, and the footer's left wave. */
  shape: string;
  wave: string;
  /**
   * What a drawing has in place of a colour above, where a shape may be louder
   * than a ground for words, or calmer than the point colour.
   */
  art?: Partial<Record<"lime" | "lavender" | "sky" | "orange" | "coral" | "shape" | "bar", string>>;
  /** The like button on the drawn phone, where it is not what the scheme gives it. */
  like?: string;
}

export const COPIES = ["a", "b", "c", "d", "e"] as const;
export type Copy = (typeof COPIES)[number];

export const PALETTES: Record<Copy, Palette> = {
  a: {
    name: "A",
    scheme: "light",
    ground: "#fcf5ee",
    card: "#ffffff",
    ink: "#3d1e7d",
    quiet: "#655589",
    line: "#3d1e7d",
    hairline: "#d8cde6",
    drop: "#3d1e7d",
    on: "#3d1e7d",
    link: "#4a30b5",
    action: "#3d1e7d",
    actionHover: "#241050",
    lime: "#edf262",
    coral: "#ed8867",
    way: "#ed8867",
    onWay: "#241050",
    lavender: "#cf9bfa",
    sky: "#bfe6fa",
    orange: "#fc9331",
    lavenderSoft: "#efe2fb",
    skySoft: "#dcedf7",
    orangeSoft: "#fde3c8",
    shape: "#9c7fd1",
    wave: "#cf9bfa",
  },
  b: {
    name: "B",
    scheme: "dark",
    ground: "#221250",
    card: "#301e6a",
    ink: "#fcf5ee",
    quiet: "#cbbfe8",
    line: "#9c7fd1",
    hairline: "#4f3c93",
    drop: "#4a30b5",
    on: "#221250",
    link: "#cf9bfa",
    action: "#4a30b5",
    actionHover: "#221250",
    lime: "#e3f15c",
    coral: "#ff8469",
    way: "#ff8469",
    onWay: "#221250",
    lavender: "#cf9bfa",
    sky: "#bfe6fa",
    orange: "#fc9331",
    lavenderSoft: "#3d2a80",
    skySoft: "#2b3a78",
    orangeSoft: "#4a2a5c",
    shape: "#4a30b5",
    wave: "#4a30b5",
  },
  c: {
    name: "C",
    scheme: "light",
    ground: "#ffffff",
    card: "#ffffff",
    ink: "#0d0a26",
    quiet: "#5a5670",
    line: "#140d40",
    hairline: "#ddd6c0",
    drop: "#140d40",
    on: "#0d0a26",
    link: "#140d40",
    action: "#140d40",
    actionHover: "#0d0a26",
    lime: "#f2ead0",
    coral: "#f02283",
    way: "#c81068",
    onWay: "#ffffff",
    lavender: "#c9d8f5",
    sky: "#c9d8f5",
    orange: "#fbcfe4",
    lavenderSoft: "#e8effb",
    skySoft: "#e8effb",
    orangeSoft: "#fdeaf3",
    shape: "#4174d9",
    wave: "#4174d9",
    // Neither white nor navy is read on the blue in small print (4.4 and 4.1
    // to 1), so it is drawn with and never written on.
    art: { lavender: "#4174d9", orange: "#f02283", bar: "#8ba9e8" },
  },
  // D and E are one palette in a light theme and a dark one: beige, navy, and
  // pink for the point colour alone, so no large shape is pink.
  d: {
    name: "D",
    scheme: "light",
    ground: "#faf5e6",
    card: "#ffffff",
    ink: "#140d40",
    quiet: "#5a5670",
    line: "#140d40",
    hairline: "#ddd0a8",
    drop: "#140d40",
    on: "#140d40",
    link: "#2b5cbf",
    action: "#140d40",
    actionHover: "#2b5cbf",
    lime: "#f2ead0",
    coral: "#f02283",
    way: "#c81068",
    onWay: "#ffffff",
    lavender: "#c9d8f5",
    sky: "#c9d8f5",
    orange: "#e8dbb3",
    lavenderSoft: "#e4ecfa",
    skySoft: "#e4ecfa",
    orangeSoft: "#f2ead0",
    shape: "#4174d9",
    wave: "#4174d9",
    art: {
      lavender: "#4174d9",
      orange: "#c9d8f5",
      coral: "#c9d8f5",
      shape: "#140d40",
      bar: "#8ba9e8",
    },
  },
  e: {
    name: "E",
    scheme: "dark",
    ground: "#140d40",
    card: "#241b5e",
    ink: "#f2ead0",
    quiet: "#b9b4d6",
    line: "#7f9be6",
    hairline: "#3a3180",
    drop: "#2b5cbf",
    on: "#140d40",
    link: "#96bbfe",
    action: "#140d40",
    actionHover: "#2b5cbf",
    lime: "#f2ead0",
    coral: "#f02283",
    way: "#c81068",
    onWay: "#ffffff",
    lavender: "#c9d8f5",
    sky: "#c9d8f5",
    orange: "#e8dbb3",
    lavenderSoft: "#2c2370",
    skySoft: "#263a7a",
    orangeSoft: "#2c2370",
    shape: "#2b5cbf",
    wave: "#4174d9",
    art: {
      lavender: "#4174d9",
      orange: "#4174d9",
      coral: "#96bbfe",
      bar: "#8ba9e8",
    },
    like: "#f02283",
  },
};

/** The copy this build is of: PALETTE=a to e; none is the site itself. */
export function chosen(name = process.env.PALETTE): Copy | undefined {
  if (!name) return undefined;
  const copy = COPIES.find((one) => one === name);
  if (!copy) throw new Error(`PALETTE is one of ${COPIES.join(", ")}, not ${name}`);
  return copy;
}

/** The copy an address is of, if it is of one. */
export const copyOf = (address: string): Copy | undefined =>
  COPIES.find((copy) => address.startsWith(`/${copy}/`));

/**
 * A page's HTML with its links kept inside its copy. A page's address ends in
 * a slash and a file's does not, so files, anchors of the page itself and
 * other sites stay as they are.
 */
export function linksInside(html: string, copy: Copy): string {
  return html.replace(
    /(<a\b[^>]*?\shref=")(\/[^"]*)"/g,
    (whole, before: string, address: string) => {
      const [path = ""] = address.split(/[?#]/);
      if (!path.endsWith("/") || path.startsWith("//") || copyOf(path)) return whole;
      return `${before}/${copy}${address}"`;
    },
  );
}

/** "#rrggbb" as the channels global.css keeps its colours in: "259 77% 14%". */
export function channels(hex: string): string {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map(
    (at) => Number.parseInt(hex.slice(at, at + 2), 16) / 255,
  );
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const light = (max + min) / 2;
  const spread = max - min;
  if (spread === 0) return `0 0% ${(light * 100).toFixed(1)}%`;
  const saturation = spread / (1 - Math.abs(2 * light - 1));
  const turn =
    max === r
      ? ((g - b) / spread + 6) % 6
      : max === g
        ? (b - r) / spread + 2
        : (r - g) / spread + 4;
  return `${(turn * 60).toFixed(1)} ${(saturation * 100).toFixed(1)}% ${(light * 100).toFixed(1)}%`;
}

/** The contrast of two colours, as WCAG counts it: 1 to 21. */
export function contrast(one: string, two: string): number {
  const [high = 0, low = 0] = [one, two]
    .map((hex) => {
      const [r = 0, g = 0, b = 0] = [1, 3, 5].map((at) => {
        const value = Number.parseInt(hex.slice(at, at + 2), 16) / 255;
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    })
    .sort((a, b) => b - a);
  return (high + 0.05) / (low + 0.05);
}

/** The palette as the custom properties the site's style sheets read. */
export function paletteProperties(copy: Copy): string {
  const p = PALETTES[copy];
  const own = Object.entries(p).flatMap(([role, value]) =>
    typeof value === "string" && value.startsWith("#") ? [[`--p-${role}`, value]] : [],
  );
  const site = {
    "--si-ink": p.ink,
    "--si-cream": p.ground,
    "--si-lime": p.lime,
    "--si-lavender": p.lavender,
    "--si-lavender-soft": p.lavenderSoft,
    "--si-coral": p.coral,
    "--si-sky": p.sky,
    "--si-purple": p.action,
    "--background": channels(p.ground),
    "--foreground": channels(p.ink),
    "--card": channels(p.card),
    "--primary": channels(p.link),
    "--primary-foreground": channels(p.ground),
    "--muted": channels(p.lavenderSoft),
    "--muted-foreground": channels(p.quiet),
    "--border": channels(p.hairline),
    "--ring": channels(p.scheme === "dark" ? p.lime : p.link),
    "--dawn": channels(p.ground),
    "--sea": channels(p.ground),
    "--p-on-channels": channels(p.on),
  };
  const all = [...own, ...Object.entries(site)].map(([name, value]) => `  ${name}: ${value};`);
  return `html.si[data-palette] {\n  color-scheme: ${p.scheme};\n${all.join("\n")}\n}\n`;
}
