import sharp from "sharp";
import { Buffer } from "node:buffer";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
const manifest = [],
  root = "public/assets/";
const source = (n) => "design/masters/" + n + ".png";
async function emit(image, name, master, purpose, theme = "both") {
  mkdirSync(dirname(root + name), { recursive: true });
  const { width, height, size, format } = await image.toFile(root + name);
  const meta = await sharp(source(master)).metadata();
  manifest.push({
    name,
    purpose,
    source: "OpenAI ImageGen / " + master,
    original: [meta.width, meta.height],
    optimized: [width, height],
    bytes: size,
    format,
    theme,
    license: "Project-generated artwork, see asset-licenses.md",
    processing: "design/prepare.mjs",
  });
}
for (const n of ["hero", "mobile"]) {
  for (const w of n === "hero" ? [768, 1080, 1440, 1914] : [480, 768, 1080]) {
    const img = sharp(source(n)).resize(w);
    await emit(
      img.webp({ quality: 87 }),
      "banners/" + n + "-" + w + ".webp",
      n,
      "Homepage",
    );
    await emit(
      img.avif({ quality: 60, effort: 3 }),
      "banners/" + n + "-" + w + ".avif",
      n,
      "Homepage",
    );
  }
}
for (const size of [48, 112, 180, 192, 512]) {
  await emit(
    sharp(source("logo")).resize(size).png(),
    "brand/mark-" + size + ".png",
    "logo",
    "Proposed emblem / app icon",
  );
}
await emit(
  sharp(source("hero"))
    .resize(1200, 630, { position: "right" })
    .composite([
      {
        input: await sharp(source("logo")).resize(176).png().toBuffer(),
        left: 50,
        top: 55,
      },
    ])
    .jpeg({ quality: 90 }),
  "brand/share.jpg",
  "hero",
  "Social card with emblem",
);
const names =
  "bull bear candles exchange terminal growth rupees portfolio profit calculator options volatility shield education chip news ipo dividends time sip global analytics star search comparison".split(
    " ",
  );
const cuts = [0, 268, 513, 750, 984, 1254],
  cols = [0, 258, 500, 740, 997, 1254];
const icons = [];
for (const [i, name] of names.entries()) {
  const row = Math.floor(i / 5),
    col = i % 5;
  const input = await sharp(source("atlas"))
    .extract({
      left: cols[col],
      top: cuts[row],
      width: cols[col + 1] - cols[col],
      height: cuts[row + 1] - cuts[row],
    })
    .png()
    .toBuffer();
  const icon = await sharp(input)
    .trim({ threshold: 25 })
    .resize(192, 192, { fit: "contain", background: "#0000" })
    .png()
    .toBuffer();
  icons.push(icon);
  await emit(
    sharp(icon).webp({ quality: 92 }),
    "illustrations/" + name + ".webp",
    "atlas",
    name,
  );
}
const banners = {
  dashboard: 2,
  explorer: 23,
  practice: 4,
  options: 10,
  funds: 19,
  etf: 20,
  ipo: 16,
  holdings: 7,
  finance: 9,
  brokers: 24,
  academy: 13,
  news: 15,
  risk: 12,
  faq: 14,
  planning: 18,
  journal: 15,
  dictionary: 13,
  about: 12,
};
for (const [name, id] of Object.entries(banners)) {
  for (const light of [false, true]) {
    const theme = light ? "light" : "dark";
    const bg = await sharp(source("hero"))
      .resize(640, 360)
      .blur(6)
      .modulate({ brightness: 0.65 })
      .png()
      .toBuffer();
    const layer = Buffer.from(
      '<svg width="640" height="360"><defs><linearGradient id="bg"><stop stop-color="' +
        (light ? "#e9f4f7" : "#071424") +
        '"/><stop offset="1" stop-color="' +
        (light ? "#c2e2df" : "#063534") +
        '" stop-opacity="' +
        (light ? ".79" : ".48") +
        '"/></linearGradient></defs><rect width="640" height="360" fill="url(#bg)"/></svg>',
    );
    await emit(
      sharp(bg)
        .composite([{ input: layer }, { input: icons[id], left: 390, top: 84 }])
        .webp({ quality: 88 }),
      "banners/" + theme + "/" + name + ".webp",
      "atlas",
      "Hero backdrop with " + names[id],
      theme,
    );
  }
}
writeFileSync("design/asset-manifest.json", JSON.stringify(manifest, null, 2));
await sharp({
  create: { width: 960, height: 960, channels: 4, background: "#10243a" },
})
  .composite(
    icons.map((input, i) => ({
      input,
      left: (i % 5) * 192,
      top: Math.floor(i / 5) * 192,
    })),
  )
  .png()
  .toFile("design/screenshots/icons.png");
