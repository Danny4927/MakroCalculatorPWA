// Erzeugt alle App-Icons aus public/assets/icons/logo.svg. Aufruf: npm run icons
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';

const dir = 'public/assets/icons/';
const mark = readFileSync(dir + 'logo.svg', 'utf8').match(/<g[\s\S]*<\/g>/)[0];

/** Kachel mit Logo. `radius` 0 füllt die Fläche ganz, das Betriebssystem rundet dann selbst ab. */
const tile = (radius, scale = 1) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="${radius}" fill="#005cbb" />
  <g transform="translate(256 256) scale(${scale}) translate(-256 -256)">
  ${mark}
  </g>
</svg>
`;
const rounded = tile(112);
const full = tile(0);
const maskable = tile(0, 0.82); // Android schneidet bis auf den mittleren Kreis (80 %) zu.
const small = tile(96, 1.25); // In Tab-Größe zählt jeder Pixel, daher weniger Rand.

const browser = await chromium.launch();
const page = await browser.newPage();

async function png(svg, size) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>body{margin:0}svg{display:block;width:100vw}</style>${svg}`);
  return page.screenshot({ omitBackground: true });
}

writeFileSync(dir + 'icon.svg', small);
for (const size of [72, 96, 128, 144, 192, 384, 512]) {
  writeFileSync(`${dir}icon-${size}x${size}.png`, await png(rounded, size));
}
for (const size of [192, 512]) {
  writeFileSync(`${dir}maskable-${size}x${size}.png`, await png(maskable, size));
}
for (const size of [152, 167]) {
  writeFileSync(`${dir}icon-${size}x${size}.png`, await png(full, size));
}
writeFileSync(dir + 'apple-touch-icon.png', await png(full, 180));

const sizes = [16, 32, 48];
const images = [];
for (const size of sizes) {
  images.push(await png(small, size));
}
writeFileSync(dir + 'favicon-16x16.png', images[0]);
writeFileSync(dir + 'favicon-32x32.png', images[1]);
await browser.close();

// ICO: Kopf (6 Byte), je Bild ein Eintrag (16 Byte), danach die PNG-Daten.
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
images.forEach((image, i) => {
  const entry = 6 + 16 * i;
  header.writeUInt8(sizes[i], entry);
  header.writeUInt8(sizes[i], entry + 1);
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(image.length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += image.length;
});
writeFileSync('public/favicon.ico', Buffer.concat([header, ...images]));
