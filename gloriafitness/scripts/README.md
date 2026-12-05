# Build- und QA-Skripte

Liegen außerhalb von `public/` und werden nicht deployt. Node ≥ 18 reicht. Einmalig im Ordner `gloriafitness/` `npm install` ausführen (nur nötig für die Bildskripte, wegen `sharp`).

| Befehl | Was er macht |
|---|---|
| `npm run build` | Setzt die gemeinsamen Partials in alle Seiten ein und versioniert CSS/JS (`?v=<hash>`). |
| `npm run check` | Prüft, ob alle Seiten aktuell sind (`build --check`), danach den QA-Check (`check.mjs`). Exit 1 bei Fehlern. |
| `npm run images` | Erzeugt AVIF- und WebP-Varianten für neue oder geänderte Fotos (`-- --icons`: App-Icons + `logo-square.png`). |
| `node scripts/new-page.mjs <typ> </url>` | Neue Seite aus `scripts/templates/` (landing, pricing, location, hub, article) inkl. Sitemap-Eintrag. |

`firebase deploy` führt `build --check` und `check.mjs` als `predeploy` aus. Ein Deploy mit kaputten Links, fehlenden Partials oder ungültigem JSON-LD bricht deshalb ab.

## Partials (`build.mjs`)

Header, Footer, Consent-Banner samt Script-Tags, die gemeinsamen `<head>`-Zeilen und die seitenübergreifende JSON-LD-Entität (Business, Person, WebSite) stehen genau einmal in `scripts/partials/`:

```
partials/head.html         Icons, Manifest, Stylesheet, .js-Klasse
partials/schema-site.json  JSON-LD: #business, #gloria, #website (lesbar formatiert, wird minifiziert eingesetzt)
partials/header.html       Skip-Link + Navigation
partials/footer.html       Footer inkl. Adresse (NAP)
partials/consent.html      Consent-Dialog + main.js/analytics.js
```

In jeder Seite markieren Kommentare die Stelle:

```html
<!--partial:header-->
… wird bei jedem Build ersetzt, nicht von Hand bearbeiten …
<!--/partial:header-->
```

- Nur die Datei in `partials/` bearbeiten, dann `npm run build`. Das Ergebnis ist reines statisches HTML ohne Client-Includes und ohne Laufzeitkosten.
- `{{asset:/css/style.css}}` in einem Partial wird zu `/css/style.css?v=<inhalts-hash>`. Deshalb können CSS und JS ein Jahr gecacht werden (`immutable`). Nach jeder CSS- oder JS-Änderung `npm run build` ausführen, sonst schlägt `npm run check` fehl.
- Seitenspezifisches bleibt in der Seite: Title, Meta, Canonical, OG, das Seiten-JSON-LD (WebPage, Service, BreadcrumbList, FAQPage) und der Buchungsblock `#termin` (Überschrift variiert).
- Ein `.json`-Partial wird als `<script type="application/ld+json">` eingesetzt. Seiten-JSON-LD referenziert die Entitäten nur per `{"@id":"https://gloriafitness.at/#business"}`.

### Seitenabhängige Platzhalter in Partials

`{{termin}}` wird zu `#termin` (Seite hat `#calendly-embed`) oder `/#termin`. `<!--ifpage:/url-->A<!--else-->B<!--/ifpage-->` setzt A nur ein, wenn die Seite existiert: Nav- und Footer-Links erscheinen so automatisch, sobald eine Seite angelegt ist. `aria-current="page"` und `.is-current` setzt der Build. Details: `planning/seo-geo/dev-handover.md`.

### Neue Seite anlegen

1. Eine bestehende Themenseite kopieren, z. B. `public/rueckenschmerzen-training-wien.html` → `public/krafttraining-50plus-wien.html`. Verschachtelt geht genauso: `public/ratgeber/<slug>.html` wird als `/ratgeber/<slug>` ausgeliefert. Der Hub ist `public/ratgeber.html` oder `public/ratgeber/index.html`, beides wird als `/ratgeber` ausgeliefert.
2. Title, Description, Canonical, og:url, hreflang, Seiten-JSON-LD und Inhalt anpassen. Die Partial-Bereiche nicht anfassen.
3. URL in `public/sitemap.xml` eintragen, `<lastmod>` = `dateModified` im Seiten-JSON-LD (und bei Bedarf in `llms.txt`).
4. `npm run build && npm run check`.

