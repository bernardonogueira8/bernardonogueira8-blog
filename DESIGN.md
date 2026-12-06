---
name: Bernardo Nogueira
description: Editorial technical hub and verifiable academic archive pairing warm archival paper, deep obsidian, brushed brass accents, and disciplined serif-sans-mono typography.
colors:
  brass: "#d6ad6e"
  brass-light: "#e5c38a"
  brass-ink: "#855c1d"
  paper: "#f7f5f0"
  paper-surface: "#efece4"
  obsidian: "#0b0a09"
  obsidian-surface: "#141210"
  ink: "#181715"
  ink-muted: "#57524a"
  ivory: "#f5ede0"
  ivory-muted: "#b5ac9f"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, Times New Roman, serif"
    fontSize: "3.5rem"
    fontWeight: 300
    lineHeight: 1.06
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Cormorant Garamond, Georgia, Times New Roman, serif"
    fontSize: "2.75rem"
    fontWeight: 300
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Cormorant Garamond, Georgia, Times New Roman, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.375
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Instrument Sans, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0em"
    fontFeature: "tnum"
rounded:
  none: "0px"
  sm: "4px"
  md: "6px"
  lg: "8px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  2xl: "64px"
  3xl: "80px"
components:
  button-primary-light:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "10px 20px"
    height: "44px"
  button-primary-light-hover:
    backgroundColor: "{colors.brass-ink}"
    textColor: "{colors.paper}"
  button-primary-dark:
    backgroundColor: "{colors.brass}"
    textColor: "{colors.obsidian}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "10px 20px"
    height: "44px"
  button-primary-dark-hover:
    backgroundColor: "{colors.brass-light}"
    textColor: "{colors.obsidian}"
  button-secondary-light:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "10px 20px"
    height: "44px"
  button-secondary-dark:
    backgroundColor: "{colors.obsidian}"
    textColor: "{colors.ivory}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "10px 20px"
    height: "44px"
  capsule-light:
    backgroundColor: "{colors.paper-surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "4px 12px"
    height: "44px"
  capsule-dark:
    backgroundColor: "{colors.obsidian-surface}"
    textColor: "{colors.ivory}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "4px 12px"
    height: "44px"
  card-light:
    backgroundColor: "{colors.paper-surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "24px"
  card-dark:
    backgroundColor: "{colors.obsidian-surface}"
    textColor: "{colors.ivory}"
    rounded: "{rounded.lg}"
    padding: "24px"
  header-light:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    height: "64px"
  header-dark:
    backgroundColor: "{colors.obsidian}"
    textColor: "{colors.ivory}"
    height: "64px"
  ledger-row-light:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "14px 8px"
  portrait-plate-light:
    backgroundColor: "{colors.paper-surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0px"
---

# Design System: Bernardo Nogueira

## Overview

**Creative North Star: "The Archival Plate & Ledger"**

This design system unifies Bernardo Nogueira's applied Data Science and Business Intelligence portfolio, long-form technical articles, and verifiable Lattes academic archive under one quiet editorial identity. Rather than mimicking glossy SaaS marketing pages or neon-accented developer bento grids, every surface behaves like a printed scientific monograph paired with a structured institutional ledger. Warm archival paper and deep warm obsidian carry crisp hairline partitions, disciplined serif hierarchy, and tabular monospace metadata so both hiring managers and academic reviewers can verify work without visual noise.

Both light and dark themes are first-class citizens bootstrapped before first paint to avoid theme flash while honoring system preferences. Visual emphasis comes from scale contrast, strictly flat hairline rules, and a single brushed-brass accent family calibrated separately for light and dark grounds to uphold WCAG AA text contrast and WCAG 1.4.11 non-text boundary contrast. Motion stays purposeful and restrained—reserved for micro-feedback, a single `1.4s` geometric SVG draw-in, media framing, and the theme-responsive portrait flip—and yields immediately to `prefers-reduced-motion: reduce`.

**Key Characteristics:**
- **Dual-ground archival palette:** Warm Paper (`#f7f5f0`) and Deep Obsidian (`#0b0a09`) with low-contrast secondary surfaces rather than stark pure white or cold black.
- **Single calibrated brass accent:** Burnished Brass Ink (`#855c1d`) for WCAG AA contrast on light paper, and Brushed Brass (`#d6ad6e`) for high-contrast highlights and primary fills on dark obsidian.
- **Three-voice editorial typography:** Light-weight `Cormorant Garamond` for monumental thesis and section display, `Instrument Sans` for all UI controls, navigation, captions, and reading prose, and tabular `JetBrains Mono` strictly for dates, workload hours, counts, and technical indices.
- **Strictly flat hairline architecture:** Zero box-shadows across the entire system; full-width `1px` dividers, WCAG 1.4.11 interactive borders, and subtle tonal shifts define hierarchy.
- **Accessibility by default:** Universal `44px` minimum touch targets across interactive links, buttons, chips, and selects, `2px` brass focus rings with `3px` offset, single `<main>` landmark with skip-to-content link, and global reduced-motion suppression.

