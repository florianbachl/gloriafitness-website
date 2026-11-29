#!/usr/bin/env node
// Legt eine neue Seite aus einer Vorlage an (scripts/templates/<typ>.html).
//
//   node scripts/new-page.mjs landing  /krafttraining-50plus-wien
//   node scripts/new-page.mjs pricing  /personal-training-kosten-wien
//   node scripts/new-page.mjs location /personal-training-scs
//   node scripts/new-page.mjs hub      /ratgeber
//   node scripts/new-page.mjs article  /ratgeber/osteoporose-uebungen  [--date 2026-12-15]
//
// Ersetzt {{URL}} und {{DATE}}, setzt die Partials ein und trägt die URL in sitemap.xml ein.
// Alle [PLACEHOLDER: …]-Slots bleiben stehen: `npm run check` schlägt fehl, bis jeder Slot
// mit freigegebener Copy gefüllt oder samt Abschnitt gelöscht ist (Deploy-Gate).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { render } from './build.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ORIGIN = 'https://gloriafitness.at';
const [type, urlPath] = process.argv.slice(2).filter(a => !a.startsWith('--'));
const di = process.argv.indexOf('--date');
const date = di > 0 ? process.argv[di + 1] : new Date().toISOString().slice(0, 10);

const tpl = path.join(ROOT, 'scripts', 'templates', `${type}.html`);
if (!type || !urlPath || !fs.existsSync(tpl) || !/^\/[a-z0-9-]+(\/[a-z0-9-]+)?$/.test(urlPath)) {
  console.error('Aufruf: node scripts/new-page.mjs <landing|pricing|location|hub|article> </url-pfad> [--date YYYY-MM-DD]');
  process.exit(1);
}
const file = path.join(ROOT, 'public', `${urlPath.slice(1)}.html`);
if (fs.existsSync(file)) { console.error(`Existiert schon: ${path.relative(ROOT, file)}`); process.exit(1); }

const url = ORIGIN + urlPath;
let html = fs.readFileSync(tpl, 'utf8').replace(/\{\{URL\}\}/g, url).replace(/\{\{DATE\}\}/g, date);
fs.mkdirSync(path.dirname(file), { recursive: true });
fs.writeFileSync(file, html);
fs.writeFileSync(file, render(html, file));

const sm = path.join(ROOT, 'public', 'sitemap.xml');
let xml = fs.readFileSync(sm, 'utf8');
if (!xml.includes(`<loc>${url}</loc>`)) {
  xml = xml.replace('</urlset>', `<url><loc>${url}</loc><lastmod>${date}</lastmod></url>\n</urlset>`);
  fs.writeFileSync(sm, xml);
}
console.log(`✓ ${path.relative(ROOT, file)} angelegt (Vorlage ${type}), Sitemap ergänzt.
  Nächste Schritte: Slots füllen, dann "npm run build" (Nav/Footer zeigen die Seite jetzt überall an) und "npm run check".`);
