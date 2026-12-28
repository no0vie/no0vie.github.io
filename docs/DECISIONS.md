# Decisions and phase log

## Resume navigation and contact experience (2026-12-26)

- Resume-only section navigation remains after Hero in the document flow and becomes sticky at the measured global-header height. A `ResizeObserver` publishes `--site-header-height`; no duplicate hard-coded header height is used.
- ScrollSpy updates only the active visual state and never writes browser history. The existing six section IDs/order remain canonical; the Highlights block remains intentionally unlisted.
- The global header receives a non-interactive, opaque pseudo-element above its border to cover elastic overscroll without changing layout or disabling overscroll. The layer includes the top safe-area inset and remains below the header stacking context.
- `ContactLauncher` is a single resume-route instance. The About button opens that instance rather than mounting a second panel. Contact links use the existing approved Telegram, WhatsApp QR and GitHub URLs, and the single Email link uses the one owner-confirmed recipient `eugene.malin765@gmail.com` with locale-specific templates.
- No analytics service exists in the project, so no new analytics integration was added. Clipboard failure is reported only after the operation fails; the panel is non-modal and does not lock scrolling.

## Career publication policy

- Canonical career content lives in `src/content/`; documentation and tests must not retain rejected drafts or private editorial context.
- Test approved public wording and behavior without quoting unpublished alternatives. Keep publication approval scoped to each independent achievement.

## Release-readiness validation scope (2026-12-01)

- Keep repository-local linked worktrees under `.worktrees/` outside the root ESLint traversal: each is an independent checkout and must be validated in its own worktree and dependency context. Do not exclude production sources, tests, or the root `examples/` path from the current repository's lint scope.
- Preserve `eslint .` as the single root lint entry point and add only the narrow `.worktrees/**` ignore. This restores local/CI parity without disabling rules, editing historical examples, or changing CI jobs.

## Content stabilization and development governance (2026-12-01)

- Classify this iteration as Sensitive because it changes public commercial case-study content and confidentiality controls. Keep implementation isolated on `chore/portfolio-content-governance`; first push requires explicit owner approval. PR and merge remain controlled stages, and merge approval may include the disclosed automatic GitHub Pages deployment that follows a successful `main` workflow.
- Use `docs/DEVELOPMENT_CONSTITUTION.md` as the reusable policy for stability, Spec-Driven Development, branch isolation, reviewability, engineering ownership, privacy, verification, publication control, reversibility, evidence, and Lightweight/Standard/Sensitive process levels.
- Require a Pre-Push Security & Confidentiality Review of the complete base diff, all new commits and intermediate versions, messages, proposed PR text, and generated public artifacts. Sensitive changes require preliminary analysis plus a proposed independent second review before the first push.
- Keep the three MTS landing-page achievements independent: the AI-assisted event landing page, reliability work on an existing service, and adaptation of shared solutions to personal-data requirements. The reliability case publishes only generalized implementation detail, an owner-confirmed and explicitly attributed post-release observation, and the owner's successful control check. Treat possible product identification from combined public facts as an owner-accepted residual risk; do not add links between named products and operational circumstances.
- Use the owner-confirmed FRUCT period `2015-10`–`2016-12` with exact month precision. Continue deriving resume, Evolution, clipboard export, metadata, and PDF content from canonical typed records.

## Responsive header and navigation Quick Fix 01 (2026-11-27)

- Keep menu state local to `App`; reset it with one cleaned-up `resize` listener when the viewport crosses above the existing 760 px CSS breakpoint. Do not persist or globalize this transient UI state.
- Keep one typed navigation configuration for desktop and mobile. Stable item IDs own the optional `beta` status, so localization, URLs and active-route detection remain independent from the badge.
- Keep the locale link outside the collapsible `nav` and reuse the existing localized route helpers, including Study Flow query synchronization and Notes fallback behavior. Theme persistence remains owned by the existing `ThemeButton`/`localStorage` mechanism.
- Use minimal inline decorative SVG paths for hamburger/close states because the project has no general icon dependency. The semantic button owns localized labels, expanded state and focus restoration.
- Preserve the existing 760 px breakpoint. Visual and automated checks at 759/760/761 px showed no need for a breakpoint change.
- Keep Evolution as a circular 44 × 44 px icon-only control at every breakpoint. Explicit fixed dimensions and `flex: 0 0 44px` prevent shared navigation rules from deforming it.
- Keep the shared header sticky with the existing background token and a local stacking context, so the wordmark and controls remain available after the page title leaves the viewport.

## Study Flow Phase 2R — R0 evidence and provisional quarantine (2026-11-23)

