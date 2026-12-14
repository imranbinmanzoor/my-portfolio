# Project state

## Keyflow for Windows (2026-12-14)

The first card in Projects links to `/keyflow/`. The owner chose to offer the
full standalone x64 version free on the website. The Store listing is separate.
The versioned installer in `public/keyflow/` is unsigned. For future releases,
check the binary against the release SHA256SUMS, update the direct link, size,
hash, software metadata and sitemap dates, and keep the page URL stable.
The site check verifies the installer digest against the displayed checksum.

Local checks passed for the installer, the setup instructions and
the gallery. Edge viewport checks covered 320 to 1440 px. Previous production
source for rollback via the Pages workflow is `8fcb723fe53f4ea6d672202af92ea8739e7094f1`.

## Previous release

Updated: 2026-11-20. Phase: new one-page portfolio (AI benchmark engineer) replacing the
direction-A homepage and its inner pages; branch `claude/portfolio-v2` from `main` at `8f14dea`.

## SEO pass (2026-11-20)

- Owner asked for complete SEO. Details and limits in SEO_INDEXING.md. Checks: `npm run check`
  86 of 86; `tests/browser.mjs` 46 of 46; Lighthouse mobile on the local build of `/`:
  performance 97, accessibility 100, best practices 100, SEO 100.
- Published as `1602f76` (Pages run 44733373515, success). Live check: 175 of 175 served
  files byte-identical to the tested build. Live Lighthouse mobile on `/`: performance 95,
  accessibility 100, best practices 100, SEO 100 (LCP 1.6 s, CLS 0). Rollback: `ff30d9d`.

## One-page portfolio (2026-11-20)

- The owner rejected an intermediate concept, sent his current résumé and asked for a fresh
  portfolio built around it ("everything is up to you ... so that people hire me"), then asked
  for it to replace the live site. The approved draft was claude.ai artifact XLMnA3V4LEvToJ5mHcqJXy.
- Positioning comes from the résumé: mathematician and AI benchmark engineer (AfterQuery,
  Turing, Mindrift; Photomath 2021 to 2025; teaching 2014 to 2021). Every fact on the page is
  from the résumé; the research manuscript is listed without a review status on purpose.
- `/` is now one page: hero with release-check console, services, task anatomy (public example
  task in the Harbor format), experience, skills, projects, education and research, contact.
  Styles and behavior: `src/assets/portfolio.css` and `portfolio.js` (own scale, not on
  `tokens.css`; the library keeps the old design system). Fonts self-hosted under
  `public/vendor/` (Mona Sans, Geist Mono, a Noto Nastaliq subset for the Urdu name).
- `/about/`, `/work/`, `/contact/`, `/tutoring/`, `/projects/` and the project case pages now
  redirect to the matching homepage section; older homepage anchors (`#about`, `#tutoring`,
  `#work` ...) still resolve. Shared header, footer, 404 and the Class 11/12 pages point at the
  new sections. `content/projects.json` and `src/projects/render.mjs` are no longer used by any page.
- Owner approvals recorded here: the "Open to remote contract work" status and the résumé PDF
  (`/Muhammad_Imran_Resume.pdf`, the one PDF the check allows; it contains his phone number).
- New 1200 by 630 social preview image.
- Checks on this build: `npm run check` 83 of 83; `tests/browser.mjs` 46 of 46 (Chromium 153),
  including homepage widths 320 to 1440 px, keyboard tabs, contact form failures and retired routes.
- Published 2026-11-20 as `d72afee` through the Pages workflow (run 44730824165, success).
  Live check: 173 of 173 served files byte-identical to the tested build (`.nojekyll` is not
  served by Pages, as before). Rollback: `8f14dea` (the last direction-A release).

## Reset and direction (2026-10-22)

- The owner judged the live site unsatisfactory ("trash") and asked for a deep diagnosis.
  The private brief "Portfolio Reset Brief" (claude.ai artifact NvxkraDsb4VfAhxY9tMNF8)
  records the research, measured inconsistencies (25 font sizes, 14 text colours, 11 radii,
  22 button variants), a JavaScript audit and the proposed structure.
