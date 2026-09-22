import sharp from "sharp";
import { mkdirSync } from "node:fs";

mkdirSync("public/logo", { recursive: true });

const SRC = "Logo.jpeg";
// Wordmark occupies roughly the central third of the mockup.
// Source measured via sharp metadata: 1125 x 608 px.
const CROP = { left: 316, top: 234, width: 470, height: 163 };

const base = sharp(SRC).extract(CROP);
const { data, info } = await base
  .clone()
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

// Luminance key: cream paper -> transparent, dark ink -> opaque.
const LIGHT = 205; // above this is background
const DARK = 120;  // below this is solid ink
for (let i = 0; i < data.length; i += info.channels) {
  const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
  let alpha;
  if (lum >= LIGHT) alpha = 0;
  else if (lum <= DARK) alpha = 255;
  else alpha = Math.round(((LIGHT - lum) / (LIGHT - DARK)) * 255);
  data[i + info.channels - 1] = alpha;
}

await sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } })
  .png()
  .toFile("public/logo/logo-full.png");

// Mark: the "CADAR" wordmark alone turned out illegible once shrunk to a 16px
// favicon (see public/logo/README.md). Re-cropped instead to just the letter
// "C" (measured bbox in source: x 332-408, y 250-332), which stays legible
// as a shape at favicon sizes.
const C_CROP = { left: 320, top: 236, width: 92, height: 110 };
const cBase = sharp(SRC).extract(C_CROP);
const { data: cData, info: cInfo } = await cBase
  .clone()
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

for (let i = 0; i < cData.length; i += cInfo.channels) {
  const lum = 0.299 * cData[i] + 0.587 * cData[i + 1] + 0.114 * cData[i + 2];
  let alpha;
  if (lum >= LIGHT) alpha = 0;
  else if (lum <= DARK) alpha = 255;
  else alpha = Math.round(((LIGHT - lum) / (LIGHT - DARK)) * 255);
  cData[i + cInfo.channels - 1] = alpha;
}

await sharp(cData, { raw: { width: cInfo.width, height: cInfo.height, channels: cInfo.channels } })
  .png()
  .toFile("public/logo/logo-mark.png");

console.log("wrote public/logo/logo-full.png and logo-mark.png", info.width, info.height, cInfo.width, cInfo.height);

// Light variant for dark fields (the midnight header/footer).
// Recolours every opaque pixel to the cream surface token, preserving the
// alpha matte, so the wordmark reads on navy without a second source file.
{
  const CREAM = [232, 220, 200]; // --color-surface-alt #E8DCC8
  const { data, info } = await sharp("public/logo/logo-full.png")
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  for (let i = 0; i < data.length; i += info.channels) {
    if (data[i + info.channels - 1] === 0) continue; // fully transparent
    data[i] = CREAM[0];
    data[i + 1] = CREAM[1];
    data[i + 2] = CREAM[2];
  }

  await sharp(data, {
    raw: { width: info.width, height: info.height, channels: info.channels },
  })
    .png()
    .toFile("public/logo/logo-on-dark.png");

  console.log("wrote public/logo/logo-on-dark.png");
}