- Captured current commit/toolchain and a dated, non-overwriting lint failure log and metadata-only exact-byte registry check in `docs/study-flow/readiness/`. These are R0 evidence, not runtime remediation or release acceptance. Concurrent application/test edits made the fresh lint result time-specific; do not replace previous audit counts with an unqualified new baseline.
- Recommend retaining the untracked `examples/` privately without execution, import, publication, deletion or silent lint exclusion until the owner agrees an immutable archive, rights and CI/lint boundary. This is a **provisional hold**, not approval to publish or to archive elsewhere. All 26 text hashes and 93 fragment ranges match the dated registry snapshot; rehash before any pilot.
- Keep Phase 2 navigation/UX reliability distinct from Phase 2 Full original-source migration, as already specified; neither gets new acceptance from R0. Subsequent R1/R2 runtime/provenance changes passed targeted checks, but R3, migration, legacy pilot and extraction remain separately gated. See `docs/study-flow/readiness/READINESS-REPORT.md` for actual gate results and owner questions.

## Study Flow handoff cleanup (2026-11-22)

- Remove only the completed one-off project-status audit request after consolidating its findings and open checks into the checkpoint reports. Preserve the unfinished integration specification, partially completed execution handoff and all legacy examples; topical overlap is not proof of application integration.
- Record the full removal/keep inventory in `docs/study-flow/FILE-DISPOSITION.md`. Update active handoff references; retain historical snapshot filenames in the provenance registry. No source, progress, routing or publication-policy changes.

## Study Flow audit checkpoint (2026-11-22)

- Follow the handoff's audit-first gate: no production changes, legacy publication or extraction until Phase 2 acceptance and source clearance are explicit. Full migration remains incomplete; navigation stabilization is not a substitute.
- Record current evidence in `docs/study-flow/STATUS-AND-FUTURE-REPORT.md`, with separate architecture, fragment-registry and browser appendices. The 26 untracked examples contain 93 fragments; 11 filename/subject mappings differ from the supplied static report. Identify candidates by current path/hash, not the old filename mapping.
- Keep the portfolio deployment for now. A package/workspace boundary (like the existing build-time brnchly integration) and separate deployment are distinct future decisions, not authorized refactors.
- Preserve all IDs, routes and progress keys. Report lint and runtime failures without suppressing them; prioritize hydration, guarded storage acquisition, persisted history/resume semantics and provenance validation in a separately scoped test-first increment.

## Documentation cleanup (2026-11-19)

- Removed the completed five-file Study Flow navigation refresh task package. Its lasting navigation policy is recorded below; historical verification and still-open checks are consolidated in `docs/QA.md`.
- Removed the completed initial implementation phase instructions from `SPEC.md` and `AGENTS.md`; retained product constraints and approved facts used by the career-update workflow.
- Retained `STUDY_FLOW_SPEC.md` with an explicit partially implemented status: navigation stabilization and added tracks do not complete the original full source migration. Historical logs remain evidence, not current task instructions.

## Restore preparation and notes navigation (2026-11-19)

- Restore bilingual Preparation and Notes links in the shared site header, including the résumé, using existing localized routes and active-page semantics. Full learning content remains outside the résumé body and print layout.
- Reuse the existing responsive menu; do not add dependencies, duplicate content or change route/storage contracts.

## Study Flow — Phase 2 navigation stabilization (2026-11-19)

- The canonical session URL owns `card`, bounded integer `seed` and optional `mode`; persisted `study-flow:v1` owns progress only. Missing or invalid URL state is normalized with `replaceState`, while explicit card/seed navigation uses guarded `pushState`. Browser Back/Forward never creates a new history entry.
- URL details: `seed` is a decimal integer in `0..2147483647`, defaulting to `1`. A valid `card` overrides saved progress; an omitted `card` resumes the saved card, while an invalid card selects the first card. Explicit card moves and seed regeneration push history; mode changes replace it. First/last boundary moves are no-ops. Locale navigation retains query state.
- Existing session/card IDs, routes and `study-flow:v1`, `interview-lab-progress-v1` and `interview-lab-progress-v2` keys remain unchanged. No content migration or storage-version change was required.
- Locale switching on a Study Flow session preserves its canonical query state. Keyboard and swipe navigation ignore interactive controls, text selection and vertical touch intent; explicit completion closes its controls after one confidence event to prevent accidental duplicates.
- The macOS editor terminal sandbox blocks Chromium Mach rendezvous registration. Browser/PDF checks therefore require an approved unsandboxed run; this is an environment limitation, not an application build exception. The unsandboxed production build, five targeted Study Flow E2E cases and the full 48-test browser suite passed.

## Study Flow — Algorithmic Patterns & Problem Recognition (2026-11-15)

