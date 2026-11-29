# Spec: utility pages `/impressum`, `/datenschutz`, `/404`

Template **T7** (`.page-head .prose`). Legal owns all body text. UX scope: header, footer and NAP consistency, plus the 404 link set.

| Page | Changes (UX/dev) | Owner-/legal-dependent |
|---|---|---|
| `/impressum` (W1) | New header/footer · header CTA → `/#termin` · body untouched by UX | Legal audit #5 (B.Sc./MSc), #6 ("Leopoldsorf" typo), #7 (Medieninhaberin, Unternehmensgegenstand, Blattlinie **before W2**, when the Ratgeber goes live), UID |
| `/datenschutz` (W1) | New header/footer · body untouched | Health-data paragraph for Calendly (legal audit #29, escalation §8 #6). If the static map is self-hosted, no change is needed (SEO §5.4) |
| `/404` (W1, links extended in W2) | `noindex,follow`, no canonical/hreflang/og:url (SEO §4.9) · H1 + 1 sentence (du) · `.btn` "Zur Startseite" · link groups as `ul`s under small H2s (footer-h2 style is fine, or plain `.prose h2`): **Training** (W1: RUE, FRA, EIN; W2: + WOS, 50P) · **Preise** · **Ratgeber** (W2: hub + UR, KF, OS) · **Kontakt** (tel, mail, `/#termin`) | none |

Header CTA on all three: `/#termin` (no embed on these pages). Breadcrumb: none.
