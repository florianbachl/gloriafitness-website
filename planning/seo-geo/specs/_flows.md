# User flows & CTA rules

Owner: UX/PM · v2 (2026-11-28; aligned with D7–D12 and `timeline.md` §4.3). Mobile is the primary design case (local service search is mostly mobile). The single conversion goal on every page is the **free 15‑min phone Kennenlerngespräch** via the Calendly embed (`#termin`). Phone and mail are fallbacks. Page codes follow `_ia.md` §6.

---

## 1. Main flows

### F1 Info search → Ratgeber → landing page → booking (largest volume)
`Google "übungen unterer rücken"` → **/ratgeber/uebungen-unterer-ruecken** → (reads the answer box, does 1–2 exercises) → contextual link or end CTA → **/rueckenschmerzen-training-wien#termin** → Calendly → booked.

| Step | What the user needs | Design answer |
|---|---|---|
| Land on article (mobile, cold) | Is this the answer? Can I trust it? | H1 + byline (Gloria, Sportwissenschafterin, date) + `.answer` box visible within the first screen (≤ 600 px from top). No CTA above the answer. |
| Scan | Find "my" exercise fast | TOC (NEW `.toc`) right after the answer; exercises numbered, with start/end photos |
| Safety | "Is this ok for me?" | short `.note` at top + full "Wann ärztlich abklären" note before the first sales link |
| Trust | Who wrote this? | author box (NEW `.author`) near the end, linking to `/#ueber-mich` |
| Convert (warm) | "I'd rather do this with someone" | inline soft CTA (`.intro-call`) after the exercise block → landing page; end CTA → landing `#termin` |
| Landing | Context + price + book | arrives at the `#termin` section (booking first). The page above gives context if they scroll up. |

Why the article doesn't embed Calendly itself: info-intent readers are rarely ready to book. Loading the Calendly script and iframe on 7 long pages hurts Lighthouse/LCP/TBT and sets third-party cookies on read-only visits. Routing through the matching landing page gives the reader price, local context and the trainer profile before the booking widget.

### F2 Price search → pricing page → booking
`Google "personal trainer wien kosten" / "was kostet ein personal trainer"` → **/personal-training-kosten-wien** → answer box (own prices + Wien range) → price cards → monthly examples → booking `#termin` on the same page.
- First screen on mobile: H1 + answer box with the concrete numbers (95 € / 850 € / 85 €). No photo above the answer, because price searchers want the numbers immediately.
- The cards' buttons go to `#termin` on the same page (no page change).
- Second path for undecided users: "Welches Angebot passt zu mir?" related tiles → the topic landing pages.