- Audited the canonical preparation, Interview Lab and Study Flow layers before adding content. Classical interview patterns were absent; only exercise `08` (`groupBy/indexBy`) overlaps HashMap practice, so it is linked as provenance rather than copied. Event Loop, backend queues and architecture graphs are not treated as algorithm-pattern coverage.
- Added one typed canonical catalog with 18 P0–P2 patterns and 30 bilingual problems. Each problem records its primary and accepted alternative patterns, constraints, edge cases, hints, TypeScript solution, complexity, trade-offs and tests; prompts are original summaries rather than copied commercial-platform statements.
- Added 18 stable 15-minute sessions to the existing Study Flow. Learn, Recognize and Solve share the existing `/interview/session/:sessionId` route; `?mode=recognize|solve` is a progressive-enhancement deep link, while old URLs remain Learn mode.
- Recognition feedback accepts every declared valid pattern rather than comparing only with one reference answer. Free-form explanations are self-checked against visible criteria and are not persisted or presented as AI scoring.
- Extended validated `study-flow:v1` records compatibly with bounded algorithm attempts and five remediation classes: pattern recognition, suboptimal approach, implementation, edge cases and complexity. No existing session/card ID was changed and no previous progress is erased.

## Study Flow — Senior Software Engineer Interview Sprint 2026 (2026-11-15)

- Audited the existing Study Flow, canonical preparation/practice layers, Engineering Notes, routes, localStorage migration, ranking, RU/EN model, unit/E2E coverage and static GitHub Pages generation. The repository remains one Study Flow; all ten existing session IDs, card IDs, routes and `study-flow:v1` records remain compatible.
- Added sixteen bilingual 18-minute sessions to the same catalog: three Web Fundamentals, four PostgreSQL, four backend architecture/reliability, two production performance, two behavioral leadership and one optional Rails reference. Every added session has priority, prerequisites/relations, concise theory, a structured diagram with text alternative, practice, progressive hints, a reference solution, pitfalls, senior follow-ups, self-check and an authoritative source.
- The Message → Email sequence progresses from transaction boundaries through jobs/delivery semantics to Transactional Outbox and idempotency/resilience. It explicitly preserves the distinction between database commit and queue delivery and does not claim exactly-once delivery to an external email provider.
- Added `senior-software-engineer-sprint-2026` as a curated November–December route. P0/P1 sessions are included without adding the P2 Rails reference to the daily route. Existing AI sessions are reused rather than duplicated; their canonical 22-topic/four-exercise track remains intact.
- Behavioral examples are templates anchored only in verified résumé facts. Free-form personal answers are deliberately not persisted by the public site because `STUDY_FLOW_SPEC.md` excludes sensitive free text from default localStorage; users are directed to private notes.
- New catalog validation covers priorities, unique card IDs, required practice/solution cards for new domains, relation integrity and prerequisite-cycle detection. Existing broad content gaps remain: the original exercises `02–15` still need full contract/implementation/test/review session chains, and the seven compact canonical topics still require deeper reference-layer rewrites.

## Resume 2.0 — AI-first Engineering and RU/EN parity (2026-11-13)

- Audited the shared typed source, SSR routes, project and case records, clipboard exports, print CSS, PDF generation and tests. RU and EN use the same localized records; the source already had equivalent current experience and current Pantry, Magic Ball and brnchly descriptions. The reported live date mismatch is not present in source: both locales derive `profile.updated` and PDF filenames from one value, so an older EN date indicates a stale deployed artifact rather than a second locale record.
- Expanded the bilingual About copy and MTS Web Services experience with owner-approved AI-first Engineering and Spec-Driven Development practices. Wording keeps the Senior Software Engineer positioning, retains human ownership of architecture and quality, and makes no company-wide adoption, autonomy, cost or delivery-speed claim.
- Added a compact Engineering Practices group. It contains only practices approved for publication; learning topics such as RAG, MCP, LangChain and vector databases are not presented as résumé competencies.
- QA Flow remains unpublished. The repository confirms Playwright usage and educational AI-agent material, but does not confirm the commercial workflow's implemented scope, production status, automated test generation or repair behavior. Revisit only with implementation evidence reviewed under the project's publication process.
- Updated the canonical content date to `2026-11-13`; both locale pages and generated PDF filenames continue to derive from that single field.

## Versioned pre-push validation (2026-11-13)

- Keep the local push gate in the tracked `.githooks/pre-push` file and configure `core.hooksPath` during non-CI dependency installation. This avoids relying on unversioned per-clone files under `.git/hooks`.
- The hook runs the same complete `npm run validate` pipeline expected before publication: formatting, lint, strict typecheck, unit tests, production build and all Playwright tests. CI retains its explicit steps and skips local hook installation.
- Interview Lab E2E coverage asserts the canonical 19-exercise catalog so content additions cannot leave an obsolete catalog count unnoticed.

## Study Flow — AI Engineering track (2026-11-13)

