# Photo shot list: gloriafitness.at rollout

Owner: UX/PM · v1 (2026-11-28). This list is for Gloria and the photographer. **D2: missing photos do not block launch.** Every slot has a fallback (an existing real photo, or the section/figure is left out). No stock person is ever shown as Gloria or a client (SEO §4.6). No visible placeholders go live (timeline QA gate).

## 0. Existing images (reuse)
| ID | File | Motif | Used on |
|---|---|---|---|
| IMG-EXIST-01 | `img/gloria-portrait.jpg` (1050×1400 after EXIF rotation) | Gloria smiling, beige zip top, gym in background | Home hero (LCP) · fallback hero EIN, SCS · about block on RUE/FRA/WOS/50P · interim author headshot (face crop) |
| IMG-EXIST-02 | `img/gloria-trainerin.jpg` (1120×1400) | Gloria leaning on a rack | Home about · fallback hero RUE, FRA, WOS, 50P, SCS · about block on EIN |
| IMG-EXIST-03 | `img/studio-eingang.jpg` (1050×1400) | dumbbell aisle with "TRAINER'S GYM" lettering | Home `#studio` (until IMG-SH-02 exists) |
| IMG-EXIST-04 | `img/studio-trainingsbereich.jpg` (1050×1400) | racks + barbell, windows | Home `#studio` |
| — | `img/og-image.png` 1200×630 | wordmark | default OG for all pages |

All existing JPEGs are 260–380 KB, above the SEO weight budget. Dev re-encodes them (AVIF/WebP, ≤ 100 KB LCP). No reshoot is needed for that.