## Colors

A warm archival neutral foundation paired with a single brushed-brass accent family tuned for strict light/dark contrast parity.

### Primary
- **Brushed Brass** (`brass`, `#d6ad6e`): Primary accent in dark mode for italic section emphasis, active navigation, links, tabular metadata highlights, primary CTA button backgrounds (paired with Deep Obsidian text at ~9.5:1), focus outlines, selection highlights, and architectural SVG coordinate linework (`50%` opacity).
- **Warm Brass Sheen** (`brass-light`, `#e5c38a`): Hover state fill for dark-mode primary action buttons, lifting contrast gently without introducing a new hue.
- **Burnished Brass Ink** (`brass-ink`, `#855c1d`): Light-mode counterpart of the brass accent for links, italic section emphasis, active navigation, timeline markers, focus rings, SVG coordinate linework (`45%` opacity), and light-mode primary CTA hover fills. Chosen specifically to achieve WCAG AA contrast (~5.4:1) on Warm Paper where `#d6ad6e` would fail for body-sized text.

### Neutral
- **Warm Paper** (`paper`, `#f7f5f0`): Light-mode page ground, translucent sticky header base, portrait caption strip, and foreground ink inside Charcoal Ink primary buttons.
- **Archival Linen** (`paper-surface`, `#efece4`): Light-mode secondary tonal surface used for the full-bleed hero portrait plate ground, subtle project card washes, technical capsules, contact banner, markdown blockquotes, table headers, and the language selector.
- **Deep Obsidian** (`obsidian`, `#0b0a09`): Dark-mode page ground, browser `theme-color`, text selection ink, portrait plate vignette/caption ground, and foreground ink inside Brushed Brass primary buttons.
- **Charcoal Slate** (`obsidian-surface`, `#141210`): Dark-mode secondary tonal surface used for portrait plate container, project cards, capsules, contact banners, border-only popovers, and editorial prose callouts.
- **Charcoal Ink** (`ink`, `#181715`): Primary light-mode typography, primary light-mode button fill, and alpha base for light-mode structural hairlines (`10%`–`15%`) and interactive UI boundaries (`30%`–`50%` for WCAG 1.4.11 ≥ 3:1 contrast).
- **Weathered Umber** (`ink-muted`, `#57524a`): Secondary light-mode body copy, descriptions, captions, and footer text (~7.0:1 on Warm Paper).
- **Warm Ivory** (`ivory`, `#f5ede0`): Primary dark-mode typography and alpha base for dark-mode structural hairlines (`10%`–`15%`) and interactive UI boundaries (`25%`–`40%` for WCAG 1.4.11 ≥ 3:1 contrast).
- **Parchment Gray** (`ivory-muted`, `#b5ac9f`): Secondary dark-mode body copy, descriptions, captions, and footer text (~8.5:1 on Deep Obsidian).

### Named Rules
**The Split-Brass Contrast Rule.** Never render Brushed Brass (`#d6ad6e`) as text or small iconography on Warm Paper (`#f7f5f0`) or Archival Linen (`#efece4`); light-mode brass text, active links, and focus outlines must always use Burnished Brass Ink (`#855c1d`) to maintain ≥ 4.5:1 WCAG AA contrast.

**The Single Accent Doctrine.** Brass is the sole chromatic accent across the system. Legacy Tailwind utility ramps (`mint-*`, `riptide-*`, `sunset-*`, `fire-*`) are aliased to the warm archival brass scale (`#f7f5f0` through `#1c1408`) so secondary routes never regress into teal or neon gradients.

## Typography