- Added AI Engineering to the existing bilingual Study Flow rather than creating an independent learning UI. The canonical reference layer contains 22 interview questions grouped into Basic, Middle and Senior levels across six modules: LLM Fundamentals, RAG, AI Agents, AI Architecture, AI-first & SDD, and Production AI.
- Full answers, explanations, TypeScript examples where applicable, mistakes, follow-ups, related topics and verifiable sources live in `preparation-ai-engineering.ts`. Study Flow cards derive their short/detailed text from this layer; Engineering Notes remain unchanged and contain no duplicate AI articles.
- Added four canonical full-length exercises (`16`–`19`): simple RAG, bounded tool-calling agent, TypeScript AI Gateway SDK and AI eval suite. The browser does not call an LLM or execute arbitrary learner code; exercises use injected adapters and deterministic fixtures.
- Added six stable AI session IDs. Each session remains 15–20 minutes, has a self-check, source provenance and an architecture diagram with a textual alternative. Existing Phase 1 IDs and `study-flow:v1` progress records are unchanged, so no progress migration is required.
- Agent material explicitly treats model actions as untrusted proposals. Authorization, budgets, stop conditions, approval, validation and observability remain deterministic orchestration responsibilities; no claim of full autonomy or error-free operation is made.
- Technical sources include the Transformer and RAG papers, ReAct, MCP specification, NIST AI RMF and OWASP guidance. Provider-specific behavior is not presented as a universal guarantee.

## Recruiter-focused project cards (2026-11-06)

- Rewrote Pantry, Magic Ball and brnchly summaries around their product purpose and implemented capabilities, with equivalent RU/EN copy. Category, product description and factual stage are rendered separately; brnchly retains the concise `v1.0 release candidate` status without npm-publication commentary in the card.
- Kept the audited technology stacks and repository links. GitHub repository metadata, Pages API responses and expected `no0vie.github.io/{pantry,magic-ball,brnchly}` URLs were checked on 2026-11-06; no working public deployment was found, so no demo link was invented.
- Removed Riply and Cave Escaper from the main résumé project grid while preserving them in the full projects catalogue under a separate “Experiments and concepts” section. Their cards describe only the product concepts and do not present missing implementation as the main message.

## brnchly project publication (2026-11-04)

- Added the bilingual brnchly project record and verified repository URL to the canonical content/allowlist. Public README at https://github.com/no0vie/brnchly confirms a framework-independent TypeScript core, React renderer, browser editor and v1.0 release-candidate status; npm publication and standalone deployment are not confirmed.
- The existing portfolio integration (`buildCareerGraph.ts`, `CareerGraph.tsx` and pinned vendor packages) confirms résumé-derived graphs, zoom, selection and playback. These are observed implementation facts, not adoption or performance claims. No project dates, metrics or external demo URL are inferred.
- Keep stage `in-progress`; reuse the canonical summary on the résumé, projects index and PDF rather than adding a separate content copy. No graph behavior or dependencies change.

## Career graph / brnchly integration (2026-10-29)

- Canonical résumé data remains the only career source. A bilingual stable skill registry and `experience[].skills` references extend the existing strict Zod model; the pure adapter generates EvolutionGraph schema v2 without React, DOM, storage or network access.
- Canonical experience IDs are `fruct`, `tensor`, `yandex-market`, and `mts-web-services`. Graph nodes use `${stageId}:${skillId}`; repeated confirmed skill usage creates evolution edges only between consecutive confirmed appearances.
- The portfolio owns career semantics: three configured lanes, four semantic branches, visibility and explicit relation metadata. brnchly remains unchanged and receives only its universal public graph model.
- Unpublished brnchly core/react `1.0.0` release candidates are integrated as checked-in immutable npm tarballs under `vendor/brnchly/`. This keeps GitHub Pages/CI reproducible without sibling checkouts and avoids private package imports or copied renderer source.
- The renderer is a lazy client-only enhancement on the existing Evolution route. Complete server-rendered stage text remains available without JavaScript and in print. Existing theme tokens map to public brnchly CSS variables; playback uses `createPlaybackPlan`/`snapshotAt` and is reduced-motion aware.
- The audited brnchly `readonly` prop is currently not an enforcement boundary. Production read-only behavior therefore uses `editingEnabled={false}`, omits all edit/connection callbacks, and retains only selection, camera, details, fit and playback interactions.

## Study Flow — Phase 0 audit and Phase 1 vertical slice (2026-10-29)

