#!/usr/bin/env node
// Technischer QA-Check für alle HTML-Seiten unter public/. Keine Abhängigkeiten.
//
//   node scripts/check.mjs        # Exit 1 bei Fehlern, Warnungen brechen nicht ab
//   node scripts/check.mjs --strict  # auch Warnungen führen zu Exit 1
//
// Prüft pro Seite: Title + Meta-Description (vorhanden, eindeutig), genau ein <h1>,
// Canonical (vorhanden, passt zur Clean-URL der Datei), og:url = Canonical, JSON-LD
// (parsebar, @id-Verweise auflösbar, Business-Entität überall identisch), interne Links und
// Sprungmarken, Bilder (width/height/alt, srcset-Dateien vorhanden, nur ein fetchpriority=high),
// Partials vorhanden, CSS/JS versioniert, Sitemap-Abdeckung (lastmod = dateModified, keine
// priority/changefreq), llms.txt-Links, kein "www.gloriafitness" in public/.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { htmlFiles } from './build.mjs';

// Kanonische Origin (Coordinator-Entscheidung D18: Apex). www leitet live per 301 hierher um.
const ORIGIN = 'https://gloriafitness.at';
const REQUIRED_PARTIALS = ['head', 'schema-site', 'header', 'footer', 'consent'];
const BUSINESS_ID = `${ORIGIN}/#business`;

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = process.env.GF_PUBLIC ? path.resolve(process.env.GF_PUBLIC) : path.join(ROOT, 'public'); // GF_PUBLIC nur für Tests
const strict = process.argv.includes('--strict');

const errors = [], warnings = [];
const err = (f, m) => errors.push(`${f}: ${m}`);
const warn = (f, m) => warnings.push(`${f}: ${m}`);

const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const attrs = tag => {
  const o = {};
  for (const m of tag.matchAll(/([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
    if (m.index === 0) continue; // Tag-Name
    o[m[1].toLowerCase()] = decode(m[2] ?? m[3] ?? m[4] ?? '');
  }
  return o;
};
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'gi'))].map(m => attrs(m[0]));

