#!/usr/bin/env node
// Fügt gemeinsame Bausteine (Partials) in alle HTML-Seiten unter public/ ein.
// Keine Abhängigkeiten, kein Laufzeit-JS: Ergebnis ist reines statisches HTML.
//
//   node scripts/build.mjs          # Partials einsetzen (schreibt public/**/*.html)
//   node scripts/build.mjs --check  # nur prüfen, Exit 1 wenn eine Seite nicht aktuell ist
//
// Funktionsweise
// - In den Seiten markieren Kommentare den Bereich eines Partials:
//     <!--partial:header-->  ...wird ersetzt...  <!--/partial:header-->
// - Inhalt kommt aus scripts/partials/<name>.html oder <name>.json.
//   .json wird als JSON-LD (<script type="application/ld+json">, minifiziert) eingesetzt.
// - {{asset:/pfad}} in Partials wird zu /pfad?v=<inhalts-hash>. So können CSS/JS lange
//   gecacht werden und Änderungen kommen trotzdem sofort bei Besucher:innen an.
// - Seitenabhängige Platzhalter in Partials:
//     {{termin}}  → "#termin", wenn die Seite selbst den Buchungsblock (#calendly-embed) hat, sonst "/#termin"
//     <!--ifpage:/pfad-->A<!--else-->B<!--/ifpage-->  → A, wenn die Seite /pfad in public/ existiert, sonst B
//       (else optional, verschachtelbar). So erscheinen Nav-/Footer-Links automatisch, sobald die Seite
//       angelegt ist (Wellen, Gates), und es gibt nie Links ins Leere.
//     Links in header/footer auf die aktuelle Seite bekommen aria-current="page"; auf Trainingsseiten
//     bekommt der "Training"-Button die Klasse is-current.
// - Idempotent: mehrfach ausführen ändert nichts, solange Partials/Assets gleich bleiben.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(ROOT, 'public');
const PARTIALS = path.join(ROOT, 'scripts', 'partials');
const check = process.argv.includes('--check');

export function htmlFiles(dir = PUB) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.')) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...htmlFiles(p));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out.sort();
}

const hashes = new Map();
function assetUrl(url) {
  if (!hashes.has(url)) {
    const file = path.join(PUB, url);
    if (!fs.existsSync(file)) throw new Error(`Asset fehlt: ${url}`);
    hashes.set(url, crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex').slice(0, 10));
  }
  return `${url}?v=${hashes.get(url)}`;
}

function loadPartial(name) {
  const html = path.join(PARTIALS, `${name}.html`);
  const json = path.join(PARTIALS, `${name}.json`);
  let body;
  if (fs.existsSync(html)) body = fs.readFileSync(html, 'utf8').replace(/\s+$/, '');
  else if (fs.existsSync(json)) {
    const data = JSON.parse(fs.readFileSync(json, 'utf8')); // wirft bei ungültigem JSON
    body = `<script type="application/ld+json">${JSON.stringify(data).replace(/<\//g, '<\\/')}</script>`;
  } else throw new Error(`Partial fehlt: scripts/partials/${name}.html|json`);
  return body.replace(/\{\{asset:([^}]+)\}\}/g, (_, u) => assetUrl(u.trim()));
}

const cache = new Map();
const partial = name => (cache.has(name) ? cache.get(name) : cache.set(name, loadPartial(name)).get(name));
const MARKER = /<!--partial:([a-z0-9-]+)-->[\s\S]*?<!--\/partial:\1-->/g;
const IFPAGE = /<!--ifpage:([^>]+?)-->((?:(?!<!--ifpage:)[\s\S])*?)<!--\/ifpage-->\n?/;

// URL-Pfad (/x, /ratgeber/y) → existiert eine Seite dafür?
export function pageExists(urlPath) {
  if (urlPath === '/') return fs.existsSync(path.join(PUB, 'index.html'));
  const clean = urlPath.replace(/^\//, '');
  return fs.existsSync(path.join(PUB, `${clean}.html`)) || fs.existsSync(path.join(PUB, clean, 'index.html'));
}
export function urlPathOfFile(file) {
  const rel = path.relative(PUB, file).split(path.sep).join('/');
  if (rel === 'index.html') return '/';
  return '/' + rel.replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '');
}

function personalize(html, name, ctx) {
  html = html.replace(/\{\{termin\}\}/g, ctx.hasBooking ? '#termin' : '/#termin');
  let m;
  while ((m = IFPAGE.exec(html))) {
    const [yes, no = ''] = m[2].split('<!--else-->');
    const keep = pageExists(m[1].trim()) ? yes : no;
    html = html.slice(0, m.index) + keep + (m[0].endsWith('\n') && keep ? '\n' : '') + html.slice(m.index + m[0].length);
  }
  if (name === 'header' || name === 'footer') {
    html = html.replace(new RegExp(`<a href="${ctx.url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`, 'g'), `<a href="${ctx.url}" aria-current="page"`);
    const sub = html.match(/<ul class="nav-sub"[\s\S]*?<\/ul>/);
    if (sub && sub[0].includes(`href="${ctx.url}"`)) html = html.replace('class="nav-sub-btn"', 'class="nav-sub-btn is-current"');
  }
  return html;
}

export function render(src, file) {
  const outside = src.replace(MARKER, '');
  const ctx = { url: file ? urlPathOfFile(file) : '/', hasBooking: /id="calendly-embed"/.test(outside) };
  return src.replace(MARKER, (_, name) => `<!--partial:${name}-->\n${personalize(partial(name), name, ctx)}\n<!--/partial:${name}-->`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const stale = [];
  for (const file of htmlFiles()) {
    const src = fs.readFileSync(file, 'utf8');
    const open = (src.match(/<!--partial:[a-z0-9-]+-->/g) || []).length;
    const close = (src.match(/<!--\/partial:[a-z0-9-]+-->/g) || []).length;
    if (open !== close) { console.error(`✗ ${path.relative(ROOT, file)}: Partial-Marker unvollständig`); process.exitCode = 1; continue; }
    const out = render(src, file);
    if (out === src) continue;
    stale.push(path.relative(ROOT, file));
    if (!check) fs.writeFileSync(file, out);
  }
  if (check) {
    if (stale.length) {
      console.error(`✗ ${stale.length} Seite(n) nicht aktuell, bitte "npm run build" ausführen:\n  ` + stale.join('\n  '));
      process.exitCode = 1;
    } else console.log('✓ Alle Seiten sind aktuell (Partials und Asset-Versionen).');
  } else console.log(stale.length ? `✓ Aktualisiert:\n  ${stale.join('\n  ')}` : '✓ Nichts zu tun.');
}