- Audit confirmed 16 theory topics, 15 exercises and six learning paths across three canonical layers: Engineering Notes/adapted topics, compact preparation topics and structured exercises. Full source articles, hints and solutions remain available under `/interview/topics`, `/interview/practice` and `/notes`.
- `/ru|en/interview` is now the Study Flow entry; static `/ru|en/interview/session/:sessionId` deep links are generated for GitHub Pages. Existing topic, practice, path, note and legacy exercise URLs remain compatible.
- Phase 1 deliberately contains four complete sessions rather than a superficial full migration: `browser-event-loop` → `browser-event-loop-mechanics` + `browser-event-loop-prediction`; exercise `01` → `browser-event-loop-prediction`; `browser-rendering-pipeline` → `browser-rendering-critical-path`; `react-fiber` → `react-fiber-render-commit`.
- Sessions contain 4–5 cards and total 17–18 minutes including one explicit reflection/navigation minute. Viewing the last card does not complete a session; completion is an explicit action with confidence or a separately recorded skipped self-check.
- `study-flow:v1` is runtime-validated and stores stable session/version records, last card, visits/completions, confidence, due date and queue history. Legacy v1 ID and v2 slug progress for exercise `01` migrates to the prediction session; unrelated exercise progress stays in its existing key until those sources are migrated.
- Recommendations are deterministic: blocked prerequisites sort last, due reviews first, then new sessions and completed material. Review intervals are transparent defaults (1/3/7/14 days), not claimed as scientifically optimal.
- The Event Loop generator is deterministic by integer seed, has a validator/oracle and is tested over 100 seeds. Its variant space is intentionally finite; no runtime LLM, API or arbitrary code execution is used.
- Phase 2 full migration is not complete. Independent follow-ups: migrate remaining Browser/React content; deepen all seven compact topics before migration; split exercises `02`–`15`; add broader generators/variant banks; calibrate durations with actual learners; finish full taxonomy/concept graph and localized editorial learning paths.

## Phase 0 — audit (2026-10-22)

- Repository contains a Foundation/jQuery HTML placeholder, README, license and implementation instructions; no package manager, tests, assets or reusable components.
- Existing staged changes were present in LICENSE, README and index.html. License is preserved; replacing placeholder index and README is part of the requested implementation. No commits or index changes will be made.
- Use React + strict TypeScript + Vite, Zod, Vitest, Playwright, ESLint; plain token-based CSS avoids unnecessary styling dependencies.
- Generate complete static HTML for each known localized route, with small client enhancement. GitHub Pages serves directory index files; unknown paths use a real 404 page. Support configurable base path.
- Public data is an allowlisted, runtime-validated source. No private notes or rejected metrics enter the application. Omit numerical performance claims pending explicit approval. Contact email/phone omitted.
- Use the provided verified career facts only. GitHub project publication status and design reference access remain to be audited; no project cards until verified. No claim of Figma reproduction.
- Initial audit withheld English proficiency, contacts and project stages pending owner review. On 2026-10-22 the owner approved two email addresses, Telegram, self-assessed English B1, Pantry and Magic Ball as in-progress repositories, and Riply/Cave Escaper as future Telegram-bot concepts. The unknown A/B outcome and AI workflow rollout remain unpublished.
- Phase order: content → resume → export/deploy validation → case studies → optional evolution → final QA. Core validation completed before optional work; Evolution remains disabled by default behind `ENABLE_EVOLUTION`.

## Phases 1–3 — content, resume and publishing

- The Zod-validated bilingual content model is the canonical source for public identity and career text. The name already present in the repository's public `index.html` is treated as verified; email and phone remain omitted.
- React pages are server-rendered to complete static HTML. JavaScript enhances themes, mobile navigation and optional controls but is not required to read the resume.
- Build-generated A4 PDFs use selectable text. Internal links are rewritten from the temporary print server to `SITE_URL` + `BASE_PATH` before printing.
- Metadata includes localized canonical/hreflang links, PNG OpenGraph previews and Person/Occupation JSON-LD.

## Phases 4–5 — case study, projects and Evolution

- Publish one bilingual campaign-wizard case based only on confirmed facts. Omit confidential financial details, customer identities and unsupported comparative metrics.
- GitHub API audit found public repositories, including `magic-ball` and `pantry`, but repository existence alone does not verify release status or suitability; the public projects index therefore remains an honest empty state.
- Evolution is a CSS/SVG-free factual timeline with keyboard enhancement and a complete static fallback. It is disabled by default and has no cost on resume routes beyond a tiny separate lazy chunk when enabled.
- The Figma reference returned HTTP 403 during audit. The implemented design is original and does not claim pixel parity or reuse copyrighted assets.

## Phase 6 — QA

- Mobile Lighthouse measurements, screenshot review and PDF review are recorded in `docs/QA.md`.
- Dependency audit was cleared by upgrading Vitest to the compatible patched 4.1.12 release.
- Live GitHub Pages behavior and cross-browser rendering remain deployment follow-ups.

## Recruiter content update (2026-10-22)

