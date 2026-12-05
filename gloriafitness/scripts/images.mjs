#!/usr/bin/env node
// Erzeugt responsive AVIF- und WebP-Varianten für alle Foto-JPEGs in public/img/.
// Die Original-JPEGs bleiben unverändert und dienen als <img src>-Fallback.
//
//   npm run images            # nur fehlende/veraltete Varianten erzeugen
//   npm run images -- --force # alles neu erzeugen
//   npm run images -- foto.jpg  # nur bestimmte Dateien
//   npm run images -- --icons   # nur die quadratischen App-Icons erzeugen
//
// Ausgabe: public/img/<name>-<breite>.avif|webp und scripts/images.json (Manifest mit
// Maßen und Breiten, wird von check.mjs genutzt). Für jedes Bild wird ein <picture>-Snippet
// ausgegeben, das man direkt ins HTML übernehmen kann.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

let sharp;
try {
  sharp = (await import('sharp')).default;
} catch {
  console.error('sharp fehlt. Einmalig im Ordner gloriafitness/ ausführen: npm install');
  process.exit(1);
}

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const IMG_DIR = path.join(ROOT, 'public', 'img');
const MANIFEST = path.join(ROOT, 'scripts', 'images.json');

// Zielbreiten. Es wird nie hochskaliert: ist das Original schmaler als 1200 px,
// wird stattdessen eine Variante in Originalbreite erzeugt.
const WIDTHS = [480, 800, 1200];
const AVIF = { quality: 52, effort: 6, chromaSubsampling: '4:2:0' };
const WEBP = { quality: 76, effort: 6, smartSubsample: true };
// Nur Fotos verarbeiten. Logo/Icons/OG-Bild sind PNG und bleiben, wie sie sind.
const SOURCE_RE = /\.(jpe?g)$/i;
// Generierte Dateien nicht erneut als Quelle verwenden.
const VARIANT_RE = /-\d+\.(avif|webp)$/i;

const args = process.argv.slice(2);
const force = args.includes('--force');
const only = args.filter(a => !a.startsWith('--'));

// Quadratische App-Icons (Manifest, apple-touch-icon). PLATZHALTER bis zum gestalteten Icon:
// die bestehende Bildmarke (192×102) zentriert auf --paper mit Rand. Für ein echtes Icon
// ICON_SRC auf eine große, quadratische Vorlage (≥ 512 px, PNG/SVG) zeigen lassen.
const ICON_SRC = path.join(IMG_DIR, 'icon-192.png');
const ICON_BG = '#fbfcfd'; // --paper
const ICON_CONTENT = 0.78; // Anteil der Kantenlänge, den die Marke maximal einnimmt
async function makeIcons() {
  for (const size of [192, 512]) {
    const out = path.join(IMG_DIR, `app-icon-${size}.png`);
    if (!force && fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(ICON_SRC).mtimeMs) continue;
    const inner = Math.round(size * ICON_CONTENT);
    const mark = await sharp(ICON_SRC).trim({ threshold: 10 })
      .resize({ width: inner, height: inner, fit: 'inside', kernel: 'lanczos3' }).png().toBuffer();
    await sharp({ create: { width: size, height: size, channels: 4, background: ICON_BG } })
      .composite([{ input: mark, gravity: 'center' }]).png({ compressionLevel: 9, palette: true }).toFile(out);
    console.log(`✓ ${path.basename(out)} (${size}×${size}, ${Math.round(fs.statSync(out).size / 1024)} KB)`);
  }
  // Schema-Logo (Google: quadratisch, ≥ 112 px), identisch mit dem 512er-Icon
  fs.copyFileSync(path.join(IMG_DIR, 'app-icon-512.png'), path.join(IMG_DIR, 'logo-square.png'));
}
await makeIcons();
if (args.includes('--icons')) process.exit(0);

const sources = fs.readdirSync(IMG_DIR)
  .filter(f => SOURCE_RE.test(f) && !VARIANT_RE.test(f))
  .filter(f => only.length === 0 || only.includes(f))
  .sort();

if (sources.length === 0) {
  console.log('Keine JPEGs gefunden in', path.relative(ROOT, IMG_DIR));
  process.exit(0);
}

const manifest = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : {};
let written = 0;

for (const file of sources) {
  const src = path.join(IMG_DIR, file);
  const base = file.replace(SOURCE_RE, '');
  const srcStat = fs.statSync(src);
  // autoOrient berücksichtigt EXIF-Drehung (z. B. Handyfotos im Hochformat).
  const meta = await sharp(src).metadata();
  const { width, height } = meta.autoOrient || meta;

  const widths = WIDTHS.filter(w => w < width);
  if (width <= WIDTHS[WIDTHS.length - 1]) widths.push(width);
  else widths.push(WIDTHS[WIDTHS.length - 1]);
  const uniq = [...new Set(widths)].sort((a, b) => a - b);

  if (width > 2400 || srcStat.size > 600 * 1024) {
    console.warn(`! ${file}: ${width}×${height}, ${Math.round(srcStat.size / 1024)} KB. ` +
      'Für den JPEG-Fallback bitte vorher auf max. 1600 px Breite / Qualität ~80 exportieren.');
  }

  const sizes = {};
  for (const w of uniq) {
    for (const [ext, opts] of [['avif', AVIF], ['webp', WEBP]]) {
      const out = path.join(IMG_DIR, `${base}-${w}.${ext}`);
      const fresh = fs.existsSync(out) && fs.statSync(out).mtimeMs >= srcStat.mtimeMs;
      if (!force && fresh) { sizes[`${w}.${ext}`] = fs.statSync(out).size; continue; }
      // keepIccProfile: Originale sind Display P3, so bleiben die Farben identisch zum JPEG.
      const pipeline = sharp(src).autoOrient().resize({ width: w, withoutEnlargement: true }).keepIccProfile();
      await (ext === 'avif' ? pipeline.avif(opts) : pipeline.webp(opts)).toFile(out);
      sizes[`${w}.${ext}`] = fs.statSync(out).size;
      written++;
    }
  }

  manifest[file] = { width, height, widths: uniq };
  const kb = Object.entries(sizes).map(([k, v]) => `${k} ${Math.round(v / 1024)}KB`).join(', ');
  console.log(`✓ ${file} (${width}×${height}, ${Math.round(srcStat.size / 1024)} KB) → ${kb}`);
  const set = ext => uniq.map(w => `/img/${base}-${w}.${ext} ${w}w`).join(', ');
  console.log(`  <picture><source type="image/avif" srcset="${set('avif')}" sizes="SIZES">` +
    `<source type="image/webp" srcset="${set('webp')}" sizes="SIZES">` +
    `<img src="/img/${file}" width="${width}" height="${height}" loading="lazy" decoding="async" alt="ALT"></picture>`);
}

// Einträge für gelöschte Quelldateien entfernen
for (const k of Object.keys(manifest)) if (!fs.existsSync(path.join(IMG_DIR, k))) delete manifest[k];
fs.writeFileSync(MANIFEST, JSON.stringify(Object.fromEntries(Object.entries(manifest).sort()), null, 2) + '\n');
console.log(`\n${written} Datei(en) geschrieben. Manifest: ${path.relative(ROOT, MANIFEST)}`);
