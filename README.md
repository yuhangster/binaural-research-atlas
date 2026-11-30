# Binaural Research Atlas

A static, dependency-free scientific knowledge map. Start here, then refine the visual system before migrating to a framework if necessary.

## Local preview
Open `index.html` in a browser. No installation or build step. Hash-based navigation works under GitHub Pages project URLs.

## Deploy on GitHub Pages
1. Create a new repository `binaural-research-atlas` (public only if the contents are cleared for public sharing).
2. Upload the **contents** of this directory, including `.nojekyll`, to the repository root on `main`.
3. Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save.
4. GitHub will show the deployed URL when the deployment succeeds.

## Architecture
- `data.js`: single canonical structured data registry of papers, evidence pathways, studies, exploratory questions and semantic relations. Each paper has a unique key. Add or update records here, then reference their IDs from pathways or studies.
- `app.js`: views, hash navigation, literature search, zoom and pathway highlighting, conceptual interactive envelope demo.
- `style.css`: provisional transit-inspired visual design. No external assets or libraries.
- `index.html`: document shell.
- `graph.html`: standalone paper graph (papers by year and route, arrows for paper-to-paper links, topic search and a timeline animation). It only reads `data.js`, so if it ever breaks the main atlas is unaffected.

The simple static implementation is intentionally smaller than React + TypeScript + React Flow: no dependencies, build pipeline or network calls. Migrate to a graph library if automatic layout, arbitrary edges and editing become essential. The data model can survive that migration. Current visual routes are curated rather than algorithmically laid out.

## Scope
Bilateral cochlear implants only. Bimodal (CI plus hearing aid) and single-sided deafness are out of scope.

## Paper record fields
Besides `label`, `title`, `summary`, `status`, `doi`, `source` and `review`, each paper can carry:
- `pmid`, `year`, `journal`, `citation`: from the PubMed record.
- `kind`: type of evidence (human behavior, animal physiology, model, review, EEG...).
- `plain`: a two or three sentence summary in plain language.
- `card`: `question` answered, what was `changed`, what was `measured`, `who` was tested, main `finding`.
- `strand`, `suggestedRoute`, `placement`: only on papers added but not yet placed in the framework routes.

`paperLinks` holds directed paper-to-paper links (`from` the earlier paper, `to` the later one, a `type` from `linkTypes`, and `why`). These are separate from `relationships`, which still link papers to routes and studies.

## Evidence and privacy
The initial records use the project brief as a provisional reading list. Only three publication records/abstracts were checked; remaining records are explicitly marked for verification. Review sections that lack primary-source extraction remain blank. The Laback 2011 entry is an abstract-level pilot, not a full review. The illustration is conceptual, not a faithful reconstruction or experimental data. Paper collections with unresolved citations (Dennison and Vollmer) should be split into individually verified records. No copyrighted PDFs, participant information, unpublished results, confidential grants or detailed unpublished protocols are included. Even a private GitHub repository may have a public Pages site; review both access controls before uploading private work. Keep detailed research materials in a separate private location.

## Next steps
- Verify bibliographic metadata and claims against primary publications; expand the Laback review with methods, statistics and source-linked figures.
- Refine the route-map layout and relationships; distinguish established evidence, interpretations and hypotheses explicitly in the data model as records are validated.
- Expand literature entries one at a time.