- Historical decision, superseded by Portfolio v4: positioning was `Senior Software Developer` / `Старший разработчик ПО` to avoid implying formal people management while retaining seniority.
- Superseded by Portfolio v4: the campaign-wizard result now preserves the approved causal chain from extensible architecture to 1–2 working days including post-testing fixes, compared approximately with a two-week sprint in an existing implementation of similar functionality. This is not a controlled benchmark or multiplier claim.
- The outcome-less address-button A/B experiment was removed; general participation in product A/B experiments remains.
- Pantry and Magic Ball link only to audited owner repositories. Pantry is marked released because its public version is complete, while its evolution into a platform remains explicitly planned; Magic Ball remains in progress. Riply and Cave Escaper have no links and are explicitly marked concepts.
- The owner approved `eugene.malin765@gmail.com`, `evgeniys-nov@yandex.ru`, `https://t.me/no_0vie`, and the WhatsApp QR URL `https://wa.me/qr/XFZZQSNXJCSBL1`. No phone number is published.
- About and each employer expose accessible plain-text copy controls for reusing resume content. Copy controls are enhancements and are excluded from print.
- Skills are grouped by current core, architecture/state, testing/tooling, backend/data and prior specialized experience; no proficiency percentages are used.
- The visual system uses an original brighter blue-and-white palette inspired only by the requested science-fiction mood. No Star Wolves/InoCo assets, trademarks or interface elements are copied.
- Purpose-built social cards use the owner-provided portrait. `npm run assets:og` regenerates them together with a theme-aware favicon from the accepted blue palette, preventing the retired green icon from drifting from the visual system.
- Availability is stored as a typed manual record and rendered without an external link or synchronization dependency.

## Portfolio update v4 (2026-10-22)

- Historical baseline: FRUCT was initially recorded with approximate internal dates and public year-only rendering. The owner-confirmed `2015-10`–`2016-12` exact period and localized month rendering supersede that baseline as of 2026-12-01. It precedes Tensor and includes no invented tracker, customer, scale or commercial outcome.
- Added Tensor scholarship/Tic-Tac-Toe as a typed non-employment milestone. The URL `https://github.com/no0vie/tic-tac-toe` was verified through the public GitHub API and README; the milestone does not affect experience duration or top highlights.
- Public positioning is now `Senior Software Engineer (Frontend-focused)` with a restrained Russian equivalent, per v4. Official historical job titles remain unchanged.
- Availability now has `available | selective | unavailable | unknown`, `updatedAt`, `source` and optional `verifiedAt`; the current owner-approved manual value is emitted to `/availability.json` and reused by HTML/PDF.
- Evolution remains optional but now follows FRUCT → Tensor → Yandex Market → MTS, with the scholarship milestone between FRUCT and Tensor.
- HH OAuth/scraping, backend status synchronization and external profile publication remain explicitly out of scope.

## Profile introduction redesign (2026-10-22)

- Keep the established name/role hero, single canonical availability badge and PDF action. The About area directly below navigation now combines the owner-provided portrait, concise approved bilingual introduction and five compact contact chips.
- Reuse `public/profile.jpg`, already approved for social cards, with a CSS focal-position token and an initials fallback on load failure. No synthetic likeness or additional image dependency is introduced.
- `#about` remains the section entry point and nested `#contacts` preserves legacy links. The former standalone contact section is removed; the footer links to `#contacts` instead of duplicating contact records.
- Contact URLs remain sourced only from the validated profile record. Visible labels identify Gmail, Yandex Mail, Telegram, WhatsApp and GitHub without exposing a phone number.

## Documentation consolidation (2026-10-22)

- `SPEC.md` is the single current product and public-fact specification and incorporates Portfolio Update v4. New updates must revise it rather than add another competing current spec.
- One-time task instructions and completed migration audits are removed after their durable decisions and verification boundaries have been moved into `docs/DECISIONS.md` and `docs/QA.md`.
- `docs/QA.md` keeps current reproducible results first and labels older Lighthouse evidence as historical. Recruiter-readiness follow-ups now live in QA instead of a separate stale audit.
- `README.md` remains operational documentation; `docs/CONTENT_POLICY.md` remains the publication/privacy policy; `.agents/skills/career-update/SKILL.md` remains the reusable career-editing workflow.

## Role and FRUCT contribution clarification (2026-10-23)

- The owner confirmed the current MTS title as `Ведущий разработчик` / `Senior Developer`; canonical content, resume, Evolution, clipboard/PDF output and both specifications use this exact bilingual pair.
- The owner confirmed independently developing the specific software used to control the glass-factory information displays. The wording deliberately limits independence to that software and does not claim sole ownership of the entire system, hardware, customer deployment or commercial outcome.

## Career content revision (2026-10-23)

- Updated the canonical bilingual records for MTS Web Services, Tensor and FRUCT without changing dates, historical role titles, Yandex Market content, visual styling, animation timing or copy-control interaction.
- The homepage keeps a deliberately shorter MTS architecture highlight. The experience record and campaign-wizard case reuse one full architecture/comparison record, while the qualitative commercial outcome is a separate localized field.
- Experience links use a strict allowlist for OMNI, ORP and CRM Trends and render as labeled external links with `rel="noopener noreferrer"`. They are active in HTML/PDF and intentionally omitted from clipboard text.
- Removed the public FRUCT Mattermost/task-tracker detail in favor of the approved Spring Boot/Foundation web-interface work. Tensor now records the approved PostgreSQL query/index work and the limited “one of the mentors/curators” Tensor Hack role.
- No confidential economics, ROI/payback claim, customer identity, measured speedup or external-profile publication was added.