- The owner chose **direction A** and answered every open question on 2026-10-22:
  one story ("mathematics that holds up, for AI evaluation and for learners"; frontend is
  supporting evidence, not a pitch); Photomath Dec 2021 – Jan 2025; BS 2017–2021 confirmed;
  tools Python, NumPy, SciPy, SymPy, Matplotlib (not Jupyter); Mindrift project codenames must
  not appear; use the owner's photo; Arabic and Quran recitation is a one-line mention on the
  tutoring page; present the library as a sample of the method (Unit 1 of each book).
- Done in this milestone: canonical scale in tokens.css; every site stylesheet rewritten onto
  it; `tests/tokens.mjs` in `npm run check` rejects off-scale type, spacing, radius, colour
  and breakpoints (book CSS ratcheted by `tests/token-baseline.json`); hero work map and
  evidence panels aligned structurally; one 44px pill button; one page header (all inner
  page titles 32px at the same edge, book unit pages included). See DESIGN_SYSTEM.md.
- Published 2026-10-22 as `5a81008`; 161 of 161 live files verified. Rollback: `8f9cbd9`.
  Release record: DEPLOYMENT.md.
- Homepage rebuilt in direction A (published as 6a3f573; 160 of 160 live files verified; rollback 2fa7bae): greeting, three
  discipline cards, canvas-titled Work / Worked solutions / About / Contact sections; work map,
  project browser and Tools grid removed; navigation Home, Work, Library, Tutoring, About,
  Contact; photo identity; new social preview image.
- Navigation fix (owner request, after pausing the redesign concepts): the homepage became a brief of
  every page and each menu item a real page; new /work/, /about/ and /contact/ pages. See
  DESIGN_SYSTEM.md. Next step agreed with the owner: move toward the Adaptify design gradually.
