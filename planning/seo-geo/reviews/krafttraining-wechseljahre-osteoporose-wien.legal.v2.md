# Legal review: `/krafttraining-wechseljahre-osteoporose-wien` · copy v2

**Verdict: APPROVED WITH NOTES** · Round 2 · 2026-11-30 · Reviewer: legal (AI, see guidelines-legal.md, "Limit of this review")
Basis: guidelines-legal.md v2 + Addenda Ad-1 to Ad-10; proposed Ad-11 and Ad-12 at the end of this file, BRIEF §2, D13, D15, D16, D33, D36, D38, D39. Scope: the v1→v2 changelog, with a full re-read of the deck.

The copy deck is ship-ready. The round 1 blocking finding is resolved, and none of the SEO-driven changes adds risk. Most of them make the page more conservative, because every claim now stays inside its source. Go-live is still gated by the O items below.

## Round 1 blocking finding: status

| ID | v1 issue | v2 text | Status |
|---|---|---|---|
| B-1 | Trust badge „Mit ärztlicher Freigabe“ read as a medical seal | „Bei Osteoporose nur nach ärztlicher Freigabe“ (Ad-4 conditional form) | **Resolved** |

N-1, N-3 to N-10 from round 1 are applied as suggested. N-2 was superseded by SEO R1 (see below), and that is acceptable.

## SEO-driven changes flagged for legal

| Change | Ruling | Reason |
|---|---|---|
| **F1 hormone FAQ (R7):** insulin/Wohlbefinden sentence removed, replaced by „Es kann aber helfen, Muskelkraft und Alltagsfähigkeiten zu erhalten [Q7].“ | **Approved.** The deviation from §3.5 is confirmed. | The §3.5 framing always depended on a source, and none was found (SEO Q10). Without a source, the insulin claim would be B11/N2 at best and a metabolic health claim at worst. The new sentence is a muscle effect (GREEN, §1.1 #3), it is sourced, and it opens with „keine Hormonbehandlung“. Note G's referral is in the same answer, so it is snippet-proof (B4). §3.5 amendment proposed as **Ad-11** (below). Delete the `[VERIFY: Legal bestätigt …]` token from F1. |
| **S4 caution (R3):** „Verdrehen/Sprünge“ replaced by the spinal-flexion caution, the jumps decision left to the doctor, and a physio referral after vertebral or multiple low-trauma fractures | **Approved.** This replaces my round 1 approval of the v1 sentence. | A caution the source contradicts is not a safe caution. The v2 text quotes Q3 accurately, it is still conservative (impact is not encouraged, it is left to the doctor), and the fracture sentence only refers on. This page has no home exercises, so the §3.4 "zu Hause" caveat doesn't apply here. Rule clarification proposed as **Ad-12** (below). |
| **„Kann / Kann nicht“ table (R9)** | **Approved.** | This is an honest-scope table, which supports A/B. Each "Kann" cell holds its own qualifier („ergänzend zur ärztlichen Behandlung“), so it survives being quoted out of context. The "Kann nicht" column restates B2/§3.4/§3.5 limits. „Wechseljahresbeschwerden behandeln“ appears only as a negation, so it is not a symptom answer (B10). See N-2 for the build. |
| **S2 answer (R1 instead of N-2):** „… steigt laut Gesundheitsportal das Risiko für Knochenbrüche und für Osteoporose, und die Muskelmasse nimmt ab [Q1]“ | Approved (Ad-5). See N-1. | It is one sourced, descriptive sentence, attributed to the Gesundheitsportal, with no claim about hormones. |
| R4 rejected (Calcium/Vitamin-D bridge kept verbatim) | Confirmed | Ad-6 / D15. There are no doses and no products. |

## Non-blocking findings

| ID | Location | Quote | Reason | Suggested text |
|---|---|---|---|---|
| N-1 | S2 H2 answer, sentence 2 | „und die Muskelmasse nimmt ab [Q1]“ | This is absolute. It is fine if Q1 says it literally, but „kann“ is safer for an individual reader (same concern as round 1 N-2). | „… und die Muskelmasse kann abnehmen [Q1].“ |
| N-2 | S4 table „Kann / Kann nicht“ | header „Kann“, row 4 „dir einen Plan geben …“ | The caption names „Krafttraining“ as the subject, but row 4 describes Gloria's service. Purely editorial. For the build, the qualifier in row 3 must stay in the same cell. | Keep, or row 4: „mit einem Plan geübt werden, der zu deinem Alltag passt“. |
| N-3 | S4 osteoporosis answer, link | W2 link „Übungen bei Osteoporose“ → `/ratgeber/osteoporose-uebungen` | That Ratgeber needs its own legal review (F, conservative exercise choice, Ad-12) before the link goes live. The `ifpage` gating handles this technically. | — |

## Checked and OK (v2)
Title/meta neutral ✓ · A + B + G verbatim in one aside before the first H2 ✓ · E + pre-start sentence visible in S4 ✓ · note I in S4 ✓ · every bone/disease effect uses „kann … ergänzend zur ärztlichen Behandlung“ + [Q] ✓ · safety H2: „Sicher heißt nicht risikolos“, plus stop and see a doctor if back pain is new ✓ · S5 swapped to EX-23 + „keine Anleitung zum Nachmachen“ (Ad-3) ✓ · S3/S9 „berücksichtige ärztliche Empfehlungen“ (no „richten nach“) ✓ · F2 = B ✓ · F3 „in angepasster Form“ + Q7 accurately („Muskelkraft“, not „Muskelaufbau“) ✓ · F4 ✓ · D13 (no Therapie/Reha wording) ✓ · D15 (bridge only) ✓ · D16 n/a · USt full + short form, D36 footnote, Bedingungen link ✓ · DVO no longer cited, and „Knochendichte“ appears only in „nicht garantieren“ ✓.

## O items (block go-live, not the deck)
- S9 `[PLACEHOLDER]`: Gloria's real sentence must come back to legal. It must not describe treatment.
- IMG-WOS-01: a model who isn't a client, or written consent naming this page and topic (Ad-10).
- Q7 year/DOI. „Stand“ month = `dateModified`.
- Human lawyer (§8 item 1): training diagnosed clients vs. Trainingstherapie (MABG). Berufshaftpflicht (§8 item 8).

## Proposed Addenda for guidelines-legal.md (coordinator to append; not edited in this round)
- **Ad-11 · Hormone FAQ (amends §3.5).** Use the insulin/Wohlbefinden sentence only with a verified source on resistance training in menopausal women. Otherwise use: „Krafttraining ist keine Hormonbehandlung. Es kann aber helfen, Muskelkraft und Alltagsfähigkeiten zu erhalten [Quelle]. Fragen zu Hormonen klärst du mit deiner Gynäkologin oder deinem Gynäkologen.“
- **Ad-12 · Osteoporosis cautions (clarifies §3.4).** Cautions must match the source. The landing-page standard is the S4 v2 wording (strong spinal flexion; jumps or impact decided by the doctor; physio referral after vertebral or multiple low-trauma fractures). Don't use a blanket „Verdrehen“ caution. In Ratgeber „zu Hause“ exercises, §3.4 still applies (no loaded flexion, crunches or jumps; rotation only slow and comfortable).
