/**
 * Draws Dendra's ID badge (front, back) and the printed strap as images,
 * in the browser, with the site's own fonts. The Lanyard component maps
 * them onto the 3D card. Card proportions follow its portrait card (1.6 × 2.25).
 */

const W = 1024;
const H = 1440;

const INK = "#141716";
const PAPER = "#e9eae5";
const FOG = "#8b918d";
const EMERALD = "#3fcb8e";
const EMERALD_DEEP = "#0d6b4a";

export type BadgeContent = {
  name: string;
  photo: string;
  tag: string;
  rows: { label: string; value: string }[];
  year: string;
  backLine: string;
};

const fontVar = (name: string, fallback: string) => {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v || fallback;
};

const loadImage = (src: string) =>
  new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });

const roundRect = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
};

/** The "D" mark from components/Logo.tsx (24×24 viewBox). */
const LOGO_PATHS = ["M5 3h4v18H5z", "M11 3h2.5L20 9.5 16.8 12.7 11 6.9z", "M11 21h2.5L20 14.5l-3.2-3.2L11 17.1z"];

function barcode(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  // Deterministic stripes so the badge looks the same on every visit.
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  let cx = x;
  while (cx < x + w) {
    const bar = 2 + Math.floor(rand() * 6);
    const gap = 3 + Math.floor(rand() * 6);
    ctx.fillRect(cx, y, Math.min(bar, x + w - cx), h);
    cx += bar + gap;
  }
}

async function front(c: BadgeContent, display: string, sans: string) {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;

  // Card body: charcoal with a soft emerald glow
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#222724");
  bg.addColorStop(1, INK);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(W * 0.9, H * 0.95, 0, W * 0.9, H * 0.95, W * 0.9);
  glow.addColorStop(0, "rgba(63,203,142,0.22)");
  glow.addColorStop(1, "rgba(63,203,142,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Photo on emerald (top 150px stays clear for the clip slot)
  const px = 64, py = 150, pw = W - 128, ph = 790;
  ctx.save();
  roundRect(ctx, px, py, pw, ph, 52);
  ctx.clip();
  ctx.fillStyle = EMERALD;
  ctx.fillRect(px, py, pw, ph);
  const photo = await loadImage(c.photo);
  if (photo) {
    const size = 1180;
    // Centre on the face (≈ 56%, 42% of the cutout)
    ctx.drawImage(photo, px + pw / 2 - size * 0.56, py + ph * 0.42 - size * 0.42, size, size);
  }
  ctx.restore();

  // Tag pill
  ctx.font = `500 30px ${sans}`;
  const tagW = ctx.measureText(c.tag).width + 48;
  ctx.fillStyle = "rgba(20,23,22,0.55)";
  roundRect(ctx, px + pw - tagW - 28, py + 28, tagW, 56, 28);
  ctx.fill();
  ctx.fillStyle = PAPER;
  ctx.textBaseline = "middle";
  ctx.fillText(c.tag, px + pw - tagW - 4, py + 57);

  // Name
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = PAPER;
  ctx.font = `600 132px ${display}`;
  try {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "-5px";
  } catch {}
  ctx.fillText(c.name, 70, 1068);
  try {
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "0px";
  } catch {}

  // Rows
  c.rows.forEach((row, i) => {
    const y = 1142 + i * 54;
    ctx.font = `400 30px ${sans}`;
    ctx.fillStyle = FOG;
    ctx.fillText(row.label, 74, y);
    ctx.font = `500 34px ${sans}`;
    ctx.fillStyle = PAPER;
    ctx.fillText(row.value, 290, y);
  });

  // Barcode and year
  ctx.fillStyle = "rgba(233,234,229,0.75)";
  barcode(ctx, 74, 1300, 640, 70);
  ctx.font = `500 60px ${display}`;
  ctx.fillStyle = FOG;
  ctx.textAlign = "right";
  ctx.fillText(c.year, W - 70, 1368);
  ctx.textAlign = "left";

  return canvas.toDataURL("image/png");
}

function back(c: BadgeContent, display: string, sans: string) {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, EMERALD_DEEP);
  bg.addColorStop(1, EMERALD);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Fine dot grid
  ctx.fillStyle = "rgba(20,23,22,0.12)";
  for (let y = 180; y < H; y += 36) for (let x = 18; x < W; x += 36) ctx.fillRect(x, y, 3, 3);

  // Big logo mark
  ctx.save();
  const s = 22;
  ctx.translate(W / 2 - 12 * s, 470 - 12 * s);
  ctx.scale(s, s);
  ctx.fillStyle = INK;
  LOGO_PATHS.forEach((d) => ctx.fill(new Path2D(d)));
  ctx.restore();

  ctx.fillStyle = INK;
  ctx.textAlign = "center";
  ctx.font = `600 120px ${display}`;
  ctx.fillText(c.name, W / 2, 1010);
  ctx.font = `500 34px ${sans}`;
  ctx.fillStyle = "rgba(20,23,22,0.75)";
  ctx.fillText(c.backLine, W / 2, 1076);
  return canvas.toDataURL("image/png");
}

function strap(label: string, sans: string) {
  // Horizontal tile; the Lanyard turns it to run along the strap.
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 192;
  const ctx = canvas.getContext("2d")!;
  const bg = ctx.createLinearGradient(0, 0, 0, 192);
  bg.addColorStop(0, "#0a4d36");
  bg.addColorStop(0.5, "#11845c");
  bg.addColorStop(1, "#0a4d36");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1200, 192);
  ctx.fillStyle = "rgba(255,255,255,0.18)";
  ctx.fillRect(0, 14, 1200, 3);
  ctx.fillRect(0, 175, 1200, 3);
  ctx.fillStyle = "rgba(233,234,229,0.85)";
  ctx.font = `700 64px ${sans}`;
  ctx.textBaseline = "middle";
  for (let x = 40; x < 1200; x += 400) {
    ctx.fillText(label, x, 98);
    ctx.beginPath();
    ctx.arc(x + 330, 98, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  return canvas.toDataURL("image/png");
}

export async function makeBadgeImages(c: BadgeContent) {
  const display = fontVar("--font-bricolage", "system-ui, sans-serif");
  const sans = fontVar("--font-geist", "system-ui, sans-serif");
  try {
    await Promise.all([
      document.fonts.load(`600 132px ${display}`),
      document.fonts.load(`500 34px ${sans}`),
      document.fonts.load(`700 64px ${sans}`),
    ]);
  } catch {}
  return {
    front: await front(c, display, sans),
    back: back(c, display, sans),
    strap: strap(c.name.toUpperCase(), sans),
  };
}
