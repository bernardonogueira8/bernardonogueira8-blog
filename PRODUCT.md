# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Dual primary audiences with equal weight:

- **Data & BI recruiters and hiring managers:** Evaluating Bernardo Nogueira's applied Data Science, Business Intelligence, Machine Learning, and SQL/Python projects, career timeline, and readiness for roles or collaborations, with the goal of assessing technical depth and initiating contact.
- **Academic, institutional, and educational audiences:** Peers, faculty, institutions, and students inspecting verifiable academic credentials (Lattes-aligned history, degrees, events, extension projects, and certified hours), reading technical and mathematics-education articles, and copying ABNT citations or exporting PDF records.

Secondary internal user:

- **Site owner / editor (Bernardo Nogueira):** Uses the authenticated `/admin` CMS to publish articles and project case studies and update profile metadata, career timeline, tech stack, biography, and certificates without redeploying code.

## Product Purpose

A living technical hub, personal portfolio, and verifiable academic archive for Bernardo Nogueira (`bernardonogueira8`). It exists to unify real Data Science and BI projects, long-form technical and educational writing, and structured academic credentials in a single self-managed platform.

Success means:

- Recruiters and hiring managers can rapidly inspect concrete project work, career progression, and technical skills, then reach out directly.
- Academic and educational visitors can verify credentials, filter and audit certified hours, copy ABNT references, export a printable PDF record, and learn from published articles.
- The author can keep every section current through the Supabase-backed CMS with zero code changes.

## Positioning

Unlike a static LinkedIn profile or a rigid Lattes curriculum, this site operates as a **living technical hub** where working Data Science/BI projects, in-depth technical articles, and a structured, citable academic record coexist under one roof—grounded in a multidisciplinary background uniting Data Science/BI in public health (SESAB, FESFSUS, IFBA), Mathematics Education (IFBA, PIBID, OLITEF), and Gastronomy.

## Operating Context

- Public visitors arrive via direct links, GitHub, LinkedIn, Medium, search engines, or RSS across desktop and mobile devices, in Portuguese (PT-BR) or translated into other languages for international readers.
- Academic and institutional reviewers navigate `/certificados` by category (Formação Acadêmica, Eventos & Extensão, Cursos & Certificações), year, or search query, copy ABNT citations, and print/export PDFs.
- Authoring and updates take place in the authenticated `/admin` CMS ("Studio Administrativo"), backed by Supabase, while public pages render server-side via Astro with built-in static fallbacks when database records are unavailable.

## Capabilities and Constraints

### Confirmed capabilities to preserve

- **Portfolio home (`/`):** Professional summary, active availability indicator ("Disponível para trabalho"), career experience timeline, featured project showcase (published posts flagged `project: true`), tech stack, hobbies, and contact CTA.
- **Narrative profile (`/about-me`):** Multidisciplinary pillars, Markdown biography synced with Supabase, career timeline, technical competencies, and personal interests.
- **Lattes-style academic archive (`/certificados`):** Three-section structure (Formação Acadêmica, Eventos & Extensão, Cursos & Certificações), automatic total certified hours calculation, keyword/category/year filtering, one-click ABNT citation copy, Lattes CNPq link, and PDF export via print.
- **Technical blog (`/blog`, `/blog/posts/[slug]`, `/blog/tags/[tag]`, `/blog/techs/[category]`, `/rss.xml`):** Markdown articles and project case studies with tag/tech taxonomy and optional cross-post links to Medium.
- **Self-managed Supabase CMS (`/admin`, `/admin/login`, `/admin/posts/new`, `/admin/posts/edit`):** Source of truth for posts/projects, profile and theme-aware avatars, experiences, tech stack, about-me content, and certificates.
- **Language & theme support:** Brazilian Portuguese (PT-BR) as the primary editorial language, multilingual access for international visitors (currently via Google Translate widget), and light/dark mode support.

### Technical constraints

- Astro 5 (`output: "server"`) deployed via `@astrojs/vercel`, styled with Tailwind CSS 4, with Preact integration and Supabase (`@supabase/supabase-js`) for persistence and auth.
- Public data loaders in `src/lib/` (`profile.ts`, `experiences.ts`, `techStack.ts`, `certificates.ts`) maintain fallback datasets so the site degrades gracefully if Supabase is unreachable.

