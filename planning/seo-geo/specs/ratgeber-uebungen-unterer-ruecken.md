# Spec: `/ratgeber/uebungen-unterer-ruecken`

| Field | Value |
|---|---|
| File | `ratgeber/uebungen-unterer-ruecken.html` · Template **T6** · Wave **W2** · YMYL medium |
| SEO | primary **übungen unterer rücken** (2.400). Title (the number = the real exercise count: **7**), meta, H1, 6 PAA-H2s, exercise format, ✗ list: **SEO §1.1**. Word count 1.800–2.400. "oberer rücken übungen" belongs to HB |
| Legal | **A** (S3) · **C** in its own H2 in the upper half (S6) · **F** directly before exercise 1 · **H** (Schmerzmittel/Matratze questions are not answered; one H sentence if needed, D15) · **I** if timelines appear. "Was hilft/Welche Übung hilft sofort" = activity advice + red flags, never "sofort" (legal §3.1) |
| Primary landing | **RUE** → CTA `/rueckenschmerzen-training-wien#termin` (`ratgeber-cta`). Early C link after S6 |

## Section slots (T6 numbering)
| S | Content slots | Images |
|---|---|---|
| 1 | breadcrumb short title "Übungen unterer Rücken" · eyebrow "Rücken & Haltung" · H1 (SEO) · byline (dates) · lead 40–60 words with the entity anchor | |
| 2 | "Kurz gesagt" 40–60 words (answers "Welche Übungen helfen…?") | |
| 3 | note A | |
| 4 | TOC, 6–8 entries = H2 ids | |
| 5 | lead image (optional, P2) | **IMG-UR-01** 3:2 |
| 6 | H2 "Wann sind Rückenschmerzen gefährlich?" + **box C verbatim** + gesundheit.gv.at source | |
| 7 | H2 "Was hilft bei Kreuzschmerzen?" + H2 "Was darf man bei Rückenschmerzen nicht machen?" (answer-first, sourced, 120–250 words each) + C link → RUE | |
| 8 | H2 "Die Übungen" → box F → **7 × `.exercise`**: name · Sätze × Wdh · Level · Ziel · 3–5 steps · Häufige Fehler · leichter/schwerer | EX-01 Beckenheben · EX-02 Vierfüßlerstand diagonal (Bird-Dog) · EX-03 Dead Bug · EX-04 Hüftbeugen mit Kettlebell · EX-05 Seitstütz auf den Knien · EX-06 Rückenstrecker in Bauchlage · EX-27 Katze-Kuh (each A = start, B = end) |
| 9 | inline `.intro-call`: strong ≤ 45 + p ≤ 20 words + `.textlink` → RUE | |
| 10 | H2 "Welche Übung hilft sofort bei Rückenschmerzen?" (honest) · H2 "Wie oft solltest du die Übungen machen?" + `.prose-table` weekly plan (caption; columns Tag · Übungen · Umfang), ≤ 4 columns | |
| 11 | FAQ 3–5 (only questions owned by this page, SEO §1.2). Optional matress FAQ per legal §3.9 wording only if SEO insists | |
| 12 | end `.intro-call` + `.btn` ≤ 32 → `/rueckenschmerzen-training-wien#termin` | |
| 13 | author box | IMG-SH-01 |
| 14 | Quellen ≥ 2 (NVL Kreuzschmerz, gesundheit.gv.at) | |
| 15 | related: RUE, HB, NA | |

## Links
C → RUE (S7), C → HB (S10, "oberer Rücken & Haltung"). R: RUE, HB, NA. Inbound: RUE, NA, HB, BS, KA, Home teaser, hub.

## Schema
SEO §3.6: global + WebPage + Article (author `#gloria`, datePublished/Modified = visible dates, `citation`, `about`) + FAQPage + BreadcrumbList. `og:type=article`. No HowTo, no MedicalWebPage (SEO §3.1).