### F3 Local commercial search → Home → booking (D7)
`Google "personal trainerin wien" / Local Pack / GBP website click` → **/** → hero CTA → `#termin`.
- The GBP website link points to `/` (D7: no separate head-term page) with the UTM from timeline §5.1 (`utm_campaign=gbp`, and `gbp-termin#termin` for the appointment link). `main.js` already forwards UTMs into Calendly. ⚠ Those links use `www.`, and www currently 301s to the apex (`_ia.md` §2). That's harmless for users but should be aligned.
- The hero CTA goes straight to `#termin`. The secondary text link "Angebote & Preise" goes to `#angebote`.

### F4 Topic search → landing page → booking
`Google "krafttraining osteoporose wien" / "personal trainer wien frauen"` → landing page → hero CTA or mid CTA → `#termin` on the same page.
- Scroll path: hero (H1, intro, CTA, trust) → answer box → why/how → steps → prices → Gloria → FAQ → `#termin`.
- At every scroll depth there is a CTA within about 1.5 screens (see §3 frequency).

### F5 AI answer citation → landing (GEO)
`ChatGPT / Perplexity / Google AI Overview cites gloriafitness.at` → the user clicks the cited link, which is usually a **deep link to an article or landing page**, sometimes with a text fragment (`#:~:text=`).
- Every page must stand alone: the H1 and answer box restate who/what/where/price in plain facts, so a visitor arriving mid-funnel understands the offer without the homepage.
- The answer box and FAQ answers must be self-contained (no "wie oben erwähnt"). AI tools quote them verbatim.
- Facts must be identical across pages, `llms.txt` and schema (price, address, qualifications). One wording source: BRIEF §2.
- AI visitors often land on the pricing page or an FAQ answer. Both carry an inline CTA within one screen of the FAQ block.

### F6 Returning / referral visitor → direct booking
Direct, WhatsApp share or Instagram bio → `/#termin`. The nav CTA works from every page, and no deep path is needed.

### F7 Semi-Private waitlist (Frauen-Kleingruppe, in Planung)
Entry points:
- Home `#angebote` card 03.
- **Frauen landing page**: a dedicated co-CTA block "Frauen-Kleingruppe: Warteliste" (timeline §4.3).
- Pricing page card 03.
- WOS page (one sentence, optional).

```
Card / co-CTA block "Semi-Private Training" [tag: Voranmeldung] [Preis auf Anfrage]
   └─ Button (ghost) "Auf die Warteliste"  data-pos="waitlist-semi"
         Preferred (timeline §4.3): separate Calendly event type "Warteliste Frauen-Kleingruppe (kurzes Telefonat)"
            → link to that event's Calendly URL (opens calendly.com in the same tab, no second embed)
         Until Gloria creates it: → #termin (same Kennenlerngespräch embed)
   └─ Text link "oder per E-Mail vormerken" → mailto:getfit@gloriafitness.at?subject=Warteliste%20Frauen-Kleingruppe  data-pos="waitlist-mail"
```
Why a plain link to the waitlist event and not a second embed: `main.js` supports one `#calendly-embed` per page, and a second iframe doubles the Calendly load. Calendly is already covered by consent and the Datenschutz text.
Rules:
- No new form, no new backend, no new third party. Firestore is locked (`allow read, write: if false`), and Calendly and mail are already covered by the Datenschutz text.
- Copy must not promise a start date, group size or price (none are verified). Allowed: "in Planung", "Preis auf Anfrage", "unverbindlich vormerken", plus the "Voranmeldung" tag.
- Card 03 always stays `btn ghost` (secondary) so it never competes with the 1:1 offers that can be booked today.
- Tracking: `cta_click{position:"waitlist-semi"}` (timeline §6.1). The existing `card-semi` value becomes `waitlist-semi`. For the external Calendly link, main.js must also track hrefs that contain `calendly.com/` (`_dev-notes.md`).
- Open (owner): does the Calendly event "Warteliste Frauen-Kleingruppe" exist yet? Until it does, the button uses `#termin`.

### F8 Error / dead end
404 → "Seite nicht gefunden" + home button + training pages + Preise + Ratgeber (W2) (`specs/utility-pages.md`).

### F9 South of Vienna / SCS → location page → booking (**publishing gated by D17: written FITINN permission**)
`Google "personal trainer mödling" / "personal training scs vösendorf"`, AI prompt "Personal Trainer Mödling SCS", or Home `#studio` → **/personal-training-scs** → answer box → **"Was du für die SCS brauchst"** note → prices → booking `#termin`.
- Legal §5a.3: the approved FITINN sentence ("Für das Training im FITINN brauchst du eine eigene FITINN-Mitgliedschaft oder einen Tagespass. Diese Kosten sind nicht in meinem Preis enthalten und werden direkt mit FITINN abgerechnet.") sits **in the same visual block as the price, at the same font size**. Every price line on the page carries "zzgl. eigener FITINN-Mitgliedschaft oder Tagespass". Don't quote FITINN prices; link "Aktuelle Preise findest du direkt bei FITINN" instead.
- The **independence statement** (legal §5a.1) is mandatory and visible near the first FITINN mention.
- **Before any booking CTA below the hero**, the page states clearly that clients need **their own FITINN membership or a day pass**, and that this is **not included** in Gloria's price. It appears in the answer box, again as a dedicated `.note` directly above the price block and the `#termin` section, and in the FAQ. Nobody should learn it on the phone.
- The hero CTA is allowed, because the hero intro mentions the FITINN requirement in its own sentence. The intro slot requires this.
- **No schedule anywhere.** There are no fixed days. Copy says SCS appointments are "individuell vereinbart" and the Kennenlerngespräch clarifies the details. No timetable slot, no weekday names, no `openingHours` for SCS.
- Directions: one "Route anzeigen" link (Google Maps search for "FITINN Shopping City Süd Vösendorf") plus the Badner Bahn stop "Vösendorf SCS" (owner-verified, BRIEF §2).

---

## 2. Mobile-first principles
1. **First screen (≈ 640 px high, 360 px wide)** on landing pages: breadcrumb, eyebrow, H1, intro (≤ 3 lines), primary CTA. The photo comes after the text, as on the homepage hero today. On articles: H1, byline, answer box.
2. Tap targets ≥ 44 × 44 px (existing `.btn` min-height 48, menu items 12px padding). Text links in body copy are exempt (inline), but list links in `.topics` are full-tile targets.
3. No horizontal scroll except inside `.prose-table` (existing overflow-x). Tables have ≤ 4 columns on mobile.
4. Phone link `tel:` is offered next to every booking embed (existing `.contact-alt`), because many 50+ users prefer to call.

## 3. CTA placement rules

### 3.1 Sticky mobile CTA: **No bottom bar. Yes, a compact CTA in the existing sticky header.**
Why not a sticky bottom bar:
- It collides with the existing fixed consent banner (`.consent`, bottom, z-index 300) on first visits and with the iOS Safari bottom toolbar.
- It covers content, including health notes. WCAG 2.2 SC 2.4.11 (focus not obscured) becomes a risk for every focused element near the bottom.
- On YMYL health articles a persistent sales bar reads as pushy and undermines trust (E-E-A-T, legal tone).
- It adds JS (show/hide on scroll) and CLS risk.

Why the header CTA instead:
- The header is already sticky on all breakpoints, so the CTA is always one tap away with zero new layout surfaces.
- Today the mobile CTA is hidden in the hamburger, which is the real gap. The compact `.nav-cta` ("Termin", shown < 1000 px) fixes it.
- On ≥ 1000 px the existing nav `.btn` "Kennenlerntermin" is already visible.