### Explicitly undecided product facts

- **Canonical domain:** `README.md` points to `bernardonogueira8.vercel.app`, while `astro.config.mjs` currently sets `site: "https://bernardonogueira8.github.io"`. Confirm the canonical production URL before SEO or deployment work relies on it.
- **Multilingual mechanism:** Keeping international access is confirmed, while whether to stay with the Google Translate widget (and clean up the duplicate init script in `src/layouts/Layout.astro`) or adopt native i18n routes remains open.

## Brand Commitments

- **Name & handle:** Bernardo Nogueira (`bernardonogueira8` / `BernardoNogueira8`), Salvador, BA, Brazil.
- **Editorial language:** Brazilian Portuguese (PT-BR) primary, with international translation access.
- **Core identity pillars:** Ciência de Dados & BI (Saúde Pública / Analytics), Educação Matemática (Docência / Extensão), and Gastronomia.
- **Confirmed channels:** GitHub (`https://github.com/bernardonogueira8`), LinkedIn (`https://www.linkedin.com/in/bernardonogueira8`), Medium (`https://medium.com/@bernardonogueira8`), Instagram (`https://www.instagram.com/bernardo.nogueira8`), YouTube, email (`bernardonogueira8@hotmail.com`), and Currículo Lattes (CNPq).

## Evidence on Hand

- **Career & institutional records (`src/lib/experiences.ts`, `src/content/experience/`):** IFBA - Campus Salvador (Profissional de dados em BI, Bolsista PIBID Matemática, Extensionista Educação Financeira / OLITEF), FESFSUS / SESAB (Tecnólogo em Gestão de Sistema de Informação na Diretoria de Assistência Farmacêutica, Técnico de TI na Unidade de Saúde CIMEB), ABM Garcia Informática.
- **Academic & certification records (`src/lib/certificates.ts` + Supabase `certificates_store`):** Pós-Graduação em Ciência de Dados Aplicada à Saúde, Pós-Graduação em Matemática Financeira e Estatística, Licenciatura em Matemática (IFBA, em andamento), Tecnólogo em ADS, Graduação em Gastronomia, plus scientific events, extension projects, and technical courses with recorded workload hours.
- **Technical stack & icon assets (`src/lib/techStack.ts`, `src/icons/`):** Curated tools list (Power BI, Python, SQL, Pandas, NumPy, Seaborn, Matplotlib, MySQL, PHP, Git, Figma, Markdown, etc.) and local SVG icons.
- **Visual & project media (`public/`, `public/attachments/`):** Theme-aware portraits (`profile.png`, `profile-light.png`, `profile-dark.png`), portfolio preview (`portfolio.png`, `Animação.gif`), and real project artifacts (`California_Housing-Prices.png`, `fetal_health.png`, `Heart Disease.png`, `novosga.png`, `TABNET.png`, `Titanic_Machine-Learning.png`, and supporting screenshots).
- **Dynamic CMS content (Supabase):** Published blog posts, project write-ups, live biography Markdown, and updated certificate entries live in Supabase rather than local files.
- **Absences future work must not fabricate:** Client testimonials, employer endorsements, press logos, invented business ROI metrics, or unverified external certificate links (some fallback records currently link to LinkedIn or the Lattes root URL).

## Product Principles

1. **Dual-audience clarity:** Serve Data/BI recruiters and academic/educational visitors equally without forcing either audience to dig through irrelevant noise.
2. **Proof over slogans:** Ground every claim in real projects, technical writing, verifiable institutional affiliations, and auditable academic hours.
3. **CMS-first maintainability:** Keep Supabase (`/admin`) as the operational source of truth with resilient fallbacks so content stays fresh without code deploys.
4. **Practical reader utility:** Preserve concrete tools that make the hub more useful than a static resume—structured Lattes filtering, ABNT citations, clean PDF export, RSS, and translation access.
5. **Multidisciplinary coherence:** Present Data Science/BI, Mathematics Education, and Gastronomy as a unified, rigorous trajectory rather than disconnected identities.
