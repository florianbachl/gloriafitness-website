# Spec: `/krafttraining-50plus-wien`

| Field | Value |
|---|---|
| File | `krafttraining-50plus-wien.html` (new) · Template **T2** · Wave **W2** |
| Keywords | primary **krafttraining für senioren wien / krafttraining ab 50**. Owns "fitnessstudio für ältere frauen wien" (timeline §2.1 #4). Title/meta/H1/PAA (4)/FAQ (4): **SEO §1.1** |
| Legal | medium (legal §3.6): **note A + pre-start sentence + box E**, visible in the upper half. No age stereotypes, no "Anti-Aging". The offer is open to everyone 50+ and excludes nobody. The FAQ "Arthrose / künstliches Gelenk" needs legal review |
| Audience | gender-neutral, older adults, many prefer the phone, so `tel:` stays prominent |
| Primary CTA | `#termin` + **phone as an equal secondary** in the hero (`.textlink` `tel:`; tracked as `phone_click`) |

## Sections
| # | Section (component, bg) | Purpose | Content slots (length) | Images | CTA / links |
|---|---|---|---|---|---|
| 1 | `.hero` (paper), breadcrumb "Gloria Fitness › Training ab 50" | first screen | eyebrow · H1 (SEO) · intro 30–45 words · button · **text link "Lieber anrufen: +43 680 2188909"** · `.trust` 3 | **IMG-50P-01** (fallback IMG-EXIST-02) | `hero`, `tel:` |
| 2 | `.prose`: `.answer` "Auf einen Blick" → **`.note` A + pre-start sentence + E** → H2 "Wie oft Krafttraining ab 50?" (owner; 40–60 words, WHO source) | GEO + legal | as T2 | | |
| 3 | `.benefits` (cream) "Kraft für den Alltag" | value (Einkaufen, Stiegen steigen, Balance) | 3 × (H3 ≤ 32 + 15–25 words), with the yellow sourced wording for Sturzrisiko | | |
| 4 | `.prose` (paper): H2 "Kann man mit 60 noch Muskeln aufbauen?" + H2 "Welche Übungen ohne Geräte eignen sich für Senior:innen?" with `.prose-table` (Übung · trainiert · Alltag), 4 rows: Aufstehen vom Sessel, Wandliegestütz, Brücke, Rudern mit Band | depth | 2 H2s, 100–200 words each | | C → KA "Grundübungen", C → OS |
| 5 | Exercise preview (tint): 3 cards (E1) | show it | H3 + 1 sentence each | EX-23-B, EX-24-B, EX-25-A. Drop if not shot | `.textlink` → OS |
| 6 | `.prose` (paper): H2 "Für ältere Frauen: Training ohne Fitnessstudio-Trubel" 80–120 words | the 170-volume query | no claim of a women-only studio | | C → WOS "speziell für Frauen in den Wechseljahren" |
| 7 | `.steps` (cream) | process with the clearance step | 3 steps | | |
| 8 | `#preise` (paper): `.intro-call` + 3 cards (Einzeltermin, 10er-Block, Kennenlerngespräch) + **USt note** + `.textlink` → KOS | price | | | |
| 9 | compact about (tint) | E-E-A-T | as WOS S9 | IMG-EXIST-01 | |
| 10 | `.faq-wrap` (paper) | PAA | **4 per SEO §1.1** (gefährlich? · Freigabe · Arthrose/künstliches Gelenk · Mitglied im Studio nötig? `[VERIFY]` the Trainer's Gym model, resolve before deploy) | | `faq` |
| 11 | "Mehr zum Thema" (cream) | links | OS, EIN, WOS | | |
| 12 | `.book#termin` | conversion | H2 ≤ 50; `.contact-alt` phone first | | embed |

## Schema
SEO §3.4: global + WebPage + Service (audience suggestedMinAge 50) + FAQPage + BreadcrumbList.

## Accessibility emphasis
Older audience: body text stays at 16 px minimum (never smaller in notes, legal §2.3 #5), tap targets ≥ 44 px, and no information conveyed only by colour.
