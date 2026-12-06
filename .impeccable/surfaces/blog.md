# Surface Brief — Blog (`/blog`, `/blog/posts/*`, `/blog/tags/*`, `/blog/techs/*`)

- **Scope:** `src/pages/blog/index.astro`, `src/pages/blog/posts/index.astro`, `src/pages/blog/posts/[slug].astro`, `src/pages/blog/tags/*`, `src/pages/blog/techs/*`, `src/layouts/MarkdownPostLayout.astro`, `src/components/blog/*`, `src/components/layout/NavArticle.astro`, `src/components/layout/NavigationArticles.astro`, `src/components/ui/Tag.astro`, `src/components/ui/Share.astro`.
- **Visitor Mode:** Read (code-led per Impeccable Read-mode rules; established editorial world from `DESIGN.md`).

## Direction contract

- **THESIS:** Bernardo Nogueira's technical blog reads like an archival scientific journal and working notebook—refusing neon bento promos and shadow-stacked blog cards in favor of clear comprehension, fast search/filtering, and calm 65–70ch prose.
- **OWN-WORLD:** Inherited `DESIGN.md` editorial system: Warm Paper (`#f7f5f0`) / Deep Obsidian (`#0b0a09`), `1px` hairlines (`12%`–`15%` alpha), zero box-shadows, Split-Brass Contrast (`#855c1d` light / `#d6ad6e` dark, WCAG AA ≥ 4.5:1; outline borders `border-ink/50` / `border-ivory/40`), `Cormorant Garamond` headlines, `Instrument Sans` reading body & UI, `JetBrains Mono` strictly for tabular dates, reading time, counts, and code.
- **STORY:** Recruiters and technical/academic readers arrive to evaluate real Data Science/BI case studies and math-education articles, filter instantly by type (`Todos` / `Projetos` / `Artigos`) or keyword (`⌘K` / `/`), and read long-form Markdown cleanly with live TOC wayfinding and Medium cross-links.
- **FIRST VIEWPORT:** Editorial masthead with live publication count and archive links (`Tags`, `Tecnologias`, `RSS`), followed immediately by a 7/5 Cover Feature (`Edição de Capa`) for the latest post (clean `16:10` figure left, serif title, real summary, reading time, technologies, and action right—never text over image), leading into the hairline filter/search bar and 8-item chronological ledger with normal-flow load-more.
- **FORM:** Opção A — Periódico Editorial (Edição de Capa 7/5 + Índice Cronológico em filetes), seed: none (pinned) — "Opção A — Periódico Editorial (Edição de Capa 7/5 + Índice Cronológico em filetes)".
- **FINISH:** unreviewed and undocumented is unfinished; this build ends with `npm run build`, an independent finish review against `DESIGN.md` and `craft-floor.md`, and the honest verdict.