## Evolution — The Journey MVP (2026-10-23)

- Evolution is now shipped by default at static directory-index routes `/ru/evolution` and `/en/evolution`; `ENABLE_EVOLUTION=false` is retained only as an explicit rollback switch. This preserves direct refresh and project-base GitHub Pages support without an SPA rewrite.
- The chronological journey starts at FRUCT rather than the most recent role so the visual path communicates progression. All four stages remain directly selectable, and the selected stable stage ID is retained in the URL hash and across locale switching.
- `getEvolutionStages(locale)` adapts the canonical `experience` records by stable IDs. Evolution-only metadata contains only presentation choices: highlight IDs and localized capability labels; employer, role, dates, summaries, achievements and technologies are not duplicated.
- The server-rendered page exposes all four stage narratives without JavaScript. A route-only lazy enhancement converts it to an ARIA tablist with previous/next controls, live announcements and hash state. Mobile uses a vertical stepper; print exposes every stage and removes decorative map controls.
- The original SVG route, swallow and orbit icon use CSS/SVG only. Motion is decorative, bounded and disabled by reduced-motion and print rules. No Spore assets, trademarks, audio, 3D engine or external visual dependencies are used.
- The compact footer attribution uses the approved non-partnership wording from `EVOLUTION_SPEC.md`. Existing résumé copy mode, Copy Explosion, project cards and Ribbon Sweep code paths were not changed.

## Microinteractions and copy tools (2026-10-22)

- Copy controls are progressive client enhancements over complete static resume content. Normal pointer use requires five seconds of continuous hover; keyboard focus and explicit copy mode reveal controls immediately.
- `?edit=1` enables copy mode for the current page without implying authentication or exposing additional content. The visible utility toggle was removed; three consecutive portrait activations enable the same client-side mode, which remains off by default.
- Clipboard text is serialized from the validated localized content model. About, highlights, individual achievements, experience summaries/full entries, case summaries/sections and project descriptions are explicit targets; navigation and decorative numbering are excluded.
- CSS-only opacity, color, border, shadow and 1–2 px contact movement provide restrained motion. Successful copy feedback keeps the visible label unchanged and scales the button to 200% for two seconds while retaining nonvisual live-region feedback. Reduced-motion preferences disable transitions, and initial theme transitions are enabled only after hydration.
- The availability badge is positioned beside the hero name. Only the `available` status receives a CSS pseudo-element Ribbon Sweep: `#F2FAFF` → `#68BBFF` → `#195EA8`, −18° skew, 2.4-second traversal in a six-second cycle. It is static in print/reduced-motion and absent for other statuses.
- Copy UI is absolutely overlaid to avoid content reflow and is omitted from print/PDF. The portrait trigger uses a 1.5-second sequence timeout and supports pointer, touch and keyboard activation. No career text, dates, claims, links or Spore Evolution behavior changed.
- PDF links and build output share the single `pdfFileName()` source of truth. Public names follow `eugene-novikov-sse-{profile.updated}-{locale}.pdf`; explicit `download` attributes provide the browser filename, while E2E verifies HTTP 200, `application/pdf`, `%PDF-` and the download event to prevent HTML 404 fallbacks. Build validation also checks the normalized artifact’s trailer, `%%EOF` and `startxref` target before writing it.

## Portfolio Copy Mode v2.1 (2026-10-23)

- Supersedes the five-second hover reveal, focus reveal, `?edit=1`, per-achievement controls, case/highlight/project controls, and separate summary/full-experience buttons. Copy mode now starts off on every load and is toggled by the existing three portrait activations.
- The portrait remains the only mode control. A 700 ms touch hold and `Shift+Enter` while the portrait is focused provide nonvisual accessible alternatives without adding another interface control.
- Supported targets are About and experience cards only. Each experience card has exactly one 48 px icon button positioned independently of document flow; projects, education, skill tags, highlights, and case-study sections have no copy buttons.
- Experience clipboard output is generated from the canonical localized `CareerItem`: normalized overview, one blank line, then ordered unique achievements and optional outcome as `• ` bullets. Employer, role, period, dates, links, and technologies are excluded for direct use in the HH.ru duties field.
- Successful copy uses a dependency-free 800 ms white/blue flash and twelve CSS particles, followed by automatic restoration of the copy icon. Reduced motion displays only the static check; failures produce localized live-region feedback and no explosion. Per-button timers are replaced on repeated activation and cleaned up on unmount/mode exit.

## Engineering Notes v1 (2026-10-23)