**Display Font:** `Cormorant Garamond` (fallback: `Georgia, "Times New Roman", serif`)
**Body Font:** `Instrument Sans` (fallback: `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`)
**Label/Mono Font:** `JetBrains Mono` (fallback: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`)

**Character:** Editorial and measured. Light-weight serif headlines establish scholarly gravitas, clean geometric humanist sans keeps interface controls, navigation, captions, and prose effortlessly scannable, and tabular monospace stays strictly disciplined to institutional data.

### Hierarchy
- **Display** (weight `300`, `2.25rem` mobile → `3rem` tablet → `3.5rem`–`3.75rem` desktop, line-height `1.06`, tracking `-0.02em`): Hero thesis `h1` (set cleanly in upright light serif) and top-level page display headings.
- **Headline** (weight `300`, `1.875rem` → `2.25rem` → `2.75rem`, line-height `1.1`, tracking `-0.02em`): Major section headers (`Projetos Selecionados`, `Experiência & Trajetória`, `Contact`), optionally pairing one closing italic brass emphasis phrase (`font-normal italic`). Secondary rail headings (`Em Destaque`, `Competências Técnicas`, `Além do Código`) sit at `1.5rem`–`1.75rem` weight `300`.
- **Title** (weight `400`, `1.25rem` → `1.5rem`, line-height `1.375`, tracking `-0.01em`): Project card titles, timeline role headings, markdown `h3`, and the `BN · Bernardo Nogueira` header wordmark (`1.125rem`–`1.25rem`, `BN` monogram at weight `500`).
- **Body** (weight `400`, `0.875rem`–`1rem` with `1.125rem` on hero summary and wide markdown prose, line-height `1.6`–`1.625`): Editorial summaries, project descriptions (`line-clamp-3` on cards), career narratives, article prose, portrait captions (`12px`), and availability statements. Long-form measures stay capped at `60ch`–`65ch` (`max-w-[60ch]` in hero, `max-w-[65ch]` in timeline). UI buttons, navigation links, footer quick links, and action links (`Perfil completo ↗`, `Ler estudo de caso →`, `Todos os artigos e projetos →`, `Índice ↗`) use `Instrument Sans` `12px`–`14px` at weight `400`–`500`.
- **Label** (weight `400`, `0.75rem` / `12px`, line-height `1.4`, `tabular-nums`): Strictly reserved for tabular dates, certified workload hours (`· 1.240h`), record counts, ledger indices, email/location-year telemetry, technical taxonomy capsules, and code blocks.

### Named Rules
**The Tabular Mono Rule.** `JetBrains Mono` is strictly restricted to tabular dates, workload hours, counts, technical indices, email strings, and code—always paired with `font-variant-numeric: tabular-nums` whenever numbers align or update. Prose captions, navigation links, and action links must use `Instrument Sans`.

**The Single-Italic Emphasis Rule.** In `Cormorant Garamond` section headings, italic brass emphasis (`font-normal italic`) is limited to one closing phrase or conceptual pivot per heading, while the hero thesis `h1` stays composed in upright light serif.

## Layout

Content lives inside a centered `1280px` (`max-w-7xl`) editorial frame with progressive horizontal gutters (`16px` mobile, `24px` at `640px`, `40px` at `1024px+`). Sections stack vertically with `64px` (`py-16`) to `80px` (`sm:py-20`) vertical breathing room (`32px`–`48px` in the first-viewport hero) and are separated by full-bleed `1px` horizontal hairlines (`rgba(24,23,21,0.12)` light / `rgba(245,237,224,0.12)` dark).

- **Asymmetric Hero Split:** On `1024px+` (`lg`), a 12-column grid divides `5` columns (~42%) to the left full-bleed editorial portrait plate—bounded by a vertical `1px` right hairline with `40px` inner spacing—and `7` columns (~58%) to the right thesis, inline availability line, action bar, and 4-row `Em Destaque` ledger. Below `1024px`, the split collapses cleanly to a single column with `32px` vertical gap.
- **Projects Grid:** Responsive 1-column (`<768px`), 2-column (`768px–1023px`), and 3-column (`1024px+`) grid with `24px` (`gap-6`) gutters. Displays the first `6` projects initially, followed by a normal-flow footer bar showing live item counts and an inline reveal control—avoiding masked gradient overlays or clipped containers.
- **Timeline & Sticky Rail:** `8` columns for the vertical career timeline (`1px` left axis) paired with a `4`-column sticky competency/interests rail (`top: 96px` on `1024px+`) separated by `48px`–`56px` gaps.
- **Breakpoints:** Mobile-first progression at `640px` (`sm`), `768px` (`md` — desktop inline navigation activates and hamburger hides), `1024px` (`lg` — asymmetric multi-column splits activate), and `1280px` (`xl` — maximum display scale and container width).
- **Accessibility & Motion Rhythm:** Every interactive control across the public surface—buttons, navigation links, footer quick links, section links, interactive `Capsule` links, icon controls, and `#google_translate_element select`—enforces a `44px` minimum hit height (`min-h-11` / `2.75rem`). Every page renders a single `<main id="main-content">` landmark provided by `Layout.astro` (including `/about-me`, `/certificados`, and `404`). Smooth scroll, SVG geometry draw-in, hover zoom, and portrait 3D flip are disabled under `@media (prefers-reduced-motion: reduce)`.

## Elevation & Depth

This system is strictly flat with **zero box-shadows** anywhere on public surfaces. Hierarchy, layering, and floating disclosure separation rely entirely on **tonal surface shifts** (Warm Paper → Archival Linen; Deep Obsidian → Charcoal Slate) and **`1px` hairline borders** (`12%`–`15%` for structural dividers, `25%`–`50%` for interactive popovers, chips, and outlined controls). The sole atmospheric layer effect is frosted translucency behind the sticky navigation chrome.

### Shadow Vocabulary
- **Frosted Header & Drawer** (`backdrop-filter: blur(12px)` over `92%`–`98%` ground opacity): Used exclusively on the sticky `64px` header and expanded mobile navigation drawer so scrolling hairlines and typography soften cleanly underneath. No `box-shadow` is paired with it.

### Named Rules
**The Flat-By-Default Rule.** Surfaces, portraits, popovers, cards, capsules, and ledgers carry zero drop shadows at rest or on hover. Separation is communicated through `1px` borders (`border-ink/25` / `border-ivory/25` on popovers, `border-ink/50` / `border-ivory/40` on outlined buttons) and tonal ground shifts—never by glowing shadows or floating lifts.

## Shapes

Form language is architectural and restrained, moving from sharp `0px` archival frames for editorial plates and tabular lists to subtle mechanical radii (`4px`–`8px`) for interactive controls and media containers.

- **Sharp Archival Edges (`0px`):** Full-bleed section dividers, the full-bleed hero portrait plate, and horizontal tabular ledger rows (`Em Destaque`) remain square-cornered to echo printed plates and ruled paper.
- **Compact Utility Controls (`4px`):** Header icon buttons (theme toggle, language toggle, mobile menu), social icon links, inline code spans, and ledger row hover washes use crisp `4px` corners.
- **Action & Taxonomy Primitives (`6px`):** Primary/secondary buttons, technical `Capsule` chips, hobby tags, and the language `<select>` share a unified `6px` radius.
- **Media Cards & Popovers (`8px`):** Project case-study cards, empty-state panels, border-only language popovers, and markdown code/image/video containers use `8px` corners with `1px` borders.
- **Circular Micro-Markers (`9999px`):** Full circles are restricted strictly to `8px` (`size-2`) inline availability indicators and `10px` (`size-2.5`) timeline axis nodes (ringed with `4px` of page ground)—never used for pill-shaped primary CTA buttons.

## Components

Every component prioritizes quiet tactile clarity: crisp `1px` strokes meeting WCAG 1.4.11 contrast on interactive boundaries, universal `44px` hit areas, instant color transitions (`150ms`), and explicit focus-visible brass outlines (`2px solid`, `3px` offset).

### Buttons
Refined, solid-or-hairline rectangular controls without pill rounding or decorative shadows.
- **Shape:** Gently rounded mechanical corners (`6px` radius, `min-height: 44px`).
- **Primary:** Solid Charcoal Ink (`#181715`) background with Warm Paper (`#f7f5f0`) text in light mode; solid Brushed Brass (`#d6ad6e`) background with Deep Obsidian (`#0b0a09`) text in dark mode. Internal padding `10px 20px` (`12px 20px` in reusable `Button` default, `14px 24px` in `big`), `14px` `Instrument Sans` medium (`500`).
- **Hover / Focus:** Light mode transitions fill to Burnished Brass Ink (`#855c1d`); dark mode transitions fill to Warm Brass Sheen (`#e5c38a`). Keyboard focus displays a `2px` brass outline offset by `3px`.
- **Secondary (Outlined):** Transparent background with `1px` high-contrast border at `50%` ink opacity in light mode (`rgba(24,23,21,0.50)`, `3.34:1`) and `40%` ivory opacity in dark mode (`rgba(245,237,224,0.40)`, `3.41:1`) to satisfy WCAG 1.4.11 ≥ 3:1 non-text contrast across all outlined actions. Hover shifts border and text to `brass-ink` / `brass`.
- **Tertiary / Text Link:** Borderless inline `Instrument Sans` link (`12px`–`14px` medium, `min-height: 44px`) with directional arrow (`→` or `↗`), gaining a `4px`-offset underline and brass color on hover.

### Chips
Compact technical taxonomy capsules (`Capsule.astro`) and plain interest chips (`Hobbies.astro`).
- **Style:** `6px` radius, `1px` border (`30%` ink light / `25%` ivory dark for clear boundary legibility), tonal surface fill (`paper-surface` at `70%` / `obsidian-surface`), `12px` `JetBrains Mono` (`xs`: `4px 10px` padding with `14px` SVG icon; `md`: `6px 12px` with `16px` icon). Non-technical hobby items use `Instrument Sans` `12px`–`14px` without icons.
- **State:** Linked capsules (`linkEnabled={true}`) enforce `44px` minimum height (`min-h-11 px-3`) and shift border and text to `brass-ink` / `brass` on hover; static card tags (`linkEnabled={false}`) remain compact and non-interactive.

### Cards / Containers
Hairline-framed editorial containers (`Project.astro`) with fixed-ratio media headers.
- **Corner Style:** `8px` radius (`overflow: hidden`).
- **Background:** Translucent Archival Linen (`paper-surface` at `35%`) in light mode; Charcoal Slate (`obsidian-surface` at `80%`) in dark mode.
- **Shadow Strategy:** None (strictly adheres to The Flat-By-Default Rule).
- **Border:** `1px` hairline at `12%` ink/ivory opacity, brightening to `50%` brass (`brass-ink/50` / `brass/50`) on hover.
- **Internal Padding:** Full-bleed `16:10` image header (`tabindex="-1" aria-hidden="true"` to prevent redundant keyboard tab stops) separated by a `1px` bottom rule (with a subtle `motion-safe` `1.03` scale zoom over `500ms ease-out`, or a geometric brass coordinate SVG fallback labeled in `Instrument Sans` when no image is present), followed by `20px`–`24px` (`p-5 sm:p-6`) body padding, serif title first, tabular mono date beneath, `line-clamp-3` summary, top-ruled technology capsules (capped at 4), and a `44px`-tall `Instrument Sans` case-study link.

### Inputs / Fields
Minimal utility controls styled to recede into the archival surface without drop shadows.
- **Style:** The Google Translate popover (`LanguageSwitcher.astro`) is border-only (`1px solid` at `25%` ink/ivory alpha, `8px` radius, zero shadow). Inside it, `#google_translate_element select` uses Archival Linen (`#efece4`) light / `#1c1916` dark fill, `1px` border (`16%`–`18%` alpha), `6px` radius, `13px` `Instrument Sans` medium, `8px 12px` padding, and `44px` (`2.75rem`) minimum height. The archive search field on `/certificados` uses a borderless bottom-rule input (`border-b`) that shifts to brass on focus.
- **Focus:** Inherits the global `2px` brass `:focus-visible` ring (`3px` offset) or bottom-border brass transition on inline search.

### Navigation
Single-row `64px` (`h-16`) sticky hairline bar (`Header.astro`, `Navigation.astro`) paired with a compact 3-zone editorial footer (`Footer.astro`).
- **Style & Typography:** Frosted ground (`paper/92` / `obsidian/92` with `12px` blur) and `1px` bottom rule. Left displays the `BN · Bernardo Nogueira` serif wordmark (`20px` medium monogram + `18px`–`20px` normal name); center holds 5 `14px` `Instrument Sans` links (`Início`, `Projetos`, `Certificados`, `Blog`, `Sobre`); right keeps language switcher and theme toggle always accessible on both mobile and desktop (`44px × 44px` icon buttons). Footer quick links (`Projetos`, `Certificados`, `Blog`, `Sobre`, `RSS`) also use `Instrument Sans` (`12px`–`14px`, `min-h-11`), leaving `JetBrains Mono` strictly for the `Salvador, BA · <year>` attribution.
- **States:** Inactive links sit at `80%` primary ink; active route (and homepage IntersectionObserver scroll-spy target) shifts to `brass-ink` / `brass` at weight `500` with `aria-current="page"`.
- **Mobile Treatment:** Below `768px`, the 5 links collapse into a full-width frosted dropdown drawer (`98%` ground opacity, `1px` horizontal dividers between `44px`-tall rows, plus GitHub/LinkedIn icons) dismissed via link click, outside click, or `Escape` (restoring focus to the menu button).

### Editorial Portrait Plate & Theme Flip
The signature visual anchor of the homepage (`HeroIndex.astro`, `ThemeProfileImage.astro`).
- A sharp-edged (`0px`), zero-shadow stage (`min-h-[360px]` → `470px`, `p-6 sm:p-8`) bordered by a `1px` hairline (`15%` alpha). Behind the portrait sits crisp `0.6px`–`1px` architectural brass SVG geometry (coordinate axes, arrowheads, concentric geodesic circles, rotated ellipses, graduated ruler scale, and diagonal tangent at `30%` light / `35%` dark opacity). Under `@media (prefers-reduced-motion: no-preference)`, primary geodesic arcs execute a restrained `1.4s cubic-bezier(0.22, 1, 0.36, 1)` `stroke-dashoffset` draw-in.
- Centered above the geometry sits a museum-style passe-partout portrait frame (`w-56 h-72` → `w-72 h-[22.5rem]`, `8px` matte padding, outer `1px` brass hairline at `45%` opacity, inner `1px` ink/ivory hairline at `12%` opacity, zero drop shadow) presenting the dual theme-specific portraits (`profile-light.png` / `profile-dark.png`, `object-cover object-top`) in full natural clarity with no transparency or color wash. Toggling dark mode executes a `180deg` 3D Y-axis flip (`850ms cubic-bezier(0.22, 1, 0.36, 1)`, instant swap under reduced motion). A quiet bottom strip set in proportional `Instrument Sans` (`12px`) anchors the plate caption.

### Tabular Highlights Ledger & Career Timeline
Structured archival indexing patterns (`HeroIndex.astro`, `Experience.astro`, `ExperienceItem.astro`).
- **Highlights Ledger (`Em Destaque`):** A 4-row hairline-divided (`12%` opacity) 12-column list inside the first viewport pairing a `4`-column tabular mono metadata label (`brass-ink` / `brass`), `7`-column `Instrument Sans` title, and `1`-column `↗` indicator that nudges `2px` up-right on hover (`motion-safe`) over a `3%` ink/ivory row wash.
- **Career Timeline:** Ordered list anchored by a `1px` vertical hairline (`15%` alpha) with `10px` circular brass nodes (`4px` ground cutout ring), tabular mono period + brass institution header, serif role title, and `65ch`-capped narrative body.

## Do's and Don'ts

### Do:
- **Do** use Burnished Brass Ink (`#855c1d`) for all light-mode brass text, icons, links, and focus rings, reserving Brushed Brass (`#d6ad6e`) for dark mode and solid dark-mode CTA fills.
- **Do** keep `Instrument Sans` for all navigation links, action links, buttons, portrait captions, and `60ch`–`65ch` prose, reserving `JetBrains Mono` (`tabular-nums`) strictly for tabular dates, workload hours, counts, technical indices, email strings, and code.
- **Do** use `border-ink/50` light / `border-ivory/40` dark on outlined interactive buttons (`border-ink/30` / `border-ivory/25` on capsules; `border-ink/25` / `border-ivory/25` on border-only popovers) to meet WCAG 1.4.11 non-text boundary contrast.
- **Do** separate layout regions with `1px` hairline borders (`12%`–`15%` ink/ivory opacity) and subtle tonal shifts (`paper` ↔ `paper-surface`, `obsidian` ↔ `obsidian-surface`) with zero drop shadows.
- **Do** enforce `44px` minimum interactive hit targets (`min-h-11` / `2.75rem`) on buttons, links, footer links, linked capsules, and selects, maintain a single `<main>` landmark per page, and honor `prefers-reduced-motion: reduce` on every transition and SVG draw-in.

### Don't:
- **Don't** place `#d6ad6e` text or small icons on Warm Paper (`#f7f5f0`) or Archival Linen (`#efece4`), where contrast drops below WCAG AA.
- **Don't** add box-shadows, colored glows, glossy portrait glare overlays, gradient borders, or floating bento-box card lifts anywhere in the UI (violates The Flat-By-Default Rule).
- **Don't** set prose captions, navigation links, or action links in `JetBrains Mono`, or introduce secondary neon/teal accent colors, pill-shaped (`9999px`) primary CTA buttons, or decorative uppercase eyebrow kickers above section titles.
- **Don't** clip project grids behind absolute-positioned fade-out overlays, create duplicate keyboard tab stops on cards, or nest `<main>` elements inside `Layout.astro`.
- **Don't** use raw emoji glyphs inside UI buttons or labels; use crisp inline SVGs or `astro-icon` vectors sized to `14px`–`20px`.