// Datei → Clean-URL (so wie Firebase mit cleanUrls + trailingSlash:false ausliefert)
const relOf = f => path.relative(PUB, f).split(path.sep).join('/');
function urlPathOf(rel) {
  if (rel === 'index.html') return '/';
  return '/' + rel.replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '');
}
// URL-Pfad → Datei (oder null)
function fileFor(p) {
  p = decodeURIComponent(p);
  if (p === '/' || p === '') return 'index.html';
  const clean = p.replace(/^\//, '');
  for (const c of [clean, `${clean}.html`, `${clean}/index.html`]) {
    const abs = path.join(PUB, c);
    if (fs.existsSync(abs) && fs.statSync(abs).isFile()) return c;
  }
  return null;
}

const files = htmlFiles(PUB);
const pages = new Map(); // rel → info
for (const f of files) {
  const rel = relOf(f);
  const raw = fs.readFileSync(f, 'utf8');
  const html = raw.replace(/<!--(?!\/?partial:)[\s\S]*?-->/g, '');
  const body = html.replace(/<script\b[\s\S]*?<\/script>/gi, '');
  const ids = new Set([...body.matchAll(/\sid\s*=\s*"([^"]+)"/g)].map(m => m[1]));
  const metas = tags(html, 'meta');
  const links = tags(html, 'link');
  pages.set(rel, {
    rel, raw, html, body, ids,
    url: urlPathOf(rel),
    title: (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1]?.trim(),
    desc: metas.find(m => m.name === 'description')?.content?.trim(),
    robots: metas.find(m => m.name === 'robots')?.content || '',
    ogUrl: metas.find(m => m.property === 'og:url')?.content,
    canonical: links.filter(l => l.rel === 'canonical'),
  });
}

// Sitemap
const sitemapXml = fs.readFileSync(path.join(PUB, 'sitemap.xml'), 'utf8');
const sitemapUrls = [...sitemapXml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map(m => m[1]);
const sitemapSet = new Set(sitemapUrls);
const lastmods = new Map([...sitemapXml.matchAll(/<url>\s*<loc>\s*([^<\s]+)\s*<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?/g)].map(m => [m[1], m[2]]));
if (/<(priority|changefreq)>/.test(sitemapXml)) err('sitemap.xml', '<priority>/<changefreq> entfernen (guidelines-seo-geo §4.2)');
for (const [u, lm] of lastmods) if (!lm || !/^\d{4}-\d{2}-\d{2}$/.test(lm)) err('sitemap.xml', `<lastmod> fehlt oder nicht YYYY-MM-DD: ${u}`);

// Kanonischer Host ist die Apex-Domain (D18): "www.gloriafitness" darf nirgends in public/ vorkommen.
(function scan(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) scan(p);
    else if (/\.(html|xml|txt|json|webmanifest|js|css)$/.test(e.name) && fs.readFileSync(p, 'utf8').includes('www.gloriafitness')) err(relOf(p), '"www.gloriafitness" gefunden, kanonisch ist https://gloriafitness.at');
  }
})(PUB);
for (const u of sitemapUrls) {
  if (!u.startsWith(ORIGIN + '/')) { err('sitemap.xml', `fremde Origin: ${u}`); continue; }
  const f = fileFor(new URL(u).pathname);
  if (!f) err('sitemap.xml', `URL ohne Datei: ${u}`);
  else if (pages.get(f)?.robots.includes('noindex')) err('sitemap.xml', `noindex-Seite in der Sitemap: ${u}`);
}
if (sitemapUrls.length !== sitemapSet.size) err('sitemap.xml', 'doppelte <loc>-Einträge');

const seenTitle = new Map(), seenDesc = new Map();
let businessRef = null, businessRefFile = null;

for (const p of pages.values()) {
  const { rel, html, body, ids } = p;
  const indexable = !p.robots.includes('noindex');
  const expected = ORIGIN + p.url;

  // Title / Description
  if (!p.title) err(rel, 'kein <title>');
  else if (seenTitle.has(p.title)) err(rel, `Title doppelt (auch in ${seenTitle.get(p.title)})`);
  else seenTitle.set(p.title, rel);
  if (!p.desc) err(rel, 'keine meta description');
  else if (seenDesc.has(p.desc)) err(rel, `Meta-Description doppelt (auch in ${seenDesc.get(p.desc)})`);
  else seenDesc.set(p.desc, rel);
  if (p.title && p.title.length > 60) warn(rel, `Title ${p.title.length} Zeichen (>60, _templates §4)`);
  if (p.desc && (p.desc.length < 140 || p.desc.length > 155)) warn(rel, `Meta-Description ${p.desc.length} Zeichen (Ziel 140–155)`);

  // H1
  const h1 = (body.match(/<h1\b/gi) || []).length;
  if (h1 !== 1) err(rel, `${h1}× <h1> (erwartet genau 1)`);

  // Canonical
  if (indexable) {
    if (p.canonical.length !== 1) err(rel, `${p.canonical.length}× rel=canonical (erwartet 1)`);
    else if (p.canonical[0].href !== expected) err(rel, `Canonical ${p.canonical[0].href} ≠ ${expected}`);
    if (p.ogUrl !== expected) err(rel, `og:url ${p.ogUrl || '(fehlt)'} ≠ ${expected}`);
  } else if (p.canonical.length || p.ogUrl) warn(rel, 'noindex-Seite mit Canonical/og:url (SEO §4.9: weglassen)');
  if (/hreflang=/.test(html)) err(rel, 'hreflang-Tags entfernen (SEO §4.1, einsprachige Seite)');
  for (const [re, label, max, min] of [[/id="main"/g, '#main', 1, 1], [/class="skip"/g, '.skip', 1, 1], [/id="calendly-embed"/g, '#calendly-embed', 1, 0]]) {
    const n = (body.match(re) || []).length;
    if (n > max || n < min) err(rel, `${n}× ${label} (erwartet ${min === max ? max : `${min}–${max}`})`);
  }
  if (rel.startsWith('ratgeber') && /id="calendly-embed"/.test(body)) err(rel, 'kein Calendly auf dem Ratgeber (D11)');

  // Sitemap
  if (indexable && !sitemapSet.has(expected)) err(rel, `fehlt in sitemap.xml (${expected})`);
  const lm = lastmods.get(expected);
  if (lm) p.lastmod = lm;

  // Partials
  for (const name of REQUIRED_PARTIALS) {
    if (!p.raw.includes(`<!--partial:${name}-->`)) err(rel, `Partial "${name}" fehlt`);
  }

  // CSS/JS versioniert
  for (const m of html.matchAll(/(?:href|src)="(\/(?:css|js)\/[^"]+)"/g)) {
    if (!/\?v=[0-9a-f]+$/.test(m[1])) err(rel, `Asset ohne ?v=-Version: ${m[1]} (npm run build)`);
  }

  // JSON-LD
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)].map(m => m[1]);
  if (blocks.length === 0) err(rel, 'kein JSON-LD');
  const nodes = [], refs = [];
  const walk = (v, top) => {
    if (Array.isArray(v)) return v.forEach(x => walk(x, top));
    if (v && typeof v === 'object') {
      const keys = Object.keys(v);
      if (v['@id'] && keys.length === 1) refs.push(v['@id']);
      else if (v['@id']) nodes.push(v);
      for (const k of keys) if (k !== '@id') walk(v[k], false);
    }
  };
  for (const b of blocks) {
    try { walk(JSON.parse(b), true); } catch (e) { err(rel, `JSON-LD ungültig: ${e.message}`); }
  }
  const nodeIds = new Set(nodes.map(n => n['@id']));
  // Verweise auf Knoten dieser Seite oder der globalen Entitäten müssen auflösen (Verweise auf andere Seiten, z. B. Hub, nicht)
  for (const r of new Set(refs)) if ((r.startsWith(expected + '#') || r.startsWith(ORIGIN + '/#')) && !nodeIds.has(r)) err(rel, `JSON-LD @id-Verweis ohne Knoten: ${r}`);
  const wp = nodes.find(n => n['@id'] === `${expected}#webpage`);
  if (indexable && !wp) err(rel, `WebPage-Knoten ${expected}#webpage fehlt`);
  if (p.lastmod && wp) {
    const dm = String(wp.dateModified || '').slice(0, 10);
    if (!dm) err(rel, `WebPage ohne dateModified (Sitemap-lastmod ${p.lastmod})`);
    else if (dm !== p.lastmod) err(rel, `dateModified ${dm} ≠ Sitemap-lastmod ${p.lastmod}`);
  }
  const biz = nodes.find(n => n['@id'] === BUSINESS_ID && n.name && n.address);
  if (!biz) err(rel, `Business-Entität ${BUSINESS_ID} fehlt`);
  else {
    const s = JSON.stringify(biz);
    if (businessRef === null) { businessRef = s; businessRefFile = rel; }
    else if (s !== businessRef) err(rel, `Business-Entität weicht von ${businessRefFile} ab`);
  }

  // Bilder
  let high = 0;
  for (const img of tags(body, 'img')) {
    const what = img.src || '(ohne src)';
    if (!img.width || !img.height) err(rel, `<img> ohne width/height: ${what}`);
    if (!('alt' in img)) err(rel, `<img> ohne alt: ${what}`);
    if (img.fetchpriority === 'high') { high++; if (img.loading === 'lazy') err(rel, `fetchpriority=high + loading=lazy: ${what}`); }
    if (img.src && img.src.startsWith('/') && !fileFor(img.src)) err(rel, `Bild fehlt: ${img.src}`);
  }
  if (high > 1) err(rel, `${high} Bilder mit fetchpriority=high (max. 1)`);
  for (const src of tags(body, 'source')) {
    for (const part of (src.srcset || '').split(',')) {
      const u = part.trim().split(/\s+/)[0];
      if (u && u.startsWith('/') && !fileFor(u)) err(rel, `srcset-Datei fehlt: ${u}`);
    }
    if (src.srcset && !src.sizes) warn(rel, `<source> mit srcset ohne sizes`);
  }

  // Interne Links + Sprungmarken
  for (const a of [...tags(body, 'a'), ...tags(html, 'link').filter(l => ['icon', 'apple-touch-icon', 'manifest', 'stylesheet'].includes(l.rel))]) {
    const href = a.href;
    if (href === undefined) continue;
    if (href === '#' || /^(mailto:|tel:|https?:|\/\/|javascript:)/i.test(href)) {
      if (href.startsWith(ORIGIN)) warn(rel, `absoluter Link auf eigene Domain, besser relativ: ${href}`);
      continue;
    }
    const u = new URL(href, ORIGIN + p.url);
    const target = u.pathname === new URL(ORIGIN + p.url).pathname && href.startsWith('#') ? rel : fileFor(u.pathname);
    if (!target) { err(rel, `Link ins Leere: ${href}`); continue; }
    if (/\.html$/.test(u.pathname)) warn(rel, `Link mit .html (Clean-URL verwenden): ${href}`);
    if (u.pathname.length > 1 && u.pathname.endsWith('/')) warn(rel, `Link mit Slash am Ende: ${href}`);
    if (u.hash && u.hash.length > 1 && target.endsWith('.html')) {
      const id = decodeURIComponent(u.hash.slice(1));
      if (!pages.get(target)?.ids.has(id)) err(rel, `Sprungmarke fehlt: ${href} (#${id} nicht in ${target})`);
    }
  }

  // Platzhalter dürfen nicht live gehen
  // Deploy-Gate (timeline §1.3, SEO §4.10): kein Platzhalter darf live gehen, auch nicht im JSON-LD
  const ph = html.match(/\[(PLACEHOLDER|VERIFY|QUELLE|SCS-STANDORT)[^\]]*\]/g);
  if (ph) err(rel, `Platzhalter im HTML: ${[...new Set(ph)].join(', ')}`);
  if (/\{\{[A-Za-z]/.test(html)) err(rel, 'unersetzter {{…}}-Platzhalter aus einer Vorlage');
}

// llms.txt: alle eigenen Links müssen existieren
const llmsPath = path.join(PUB, 'llms.txt');
if (fs.existsSync(llmsPath)) {
  for (const m of fs.readFileSync(llmsPath, 'utf8').matchAll(/https?:\/\/[^\s)\]]+/g)) {
    const u = new URL(m[0]);
    if (u.origin === ORIGIN && !fileFor(u.pathname)) err('llms.txt', `Link ins Leere: ${m[0]}`);
  }
}

for (const w of warnings) console.log(`⚠ ${w}`);
for (const e of errors) console.log(`✗ ${e}`);
console.log(`\n${pages.size} Seiten geprüft · ${errors.length} Fehler · ${warnings.length} Warnungen`);
if (errors.length || (strict && warnings.length)) process.exitCode = 1;