- Next: sample AI-evaluation tasks for /work/ (only from the owner's own material); library shell
  (maths rendered at build time; exercise pages open on questions), Class 9 router bugs
  (skip link and #generator), and migration of book.css and the legacy book CSS.

## Audit candidate (2026-09-23) — published

The owner pushed this candidate to `main` themself on 2026-09-23 (`a211ff6`) and it went
live; a Netlify-domain redirect followed on 2026-10-03 (`8f9cbd9`). The note that it was
"not pushed or published" was out of date.

- Desktop now scrolls the document (the fixed `<body>` scroller broke keyboard scrolling and
  back/forward restoration, and WebKit did not paint the sidebar); a mask keeps the inset frame.
- KaTeX 0.16.47 and Inter 4 are self-hosted; a blocked CDN had left Class 10 as raw LaTeX.
- Skip links are first on book pages; Class 9 gains one through a build-time transform.
- Range media queries close fractional-width gaps found with Firefox device scaling at 150%.
- Homepage restructured around evidence; projects generated from `content/projects.json`;
  library separates published and planned books; US spelling; clearer edition notes; new
  monogram favicon and social image; site.css rewritten without dead rules or override chains.
- Independent mathematics audit: no errors in Class 10; three Class 9 MCQs with two correct
  options and other items logged in `docs/MATH_CORRECTION_LOG.md`, not applied (locked).
- New checks: `tests/site.mjs` (in `npm run check`) and `tests/browser.mjs` (interaction suite).
- An independent review of the candidate (22 findings) led to a second pass: Class 10 keeps
  the reading position on back/forward; Randomize stays visible after Generate; Class 9
  Practice gains the Class 10 order (one sticky return bar, Randomize above the paper, focus
  on the paper, answer key on its own printed page, page numbers); phones keep only the
  breadcrumb and exercise strip sticky; dark theme never prints; Ctrl+P on a paper prints
  like Print; contact failures take focus; tutoring links preselect the topic. Findings in
  locked content (display punctuation, spoken labels, Class 9 spellings) are logged in
  `docs/MATH_CORRECTION_LOG.md`; only TeX debris in spoken labels is removed, by a
  documented transform, with the sources unchanged.

## Previous milestone (2026-09-20)

The owner rejected separate Continuous reading pages. Canonical Class 10 exercise URLs
now prerender the existing book UI and use its shared renderer/runtime. No mathematical
source or bank data changed. Mobile navigation spans the full panel; header depth and
sticky breadcrumbs share a measured offset. Homepage audience paths, scientific/AI
toolkit, social metadata and a custom 404 are included. See SEO_INDEXING.md, SEO_UX_REVIEW.md
and HOME_PATHWAYS_QA.md for scope, evidence and explicit limitations.

Candidate checks: npm run build and npm run check passed 64 checks; two builds produced
82 identical output files across 27 HTML routes. Source digest:
e3cea1766ca913c7aed93428d91fc020caaf8a27a227cd41a8adb040fd9f7f6e. Browser checks include both books at five responsive widths,
legacy/deep links, search, history, review, Practice and no-JavaScript reading. Fresh A4
PDF verification is unavailable on this browser host. Class 9 crawl-size reduction and
Search Console remain follow-up work. Live release identity will be recorded after Pages.

Immediate rollback: c8dc702bcd8a9ad7c776aa7d8d5cb00e699b1eed, the previously published SEO
foundation (Pages run 35483735643, digest 958ccc00f33b2bfd2e1ba74f56b8c7c543c88bcf96c8f6eb8fa450c2db505af4).
Earlier fully byte-verified fallback: 6128616b94f7d1366d818e1fe6b74d8c2d144407, digest
4d8cb3dc3f0cd9af18052825b6148f74791f9c525da58756f9487a33b072ea8a.

## Accepted baseline and authority

- Pre-pilot production/recovery commit: `7a2d89409c81312b0439727e18dd93724357968e`.
- Repository: `imranbinmanzoor/my-portfolio`; domain: `imranbinmanzoor.com`.
- Working branch: `codex/original-design-foundation`, branched from documentation
  milestone `4963915` after the broader redesign release.
- Pre-existing untracked file: `PORTFOLIO_MATH_CODEX_BRIEF.md`; preserve without staging.
- User authorizes routine engineering and local commits. On 2026-09-19 the owner requested
  publication of the broader redesign and gave standing approval: "whatever new update,
  push it live to visualize". Publish completed, checked website updates and verify live
  without another publication question. This supersedes the earlier per-release approval
  requirement. Live visual review does not imply final acceptance of the direction.
- The read-only audit task **Full website audit before redesign** completed before any
  implementation. Audit task ID: `01a0b80d-e741-7533-b84d-854aac1f80da`.
  Its final report is the baseline evidence, not a fresh audit by this task.

## Audit evidence and implementation priorities

1. Root HTML contains patch text and an embedded older Class 10 document. Production
   matches it and is in quirks mode. Recover the intact portfolio without losing real content.
2. Homepage/library claim three Class 10 units; current book has only Complex Numbers.
3. Class 9 has only rendered SVG mathematics; the original authoring pipeline is absent.
4. Class 10 JSON, TeX, CSS, and runtime can be extracted, but its original assembly sources
   and tests are absent. Preserve edition/provenance and saved-paper identities.
5. Both books lack return navigation. Mobile menu focus escapes. Class 10 search shows
   raw TeX. Old `#unit-1` bookmarks fail. Canonicals are missing on the books.
6. No build/check/preview workflow or public-output boundary exists.

The audit found one published unit in each book: Class 9 Real Numbers (367 bank items),
Class 10 Complex Numbers (388 bank items). Remaining contents entries are not published.
Historical Class 10 at `ff3fe31` has Units 1–6; `7dcf3a5` has Units 1, 2, 6. Those revisions
remain recoverable in Git; restoration requires content comparison and mathematics review.

## Source strategy for the pilot

Recover separated sources into `src/`, book data into `content/books/`, static assets
into `public/`, and build an allowlisted `dist/` locally. Preserve the tracked production
snapshot at root. The approved release uses a Pages workflow that builds and publishes
only `dist/`; root publishing would otherwise serve the old snapshot and expose source files.
Do not restore repository-root publishing while `main` contains these source files.

Class 9 SVG preservation does not reconstruct its missing LaTeX or certify its mathematics.
Class 10 uses an extracted compatibility runtime during the pilot. The subsequent approved
rollout will consolidate the reusable book/practice interface across books incrementally.

## Completed pilot history

- Repository instructions and audit handoff read; production baseline observed in Browser.
- Dedicated branch created; pushed to GitHub and fast-forwarded into `main` after approval.
- Recovered the intact homepage and separated page sources, book data, styles, runtimes,
  static assets, and generated output. Build has 20 HTML routes and 52 output files.
- Extracted shared Practice selection/serialization and UI modules without changing
  bank identities or paper compatibility. Cross-book UI consolidation remains incremental.
- Added `npm run build`, `npm run check`, and `npm run preview` with no package install.
  Preview serves only `dist/` at `http://127.0.0.1:4173/`.
- Fixed malformed homepage output, availability claims, missing project/legacy routes,
  book return navigation/canonicals, raw-TeX search, legacy unit bookmarks, menu focus,
  anchor history/focus, and narrow-screen overflow.
- Completed the four-screen pilot: portfolio home, library, Class 10 Exercise 1.1 and
  Practice. The owner requested a portrait-free alternative, corrected location to
  Layyah, and required standard LaTeX typography. The hero now contains an original
  interactive complex-plane study integrated with the page palette and KaTeX fonts.
  Personal copy is calmer and grounded in project/public evidence; see PROFILE_AND_VOICE.md.
- Follow-up precision pass standardized card gaps, aligned proof footers and field heights,
  inset the dropdown arrow, corrected root-relative anchor focus/offset, and verified
  genuine italic fonts with synthetic slant disabled.
- Local milestone `cf82aef` saved the recovered sources and tested pilot. The owner's
  subsequent width feedback led to shared 1180px desktop frames (1100px inside gutters)
  for book contents/navigation and Practice settings; lesson and paper reading widths
  remain narrower intentionally. This refinement remains part of the visual pilot.
- Final automated checks: 35 passed, zero failed. Two builds: 52 byte-identical files.
  Four screens at four viewport widths, keyboard/search/paper/key checks, and A4 proofs
  inspected. Exact evidence, build identity and limitations: `docs/PILOT_QA.md`.
- Existing authored book data and Class 9 reading SVGs remain unchanged. Their preservation
  does not certify mathematical correctness. The approved pilot is now published.
- Initial release `54e7efe` deployed successfully. Live byte comparison found that zlib's
  gzip header recorded Windows versus Linux in its OS byte. Release `1478f06` normalizes
  that informational byte to RFC 1952's unknown value. The decompressed bank is identical;
  all served files now match across the two build platforms.

## Broader redesign — published history

The owner requested a real redesign instead of a consistency-patching pass.
The published implementation now includes:

- A fresh work-led homepage: original mathematical study, selected projects, research
  ledger, teaching, background and contact; repeated overview grids removed.
- Shared typography, colour, appearance, header and footer; distinct layouts for the
  library, project index/case studies and tutoring.
- A common book-overview renderer and Class 9 catalog metadata. Reading SVGs, authored
  Class 10 JSON and both banks remain preserved.
- Desktop section rails for both books, horizontal navigation on smaller screens,
  search placement, and Practice theme/control integration.
- Upright named operators in rendered Class 10 math; underlying content identity and
  paper serialization remain unchanged.
- Obsolete pilot styles removed. Historical root files and the owner's brief untouched.

Evidence: docs/REDESIGN_QA.md. Direction: docs/REDESIGN.md and docs/DESIGN_SYSTEM.md.
The deployed rollback point remains 1478f06bfc0a8aa679564497bb2c94f2a31b8034.
Published through the checked Pages workflow on 2026-09-19 for the owner's live review.

## Original design foundation — current work

The owner found the published design too typical and supplied their own older, unfinished
portfolio. They explicitly requested minute visual, responsive and JavaScript inspection,
including mobile scroll behavior. Its character is the new visual foundation; the earlier
blue direction is no longer the aesthetic target.

The archive was extracted without modification under ignored `.local/` and previewed on
loopback port 4180. Inspection covered all nine pages, 137 page/viewport observations,
145 default/hover control pairs, keyboard/navigation behavior, galleries, card disclosures,
all four JavaScript files and locally simulated contact-form states. Exact evidence,
working behaviors, reproducible defects, design decisions and limitations are recorded in
`docs/ORIGINAL_DESIGN_REVIEW.md`. Raw records are in ignored `test-results/`; screenshots
and a local visual atlas are outside public output. Native physical touch remains untested.

No production sources or archive contents changed during the reference inspection. At that checkpoint, production was `055b4c078c82c935818541dbce21b44e604c7135`; use this as the immediate recoverable
source for the next design implementation. The earlier rollback remains documented above.

## Foundation implementation — published for review

The original-inspired personal sidebar, neutral panel system, compact homepage, shared
library/book overviews, reading/Practice surfaces, project cards and tutoring are implemented.
Follow-up owner feedback is incorporated: aligned desktop scrolling frames; shared reading
gutters; one search border and correctly hidden clear control; compact persistent breadcrumbs
and a compact question marker; prominent book entry and contact success; connected discipline
details without duplicate headings; stationary action labels; tighter book/tutoring introductions and consistent footer spacing.
Authored book content and banks remain unchanged. Worked-key print fragmentation is fixed.
The initial foundation release opened with an explorer of odd-number patterns, tangent slopes and coin probabilities instead of a complex-number-only artifact. Its mathematical models have independent checks; deeper explanations are compact. Shared introduction typography is measured across catalogue, project, tutoring and book pages.

Current evidence is docs/FOUNDATION_QA.md: 43 checks pass, 63 reproducible output files,
40 representative route/viewport observations, final changed-state checks and inspected A4 proofs. This foundation is now published; the release identity and live verification are recorded above.

## Next checkpoint

The project detail redesign and the subsequent navigation/footer refinement are
published and verified. Both books retain mobile/tablet exercises and question context,
with compact controls; all footer panels are separated consistently. Evidence:
docs/PROJECT_CASE_REVIEW.md and docs/STICKY_NAV_FOOTER_QA.md. Continue from the
verified release above; live review is not final aesthetic acceptance.

The hierarchy revision is published; the explorer follows the library catalogue and its
assets are absent from the homepage. Evidence: docs/HOMEPAGE_HIERARCHY_QA.md.

The owner clarified a tech-first identity and requested a better connected-work artifact
and About section. The candidate now has AI & research, Code, Mathematics and Teaching
tabs beside the compact desktop introduction, after the role cards on phones. Measured
connectors avoid labels; contact controls align with the map's bottom. About is personal
and shares aligned typography with the factual contributions panel. Local visual and
keyboard evidence: docs/HOME_WORK_MAP_QA.md. The revision is published and verified: all 64 public files match, source/private exclusions return 404, and live Browser confirmed desktop/mobile map selection and responsive ordering.
Do not restore an attention-dominating mathematics question above professional work.

Continue visual refinement from owner feedback while retaining the verified release and its rollback point. Keep the static build and recovered content/runtime boundaries.
Use verified current biography, keep Layyah, and do not restore the old portrait without
a new owner instruction. Give the mathematical artifact a deliberate place in the new
composition. Validate the new pilot and publish checked website updates for live review
under the standing approval. Publication does not mean final aesthetic acceptance.
The separate mathematics work still includes independent editorial/correctness review,
Class 9 authoring-source recovery and further shared Practice/renderer consolidation.
A visual redesign does not complete those tasks.

After the website is complete, revise the owner's LinkedIn profile using accepted
positioning and verified facts. No LinkedIn profile edits have been made.