### 3.2 CTA frequency per template

| Template | CTA slots (in order) | Max primary `.btn` |
|---|---|---|
| Home | header · hero `.btn` · `#angebote` intro-call text link + 3 card buttons · about text link · studio text link · `#termin` embed | as today |
| Landing page | header · hero `.btn` (→ `#termin`) · after "So läuft's ab"/prices: card buttons or `.intro-call` · about text link · `#termin` embed | 1 per screen-height on mobile. Other in-body CTAs are `.textlink` |
| Pricing page | header · cards (3 buttons → `#termin`) · after the monthly examples: `.intro-call` · `#termin` embed | cards count as one cluster |
| Location page | header · hero `.btn` · after Anfahrt: text link · `#termin` embed | 1 |
| Ratgeber hub | header (→ `/#termin`) · one `.intro-call` after the article lists → `/#termin` | 0 big buttons in the lists |
| Ratgeber article | header (→ `/#termin`) · **no CTA above the answer box/TOC** · one soft inline `.intro-call` after the main exercise/content block (→ primary landing page, text link) · end `.intro-call` with `.btn` → `/<primary-landing>#termin` | 1 (end) |

Rules:
- The distance between conversion opportunities on commercial pages is ≤ ~1.5 mobile screens (≈ 1000 px), counting text links. On articles, no more than 2 in-body CTAs.
- CTA wording (copywriter, following timeline §4.3). Primary intent everywhere: free Kennenlerngespräch, ca. 15 min, by phone.
  - Home: generic ("Kostenloses Kennenlerngespräch buchen").
  - Landing pages: topic-specific label.
  - Kosten: "welches Paket passt" framing, with the CTA after the price table and at the end.
  - Articles: "Unsicher, welche Übungen für dich passen?" framing.
  - Never "Jetzt kaufen". Button ≤ 32 chars, header CTA fixed.
- `data-pos` scheme (timeline §6.1 values first, then the existing ones): `nav`, `nav-mobile`, `hero`, `mid`, `kosten-table`, `card-single`, `card-block`, `waitlist-semi`, `waitlist-mail`, `about`, `studio`, `faq`, `book` (links inside the booking section), `ratgeber-inline`, `ratgeber-cta`, `hub`.

### 3.2a Price-block rule (D9)
Every block that shows a price (cards, the price paragraph on landing pages, tables, FAQ answers containing prices) has a **USt-note slot** directly after it. `.fine` for blocks, the same sentence appended for FAQ answers. Text (legal §5.1, approved): **"Alle Preise sind Endpreise. Als Kleinunternehmerin gemäß § 6 Abs. 1 Z 27 UStG wird keine Umsatzsteuer verrechnet."** It sits in the **same visual block** as the prices (directly below cards or table, never only in the footer). FAQ answers and meta use the short form "Endpreise, keine USt (Kleinunternehmerin)" inside the answer. Once per visible price block. A page with three price blocks repeats it, because AI answers quote blocks in isolation. Exception: the hero `.trust` list and meta descriptions.

### 3.3 Calendly `#termin` reuse on subpages
- **Pages with the booking section** (`.book#termin` + `#calendly-embed`): Home, all 5 training pages, pricing, SCS. The markup is identical (same embed URL, noscript fallback, `.contact-alt` phone/mail). Only the eyebrow stays fixed ("Kostenlos · ca. 15 Minuten · telefonisch"); the H2 is a per-page copy slot (≤ 50 chars).
- **Pages without it** (D11 for the Ratgeber): Ratgeber hub, articles, Impressum, Datenschutz, 404. The header CTA points to `/#termin`. The article end CTA (`ratgeber-cta`) points to `/<primary-landing>#termin` (`_ia.md` §6.2). The hub CTA points to `/#termin`.
- Exactly one `#calendly-embed` per page (main.js uses `getElementById`).
- On pages with the embed, all CTAs use the in-page `#termin`. Fix: the current subpages use `/#termin` in the nav and send users to the homepage.
- Booking section position: last section before the footer on landing/pricing/location pages. On Home it stays where it is (before FAQ).
- Tracking fix needed in main.js: `cta_click` fires only for `href === '#termin'`. Extend it to any href ending in `#termin` (see `_dev-notes.md`).

### 3.3a Booking-section copy rule (legal audit #29, DSGVO Art. 9)
The `#termin-h` H2 and intro must not invite health details (today's "Erzähl mir kurz von deiner Situation" does). Use goal- or step-oriented wording. The owner adds to the Calendly form: "Bitte hier keine Gesundheitsdaten oder Befunde eintragen, das besprechen wir am Telefon." She also adds the source question from timeline §6.1.

### 3.4 Secondary contact
Phone/mail stay in `.contact-alt` under every embed, in the footer `<address>`, and in the pricing/location FAQ ("Kann ich auch anrufen?"). No WhatsApp (not verified, not in Datenschutz).
