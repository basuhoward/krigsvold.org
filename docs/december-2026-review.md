# December 2026 institutional review

Status: initial source audit, 2026-12-15. Working branch: feature/december-2026-review. No production changes authorized by this document.

## Baseline and preservation
The recursive tree contained 398 entries, six posts, two fellow profiles, one position, and five subject briefings. Astro 7.3.2, Node >=24, @krigsvold/theme 2.0.0 and @krigsvold/astro 1.0.0; Cloudflare Workers is the sole publisher. Preserve the existing visual system, URLs, redirects, search, feeds, metadata, privacy/GPC, accessibility and public record. Secretariat identity is distinct from the House; no claim of sovereign jurisdiction. Preserve Explain / Support / Advocate.

## Confirmed source findings
- P0: _data/briefings.yml lists Polar Ecosystems and Research and Response as reviewed 2026-10-13, but both source pages and record.md document 2026-11-14 updates. Align the two index entries to the documented date; do not imply a new scientific review.
- P0: tests/content.test.mjs asserts exact collection counts (6 posts, 2 fellows, 1 position). New editorial content will break CI unless these tests are updated. Replace brittle counts with explicit baseline membership and meaningful collection invariants, retaining route uniqueness and rendering checks.
- P0: AGENTS.md documents the lost scheduled rebuild after migration; src/lib/content.mjs filters future posts at build time. Design a narrowly scoped scheduled Cloudflare build trigger, verify production configuration and authorization before changing hosting or credentials. Do not restore GitHub Pages.
- P1: record.md remains "2026 to date"; prepare final report after year end or explicitly label a dated interim report. Two awards totaling $2,000 are recorded; do not invent outcomes or future commitments.
- P1: both fellow profiles describe research proposals and rationale, not verified results. Add outcome updates only from attributable public evidence or fellow-approved material. Existing fellows directory already serves as alumni index.
- P1: fellowship.md already states the 2027 schedule (Feb 10 opening, Apr 10 deadline, May 1 notification, May 10 disbursement); recheck against controlling Westarctica source before preparing promotional material.
- P1: sources-and-method.md establishes an editorial standard and explicitly disclaims original scientific research. Any numbered briefing or policy series must preserve this distinction, stable identifiers, source dates and correction history. DOI deposit requires separate review.
- P2: heraldry.md distinguishes Maltese personal grant from territorial designs. Review the full asset inventory, rights and provenance; no new arms or changes to blazons without evidence. Cross-link the House without conflating institutions.
- P2: news already includes October and November science updates. Extend this existing series rather than creating a competing digest. Coordinate krigsbot editorial output, avoid filler and duplicate announcements.
- P2: institutional archive proposal: inventory public instruments, announcements and artwork; preserve provenance, rights and privacy.
- P3: legacy Jekyll templates and substantial vendor assets remain in tree. Establish actual build references before deleting anything; cleanup is separate from migration or redesign.

## Remaining audit and acceptance gates
1. Inventory every public route, source, alias, image and external link; inspect current deployed pages and compare against branch output.
2. Verify scientific claims and dates against primary sources; record checked dates, changes and outstanding uncertainties. Never advance review dates without a review.
3. Review accessibility, mobile and desktop navigation, search, consent and no-JS experience; capture screenshots and performance baseline.
4. Reconcile annual record, fellow profiles, homepage and award program terms. Distinguish outputs, awards and research outcomes.
5. Implement small confirmed corrections first, then focused institutional deliverables. Keep unrelated changes out of the eventual PR.
6. Run npm ci, npm run validate, and npm run test:browser with Chromium; inspect final diff and required CI; no merge until owner is satisfied.

## Limits
Initial review covered the recursive tree and selected institutional, configuration, rendering and test sources. It is not a completed external scientific review, browser audit, dependency audit or exhaustive link crawl. No build or browser tests have run yet. No hosting changes or external correspondence have been made.