## 1. General rules for every shot
- **Location:** Trainer's Gym, Margaretenstraße 87, 1050 Wien. Only with the studio owner's OK. **No other gym members in frame** (right to one's own image). Tidy weights, no bags or bottles in frame. Mirrors: check that the photographer is not reflected.
- **Not at FITINN** unless FITINN has given written permission (D17, legal §5a.1). Even then: no FITINN logo, brand colours or members in frame.
- **Light:** daylight from the windows (racks side, IMG-EXIST-04) plus the existing warm LED strips. No flash. Keep the colour temperature consistent across a sequence.
- **Gloria's wardrobe:** consistent with the existing photos: neutral earth tones (beige/taupe top, mauve/brown leggings), **or** a navy or cream alternative that matches the site palette (`--navy #164f75`, `--cream #f6f5f2`). No big third-party logos. Clean indoor shoes. Hair the same across a start/end pair.
- **Clients/models:** solid muted colours (grey, navy, sage, cream, white), no slogans or logos, fitted clothing (technique must be visible). **Signed model release** for every person, kept by the owner (legal §1.3). Don't show health details (no bandages, braces or scars in focus).
- **Age and diversity:** the WOS hero shows a woman of about 50–60, the 50P hero an adult of about 65+ (any gender). Show them as competent and strong, never frail. No age stereotypes (legal §3.6).
- **Expression:** calm, focused, friendly. No grimacing or pain faces, especially on the Rücken/Bandscheibe/Osteoporose pages.
- **Touch:** coaching cues from the side and at a distance. A hand near but not on the client (no therapy look).
- **Delivery:** RAW + full-res JPEG, sRGB, file names `<ID>.jpg` (e.g. `EX-01-A.jpg`). Dev renames to SEO file names (SEO §4.6) and exports AVIF/WebP at 480/768/1080/1600 w.

## 2. Formats and pixel sizes
| Slot type | Display ratio | Min. delivered size | Shoot as | Notes |
|---|---|---|---|---|
| Hero (landing/location) | 4:5 portrait | 1600 × 2000 | portrait, subject in the centre 60 % | the CSS crops `object-position: center 40%`, so leave headroom |
| Exercise (start/end) | 1:1 | 1600 × 1600 | landscape 3:2 with generous margins, cropped to 1:1 in post | **tripod, identical framing for A and B** |
| Article lead image | 3:2 landscape | 2400 × 1600 | landscape | also the source of the 1200×630 OG crop (keep the subject in the centre 1.9:1 band) |
| Studio/entrance | 3:4 portrait | 1500 × 2000 | portrait | |
| Author headshot | 1:1 | 800 × 800 | portrait, chest up, plain background | displayed at 72–96 px |
| Context (3:2) | 3:2 | 2400 × 1600 | landscape | |
| Static maps | 3:2 | 1200 × 800 render | **not a photo**: dev renders from OpenStreetMap, attribution "© OpenStreetMap-Mitwirkende" | IMG-SH-03 (Margareten), IMG-SCS-02 (SCS) |

## 3. Page images (non-exercise)
| ID | Page(s) | Motif | Framing | Alt-text intent | Prio | Fallback |
|---|---|---|---|---|---|---|
| IMG-RUE-01 | RUE hero | Gloria coaching a client (30–50, any gender) in a hip hinge with a kettlebell, side view, Gloria cueing at a distance | 4:5 | Gloria Jeschko + action (Hüftbeuge-Technik) + Trainer's Gym Wien | **P1** | IMG-EXIST-02 |
| IMG-FRA-01 | FRA hero | woman (25–45) doing a goblet squat or deadlift with confident posture; Gloria beside her coaching | 4:5 | Gloria + woman + exercise + place | **P1** | IMG-EXIST-02 |
| IMG-EIN-01 | EIN hero | Gloria explaining an exercise to a beginner with a light dumbbell; both smiling, relaxed | 4:5 | Gloria shows a beginner the first exercise | **P1** | IMG-EXIST-01 |
| IMG-WOS-01 | WOS hero | woman ~50–60 doing a goblet squat or farmer's walk, Gloria coaching | 4:5 | Gloria + woman + exercise; no medical wording | **P1** | IMG-EXIST-02 |
| IMG-50P-01 | 50P hero | adult ~65+ doing sit-to-stand to a bench or a band row, Gloria coaching | 4:5 | the person and the exercise, no age labels like "Seniorin" in the alt | **P1** | IMG-EXIST-02 |
| IMG-SCS-01 | SCS hero | Gloria portrait **without** FITINN branding. Either a neutral wall at Trainer's Gym, or inside FITINN only after D17 permission and with no logo | 4:5 | Gloria Jeschko, Personal Trainerin | P3 | IMG-EXIST-02 |
| IMG-SH-01 | author box (hub + 7 articles) | headshot, friendly, plain background | 1:1 | `alt=""` (name adjacent) | **P1** | face crop of IMG-EXIST-01 |
| IMG-SH-02 | Home `#studio`, GBP | **entrance of Trainer's Gym from the street, Margaretenstraße 87** (door, bell/sign readable, house number visible) | 3:4 | Eingang des Trainer's Gym, Margaretenstraße 87, 1050 Wien | **P1** (also helps GBP) | IMG-EXIST-03 |
| IMG-SH-04 | EIN S4, KOS S6 (optional) | Gloria and a client at a bench, Gloria showing the training-plan app on a phone (Eingangsgespräch). The screen shows no real client data | 3:2 | Gloria bespricht den Trainingsplan in der App | P2 | leave out |
| IMG-WOS-02 | WOS S4 (optional) | close-up of hands holding a dumbbell / loaded carry, woman 50+ | 3:2 | exercise + context | P3 | leave out |
| IMG-UR-01 | UR lead | Gloria demonstrating bird-dog, side view, on a mat | 3:2 | Gloria zeigt eine Übung für den unteren Rücken | P2 | leave out |
| IMG-NA-01 | NA lead | Gloria doing a band pull-apart, front 45° | 3:2 | | P2 | leave out |
| IMG-HB-01 | HB lead | person at a desk/table with a laptop, upright sitting (a table at the studio reception or Gloria's office). **No "wrong vs right" posture-shaming pair** | 3:2 | Arbeitsplatz mit aufrechtem Sitzen | P2 | leave out |
| IMG-BS-01 | BS lead | supervised, calm cable row, Gloria watching. No pain imagery, no spine models, no X-rays | 3:2 | | P3 | leave out |
| IMG-KF-01 | KF lead | woman doing a hip thrust or deadlift, strong, natural | 3:2 | | P2 | leave out |
| IMG-KA-01 | KA lead | Gloria coaching a beginner's goblet squat | 3:2 | | P2 | leave out |
| IMG-OS-01 | OS lead | woman 60+ doing a sit-to-stand from a plain wooden chair, Gloria nearby | 3:2 | | P2 | leave out |
| OG-* | per page | 1200×630 crops of the hero/lead images (dev) | 1.91:1 | = og:image:alt | P3 (M2) | `og-image.png` |

## 4. Exercise library (start = A, end = B)
Gloria demonstrates **all** exercises herself: one model, consistent look, no extra releases. Every pair: same camera position, same lens, same light, same outfit. Only the body moves.

Camera rules: **side view (90°)** for hinge, squat, bridge, push-up, row, so joint angles are readable. **45° front** for pull-apart, wall angel, balance, chin tuck. Camera height ≈ hip height for standing work and ≈ 40 cm for floor work. Full body in frame with ≥ 10 % margin, so the 1:1 crop works.

Alt-text pattern (≤ 125 chars): "Gloria Jeschko zeigt [Übung]: [Start|Endposition], [one key detail]".

Priority: **P1** = used on W1/W2 landing previews or in the UR/KF articles (highest volume) · **P2** = other articles · single = one image only.

### Setup A: floor, mat (camera low, side view)
| ID | Exercise (de) | A (start) | B (end) | Used on | Prio |
|---|---|---|---|---|---|
| EX-01 | Beckenheben (Glute Bridge) | supine, knees bent, feet hip-width | hips lifted, straight line knee–hip–shoulder | UR, RUE preview | P1 |
| EX-02 | Vierfüßlerstand diagonal (Bird-Dog) | all fours, neutral spine | opposite arm and leg extended | UR, RUE preview | P1 |
| EX-03 | Dead Bug | supine, arms up, knees 90° | opposite arm and leg lowered, low back stays down | UR | P1 |
| EX-05 | Seitstütz auf den Knien | side-lying on the forearm, knees bent | hips lifted | UR | P1 |
| EX-06 | Rückenstrecker in Bauchlage | prone, arms by the sides, forehead down | chest slightly lifted, gaze down (small range) | UR | P1 |
| EX-27 | Katze-Kuh | all fours, round back | all fours, gentle extension | UR | P1 |
| EX-15 | Y-T-W in Bauchlage | prone, arms in the Y position | (B = T position; caption "Y" / "T") | HB | P2 |
| EX-13 | Brustwirbelsäule mobilisieren auf der Faszienrolle | roller under the upper back, hands behind the head | gentle extension over the roller | HB | P2 |
| EX-22 | Unterarmstütz (Plank) | **single**: hold position, side view | — | KA, EIN preview | P1 |

### Setup B: standing, free weights (kettlebell, dumbbell, bench)
| ID | Exercise | A | B | Used on | Prio |
|---|---|---|---|---|---|
| EX-04 | Hüftbeugen mit Kettlebell (KB-Kreuzheben) | hinge, KB between the feet, neutral spine | standing tall, KB at the hips | UR, KF, KA, RUE/FRA/WOS previews | **P1** |
| EX-17 | Goblet Squat (Kniebeuge mit Kurzhantel) | standing, DB at the chest | bottom position, chest up | KF, KA, FRA/WOS/EIN previews | **P1** |
| EX-18 | Hip Thrust an der Bank | shoulders on the bench, hips low (DB/bar on the hips) | hips extended | KF, FRA preview | P1 |
| EX-19 | Liegestütz an der Bank (erhöht) | arms extended, hands on the bench | chest near the bench | KF, KA | P1 |
| EX-20 | Einarmiges Kurzhantelrudern an der Bank | arm extended, knee and hand on the bench | DB pulled to the hip | KF, KA | P1 |
| EX-21 | Farmer's Walk (Tragen) | standing tall, 2 KB/DB at the sides | mid-step walking (same frame) | KA, WOS preview | P1 |

### Setup C: cable tower and resistance band
| ID | Exercise | A | B | Used on | Prio |
|---|---|---|---|---|---|
| EX-08 | Band Pull-Apart | arms forward, band at shoulder height | band to the chest, shoulder blades together | NA, HB | P2 |
| EX-09 | Face Pull am Kabelzug | arms extended to the cable (rope) | rope to the face, elbows high | NA | P2 |
| EX-10 | Rudern mit Band sitzend | seated on the floor or a bench, band around the feet, arms extended | elbows back, chest tall | NA, OS, EIN/50P previews | **P1** |

### Setup D: chair, wall, Sprossenwand (home-like; **bring a plain wooden chair without a logo**)
| ID | Exercise | A | B | Used on | Prio |
|---|---|---|---|---|---|
| EX-07 | Kinn zurückschieben (Chin Tuck) | seated upright, head neutral (frame chest-up, side view) | chin drawn straight back | NA, HB | P2 |
| EX-11 | Seitliche Nackendehnung sitzend | seated, hand under the thigh | head gently tilted to the side | NA | P2 |
| EX-12 | Wand-Engel (Wall Angel) | back to the wall, arms in a "W" | arms slid up to a "Y" | HB | P2 |
| EX-14 | Hüftbeuger-Dehnung im Halbkniestand | half-kneeling, upright | pelvis shifted forward, upright | HB | P2 |
| EX-16 | Drehdehnung im Sitzen (Stuhl) | seated, facing forward | upper body rotated, hand on the backrest | HB | P2 |
| EX-23 | Aufstehen vom Stuhl (Sit-to-Stand) | seated at the front of the chair, feet back | standing tall | OS, 50P preview | **P1** |
| EX-24 | Wandliegestütz | arms extended, hands on the wall | chest toward the wall | OS, 50P preview | **P1** |
| EX-25 | Einbeinstand mit Halt | standing, one hand on the chair/Sprossenwand | one foot lifted, hand lightly on the support | OS, 50P preview | **P1** |
| EX-26 | Fersenheben im Stand mit Halt | standing, hands on the chair back | on the toes | OS | P2 |

Count: 26 exercises → **51 images** (EX-22 single). Shooting order: A → B → C → D (one setup at a time, about 15 min per pair incl. checks). Estimated shoot length: 1 day for exercises plus half a day for hero scenes with models.

## 5. Shooting checklist (hand this to Gloria and the photographer)
- [ ] Studio permission from Trainer's Gym for the date/time. Book a quiet slot (no members).
- [ ] Model releases signed: each client/model (WOS, 50P, FRA, RUE, EIN heroes, KF/OS/KA leads).
- [ ] Props: mat, kettlebell (8–12 kg), 2 dumbbells, bench, mini band + long band, foam roller, plain wooden chair, laptop + table (HB lead), phone with a demo training plan (no client data).
- [ ] Outfits: Gloria 2 sets (earth-tone set + navy/cream set); models in solid muted colours.
- [ ] Tripod and fixed marks on the floor (tape) for every A/B pair.
- [ ] Shot order: **P1 first**: heroes RUE, FRA, EIN, WOS, 50P → headshot SH-01 → entrance SH-02 (street, daylight) → exercises P1 → P2 → leads.
- [ ] Check each A/B pair on the camera screen side by side before moving on.
- [ ] Deliver within 3 days: `<ID>.jpg` full-res + RAW, plus a contact sheet. Dev places them by ID.
- [ ] FITINN: **no shooting** until written permission exists (D17).