- Reuse the existing React SSR/static-directory architecture and design tokens; no router, Markdown runtime, syntax-highlighting package, CMS or parallel application was added.
- Publish `/notes` and `/notes/:slug` as copied directory indexes so GitHub Pages refreshes work without an SPA fallback. The `lang` query selects RU/EN after hydration; server-rendered `/ru/notes` and `/en/notes` variants remain generated by the canonical route loop.
- Keep nine canonical bilingual records in typed local data, validated by Zod for required sections, unique stable IDs/slugs, real dates and HTTPS sources. The future-topic backlog remains source-only and cannot render as incomplete cards.
- Search covers the active locale's question, short answer, tags and keywords; category and query state use URL parameters without adding a routing dependency.
- Interview mode is in-memory only and off by default. Answers are conditionally absent from the accessibility tree until revealed, reveal state resets whenever mode is enabled, and printing disables interview mode so articles do not print blank.
- Notes never enter resume sections, HH clipboard serializers or PDF generation. Existing copy mode, Copy Explosion, Ribbon Sweep and Evolution code paths remain separate.

## CI and dependency remediation (2026-10-24)

- `/notes?lang={locale}` is the canonical Notes index URL emitted by `notePath()`; the E2E expectation follows this existing no-trailing-slash contract rather than changing production routing to satisfy a stale assertion.
- Zod was upgraded independently from 3.25.76 to 4.6.7 because the patched release for GHSA-mrhx-c7xc-m3w5 is unavailable on v3. Existing schemas and inferred types remain the compatibility gate; no validation behavior was intentionally changed.
- ESM-relative imports in executable scripts use `.js` specifiers so TypeScript, Node-style ESM resolution and editor diagnostics agree while resolving the checked-in `.ts` sources.

## Interview Lab v1 (2026-10-25)

- Extend the existing React SSR and directory-index static routing with locale-prefixed `/ru|en/interview` and `/ru|en/interview/:slug` routes. No router, backend, code runner, Markdown runtime, or syntax-highlighting dependency is added.
- Keep 15 exercises as typed bilingual local content split into JavaScript/async, TypeScript/browser, and security/architecture files. A strict Zod aggregate validates exact count, stable unique IDs/slugs, three hints, required sections, HTTPS reading links, and localization completeness at module/build time.
- Render rich content from structured strings, lists, and code blocks only; no unsafe HTML is accepted. Mermaid architecture source is shown as copyable code with an adjacent accessible textual description instead of adding a diagram runtime.
- Progressive hints are unlocked strictly in order and solutions are hidden initially. The original problem remains in the document while learners reveal help. Arbitrary code execution is intentionally excluded; executable algorithm implementations are verified in Vitest and examples are copied for local use.
- Progress uses stable exercise slugs in `interview-lab-progress-v2`, validates keys and values, migrates valid ID-based v1 records, and handles corruption, blocked storage and confirmed global reset. It has no authentication or synchronization semantics.
- The catalog supports combined localized text/category/difficulty/status filters and stable default/difficulty/duration sorting. Existing theme tokens, reduced-motion behavior, semantic controls, responsive breakpoints, and shared header/footer are reused. Native no-script fallbacks keep all hints and reference content readable when enhancement is unavailable.
- Static generation emits localized metadata, canonical/hreflang URLs, sitemap entries, and directory indexes for every exercise, preserving GitHub Pages deep-link refresh behavior under root and configured project base paths. A lightweight route manifest and dynamic client import keep the bilingual corpus and its validation code out of the resume entry chunk.

## Interview Preparation Hub — phases 0–3 (2026-10-27)

- Audit found 15 practical exercises and nine Engineering Notes with overlapping Event Loop, rendering/performance, React internals and architecture themes. Existing notes and exercise payloads remain canonical; a validated adapter exposes them through a unified Topic model instead of duplicating their text.
- `/ru|en/interview` is the unified entry point. New static routes are `/interview/topics`, `/interview/practice`, `/interview/paths`, topic detail and canonical practice detail. Legacy `/interview/:slug`, `/notes`, `/notes/:slug` and locale-prefixed notes routes remain generated and readable; no SPA fallback or universal 404 redirect is introduced.
- Main navigation now has one Preparation entry. Notes remain public compatibility pages and part of the unified topic index; they are not silently removed or redirected by JavaScript.
- Stable exercise IDs/slugs and the existing `interview-lab-progress-v2` storage key are retained. The status enum gains `needs-review`; v1 ID migration remains intact. JSON import/export uses the same validated schema and rejects unknown exercises or statuses.
- Exercise navigation resolves a selected learning path first and otherwise uses stable catalog order. Canonical links preserve locale and optional `path` query context; first/last pages omit nonexistent controls. `Alt+ArrowLeft/Right` is ignored in editable controls.
- Six paths are local typed data: five role-oriented paths plus a recovery/review path whose copy explicitly says it is not a public assessment. No mock-interview answers, score or employer-confidential material is published.
- Scope remains dependency-free and static: no backend, analytics, arbitrary code execution, online editor, Markdown runtime or routing library was added.
