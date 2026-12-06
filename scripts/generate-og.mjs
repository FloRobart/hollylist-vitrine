// Generates the sharing image (Open Graph 1200×630) and every icon of the site from the logo.
// Usage: npm run og   (only needed again when the logo or the tagline changes)
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';

const projectRoot = new URL('../', import.meta.url);
const outputPath = (relativePath) => new URL(relativePath, projectRoot).pathname;

const logo = await readFile(new URL('src/assets/logo.png', projectRoot));
const logoBase64 = logo.toString('base64');

const BACKGROUND_COLOR = '#FFFAF8';
const INK_COLOR = '#231918';
const SOFT_INK_COLOR = '#55423F';
const BRAND_COLOR = '#721414';
const FONT_FAMILY = "'Fraunces', 'DejaVu Serif', Georgia, serif";
const TEXT_FONT_FAMILY = "'Nunito', 'DejaVu Sans', Arial, sans-serif";

/* ---- Open Graph image ---- */
const openGraphSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="berry-glow" cx="90%" cy="15%" r="60%">
      <stop offset="0" stop-color="#D1373B" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#D1373B" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="holly-glow" cx="75%" cy="95%" r="50%">
      <stop offset="0" stop-color="#1D5A3A" stop-opacity="0.2"/>
      <stop offset="1" stop-color="#1D5A3A" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="${BACKGROUND_COLOR}"/>
  <rect width="1200" height="630" fill="url(#berry-glow)"/>
  <rect width="1200" height="630" fill="url(#holly-glow)"/>

  <image href="data:image/png;base64,${logoBase64}" x="80" y="66" width="84" height="84"/>
  <text x="180" y="126" font-family="${FONT_FAMILY}" font-size="44" font-weight="700" fill="${INK_COLOR}">HollyList</text>

  <text font-family="${FONT_FAMILY}" font-weight="700" fill="${INK_COLOR}" font-size="72" letter-spacing="-1">
    <tspan x="80" y="275">Le bon cadeau,</tspan>
    <tspan x="80" y="362">au bon moment,</tspan>
    <tspan x="80" y="449" fill="${BRAND_COLOR}">sans rien oublier.</tspan>
  </text>

  <text x="80" y="545" font-family="${TEXT_FONT_FAMILY}" font-size="28" font-weight="600" fill="${SOFT_INK_COLOR}">
    Gratuit · Sans pub · Rappels 1 mois et 1 semaine avant
  </text>

  <g transform="translate(800 190)">
    <rect width="320" height="150" rx="24" fill="#FFFFFF" stroke="#F0DCD8"/>
    <image href="data:image/png;base64,${logoBase64}" x="22" y="22" width="36" height="36"/>
    <text x="70" y="47" font-family="${TEXT_FONT_FAMILY}" font-size="17" fill="#7F6B68">HollyList · rappel</text>
    <text x="22" y="92" font-family="${TEXT_FONT_FAMILY}" font-size="21" font-weight="800" fill="${INK_COLOR}">Anniversaire de Camille</text>
    <text x="22" y="122" font-family="${TEXT_FONT_FAMILY}" font-size="21" font-weight="800" fill="${INK_COLOR}">dans 1 semaine</text>
  </g>
</svg>`;

await sharp(Buffer.from(openGraphSvg)).png({ compressionLevel: 9 }).toFile(outputPath('public/og-image.png'));

/* ---- Icons: the logo is transparent, so each icon gets the background of the site ---- */

/**
 * Writes a square icon: the logo centered on a plain background.
 * @param {number} size Width and height of the icon, in pixels.
 * @param {number} logoRatio Share of the icon taken by the logo (the rest is padding).
 * @param {string} relativePath Output file, from the root of the project.
 */
async function writeIcon(size, logoRatio, relativePath) {
  const logoSize = Math.round(size * logoRatio);
  const offset = Math.round((size - logoSize) / 2);
  const resizedLogo = await sharp(logo).resize(logoSize, logoSize).toBuffer();

  await sharp({ create: { width: size, height: size, channels: 4, background: BACKGROUND_COLOR } })
    .composite([{ input: resizedLogo, top: offset, left: offset }])
    .png({ compressionLevel: 9 })
    .toFile(outputPath(relativePath));
}

await writeIcon(32, 0.94, 'public/icons/icon-32.png');
await writeIcon(192, 0.84, 'public/icons/icon-192.png');
await writeIcon(512, 0.84, 'public/icons/icon-512.png');
await writeIcon(180, 0.78, 'public/icons/apple-touch-icon.png');
/* Maskable: the logo must stay inside the safe zone, a centered circle of 80 % of the icon */
await writeIcon(512, 0.6, 'public/icons/icon-maskable-512.png');

console.log('og-image.png and icons generated.');
