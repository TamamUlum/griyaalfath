# Design Tokens Specification — Griya Alfath

**Document ID:** P3-TOK-003  
**Purpose:** Single source of CSS custom properties untuk sistem desain Astro SSG & React Islands (tanpa nilai hex acak di komponen).

---

## 1. Color Tokens

```css
:root {
  /* Core Brand & Architectural Neutrals */
  --color-primary: #202C35;
  --color-primary-hover: #161F26;
  --color-primary-tint: #2B3B47;

  --color-secondary: #C39A66;          /* Surface gelap (#202C35) & aksen dekoratif */
  --color-secondary-text: #7A5B32;     /* Varian teks kontras AA di atas permukaan terang */

  --color-bg: #F7F6F2;                 /* Canvas utama halaman */
  --color-surface: #FFFFFF;            /* Permukaan tile & kartu utama */
  --color-surface-subtle: #EFECE4;     /* Warm stone tile / callout / chip bg */
  --color-surface-muted: #E6E3DC;      /* Border & subtle divider */

  /* Typography Ink */
  --color-text: #27313A;
  --color-text-muted: #575E64;         /* Verified >= 6.09:1 on #F7F6F2 & #FFFFFF */
  --color-text-on-dark: #F7F6F2;
  --color-text-muted-on-dark: #CBD5E1; /* Verified 9.60:1 on #202C35 */

  /* CTA & Interactive Accents */
  --color-accent: #8F4F2B;             /* Primary CTA fill w/ white text (6.32:1) & text links */
  --color-accent-hover: #774021;
  --color-accent-warm: #B66D42;        /* Borders, large display accents, decorative fills (>=3:1) */
  --color-accent-soft: #F9EFE9;

  /* Action & Semantic Status */
  --color-wa: #15803D;                 /* 5.02:1 w/ #FFFFFF */
  --color-wa-hover: #166534;           /* 7.13:1 w/ #FFFFFF */

  --color-success-text: #166534;
  --color-success-bg: #DCFCE7;
  --color-warning-text: #92400E;
  --color-warning-bg: #FEF3C7;
  --color-danger-text: #991B1B;
  --color-danger-bg: #FEE2E2;
  --color-info-text: #1E40AF;
  --color-info-bg: #DBEAFE;

  /* Borders & Focus Ring */
  --color-border: #E6E3DC;
  --color-border-strong: #C9C4B9;
  --color-focus-ring: #8F4F2B;
}
```

---

## 2. Spacing & Layout Scale (`4px` Base Unit)

| Token | Value | Usage |
|---|---|---|
| `--space-1` | `0.25rem` (`4px`) | Micro gap icon-badge |
| `--space-2` | `0.5rem` (`8px`) | Tight gap chip / small button padding |
| `--space-3` | `0.75rem` (`12px`) | Button group gap, input padding Y |
| `--space-4` | `1rem` (`16px`) | Mobile bento grid gap, container side gutter (`320-390px`) |
| `--space-5` | `1.25rem` (`20px`) | Compact card padding |
| `--space-6` | `1.5rem` (`24px`) | Standard bento tile padding, desktop/tablet grid gap |
| `--space-8` | `2rem` (`32px`) | Featured bento tile padding, desktop gutter |
| `--space-10` | `2.5rem` (`40px`) | Section header bottom spacing |
| `--space-12` | `3rem` (`48px`) | Mobile vertical section padding |
| `--space-16` | `4rem` (`64px`) | Desktop vertical section padding (compact/medium) |
| `--space-20` | `5rem` (`80px`) | Desktop vertical section padding (primary sections) |

---

## 3. Container, Radius, Elevation & Z-Index Tokens

```css
:root {
  /* Containers */
  --container-max: 80rem;              /* 1280px */
  --container-narrow: 52rem;           /* 832px — Artikel, FAQ, Form RFQ */
  --container-admin: 88rem;            /* 1408px — Dashboard admin terpisah */

  /* Border Radius (Controlled Industrial Restraint) */
  --radius-xs: 4px;                    /* Status badge, code tag */
  --radius-sm: 8px;                    /* Buttons, form controls, inputs */
  --radius-md: 12px;                   /* Standard Bento tile & product card */
  --radius-lg: 16px;                   /* Hero bento container, dark B2B banner */
  --radius-pill: 9999px;               /* Filter chips, pagination pills only */

  /* Elevation (Border-first; minimal shadow only on hover/overlay) */
  --shadow-none: none;
  --shadow-sm: 0 1px 2px rgba(32, 44, 53, 0.05);
  --shadow-card-hover: 0 10px 24px -8px rgba(32, 44, 53, 0.12);
  --shadow-overlay: 0 20px 40px -12px rgba(32, 44, 53, 0.25);

  /* Transitions */
  --duration-fast: 150ms;
  --duration-base: 220ms;
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);

  /* Z-Index Scale */
  --z-base: 1;
  --z-sticky: 100;                     /* Sticky desktop header / sidebar summary */
  --z-dropdown: 200;                   /* Header mega menu */
  --z-floating: 300;                   /* Floating WhatsApp selector */
  --z-drawer: 400;                     /* Mobile nav drawer & backdrop */
  --z-modal: 500;                      /* Gallery lightbox & confirmation dialog */
}
```