Interne Links immer root-relativ und ohne `.html`/Slash am Ende schreiben: `/ratgeber/osteoporose-uebungen`.

## QA-Check (`check.mjs`)

Fehler (Exit 1): fehlender oder doppelter Title bzw. Meta-Description, nicht genau ein `<h1>`, fehlender oder falscher Canonical (muss der Clean-URL der Datei entsprechen), ungültiges JSON-LD, `@id`-Verweise ohne Knoten, eine Business-Entität, die zwischen Seiten abweicht, interne Links oder Sprungmarken ins Leere, `<img>` ohne width/height/alt, fehlende srcset-Dateien, mehr als ein `fetchpriority="high"`, fehlende Partials, unversioniertes CSS/JS, eine indexierbare Seite, die nicht in der Sitemap steht, Sitemap-URLs ohne Datei oder mit noindex, `<priority>`/`<changefreq>` in der Sitemap, `<lastmod>` ≠ `dateModified` des WebPage-Knotens (`<url>#webpage`), tote Links in `llms.txt`, „www.gloriafitness“ irgendwo in `public/` (kanonisch ist `https://gloriafitness.at`).

Warnungen: Title über 60 Zeichen, Description außerhalb von 140–155 Zeichen, Links mit `.html` oder Slash am Ende, noindex-Seiten mit Canonical. Mit `--strict` brechen auch Warnungen ab. Vor dem Go-live sollte `node scripts/check.mjs --strict` grün sein.

## Bilder (`images.mjs`)

Die Original-JPEGs in `public/img/` bleiben unverändert und dienen als `<img src>`-Fallback. Das Skript erzeugt daraus `<name>-480|800|1200.avif` und `.webp`. Es skaliert nie hoch: ist ein Original schmaler als 1200 px, entsteht stattdessen eine Variante in Originalbreite (z. B. `-1050`). EXIF-Drehung und das Display-P3-Farbprofil bleiben erhalten.

Neue Fotos vom Shooting:

1. Als JPEG exportieren, lange Kante max. 1600 px, Qualität ~80, sRGB oder P3. Sprechender Dateiname in Kleinbuchstaben, z. B. `gloria-kniebeuge-frau.jpg`.
2. **Neuer Dateiname statt Überschreiben.** Bilder werden ein Jahr gecacht, ein überschriebenes Foto sähen Wiederkehrende sonst lange nicht.
3. In `public/img/` legen und `npm run images` ausführen (`-- --force` erzeugt alles neu, `-- datei.jpg` nur eine Datei).
4. Das ausgegebene `<picture>`-Snippet übernehmen, `sizes` und `alt` ausfüllen. Breite/Höhe stehen auch in `scripts/images.json`.

Markup-Regeln: Nur das LCP-Bild (das erste große Bild oben) bekommt `fetchpriority="high"` und **kein** `loading="lazy"`. Alle anderen bekommen `loading="lazy" decoding="async"`. `width`/`height` immer mit den Originalmaßen angeben, sonst springt das Layout (CLS). `picture{display:block}` steht im CSS, deshalb verhält sich `<picture>` im Layout wie das frühere `<img>`.

Beispiele für `sizes`, passend zum bestehenden CSS:

| Komponente | sizes |
|---|---|
| `.hero-photo` | `(min-width: 1244px) 527px, (min-width: 1000px) calc(47.5vw - 64px), (min-width: 700px) calc(100vw - 64px), calc(100vw - 40px)` |
| `.about-photo` | `(min-width: 1100px) 420px, (min-width: 1000px) 380px, (min-width: 460px) 420px, calc(100vw - 40px)` |
| `.studio-photos` (2 Spalten) | `(min-width: 1244px) 274px, (min-width: 1000px) calc(25vw - 37px), (min-width: 700px) calc(50vw - 38px), calc(50vw - 26px)` |
| Bild in `.prose` (max. 720 px) | `(min-width: 784px) 720px, calc(100vw - 40px)` |
