# AWE Equipped — Senior QA Review

Review date: December 15, 2026  
Target: `dist/awe-equipped/`  
Application: https://awemissions.github.io/Awe-faith/awe-equipped/

## Scope

This review covers the recently expanded financial lessons and the learning/practice/demonstration progress experience. It includes source-level inspection and static checks. It is not a substitute for a hands-on browser, device, accessibility, or independent subject-matter review.

## Findings and fixes applied

1. **Progress visibility:** The overall progress screen previously showed lesson completion only. It now reports learned, practiced, and demonstrated counts for all 39 lessons, with the same three counts shown for each learning track.
2. **Safe mentorship:** The track challenge no longer implies that a learner should ask another person to verify a skill. Outside verification is optional; a private self-assessment is acceptable, and learners are explicitly told not to involve an unsafe person.
3. **Completed quiz integrity:** Once a lesson is marked learned, its answer choices are locked. This prevents a later answer change from making the saved quiz answer inconsistent with the completed state.
4. **Nested content readability:** The six new banking/fraud/tax deep dives are nested within the financial lesson panel. Additional desktop/mobile styling now gives those sections a distinct boundary and improves heading hierarchy and wrapping.
5. **Cache invalidation:** Service-worker cache advanced to `awe-equipped-v4` so updated JavaScript and CSS can be refreshed for returning visitors.

## Automated/source-level checks

Final regression pass: **21 of 21 static checks passed** after the latest code and styling changes. The check set included app syntax, lesson/catalog integrity, quiz answer indexes, deep-dive structure, source URL format, safe HTML/link handling, progress state display/export, cache and PWA wiring, and responsive styling.

- JavaScript parses successfully with the full app source.
- Catalog structure remains 13 tracks and 39 lessons (3 lessons per track).
- All 39 quiz answer indexes remain within their option arrays.
- All six deep dives remain present: three banking/fraud topics and three tax/employment topics.
- Each deep dive has mentor guidance, learner guidance, practical steps, a scenario, a mastery task, and authoritative resource links.
- Deep-dive resource links use HTTPS.
- Dynamic lesson content is HTML-escaped before insertion.
- External learning links use `rel="noopener noreferrer"`.
- Progress remains browser-local; no account or cloud synchronization is claimed.
- Downloadable progress summary includes learned, practiced, and demonstrated states.
- Overall progress and per-track summaries now report all three states.
- Completed quiz options are disabled.
- The service worker uses cache version v4 and precaches the core app assets.
- HTML references the manifest, stylesheet, and application script; the app registers its service worker.
- Responsive CSS breakpoints remain present, with additional narrow-screen rules for nested lesson sections.

## Manual verification still required

The connected browser was not available during this review. The following must be tested on the published site before calling the experience fully browser-verified:

### Desktop
- Open the published app in a current desktop browser at approximately 1440 × 900.
- Open Financial Intelligence & Stewardship and each of its three lessons.
- Confirm all six deep dives render, headings are distinguishable, lists do not overflow, and external links open the intended official resources.
- Complete a quiz correctly; confirm the lesson can then be marked learned.
- Reopen the completed lesson; confirm answer choices remain locked.
- Mark practice and demonstration; return to the track and progress page; confirm counts update.
- Download the progress report and verify all three states appear for the relevant lesson.

### Mobile
- Repeat at approximately 390 × 844 and at a narrower 360 px viewport.
- Confirm nested lesson panels, buttons, links, quiz choices, and modal scrolling fit without horizontal scrolling.
- Confirm the modal can be closed and the page can be navigated after closing.
- Confirm the service worker refreshes the v4 assets after a reload.

### Persistence and privacy
- Reload the page and confirm progress remains on the same browser/device.
- Confirm progress does not appear on a different browser/device; this is expected because cloud sync is not implemented.
- Confirm no learner is asked to provide bank account numbers, tax identifiers, passwords, one-time codes, or other sensitive credentials.

## Review limitations

- No live desktop or mobile browser interaction was performed in this session.
- Resource destinations have not all been independently click-tested in a live browser. A sample of the primary links was checked against current official source pages, including CFPB overdraft guidance, FTC IdentityTheft.gov, NCUA share insurance, FDIC account-opening guidance, and IRS tax resources. The IRS Free File link was updated to the current IRS destination.
- The expanded content is educational and U.S.-focused; it is not personalized tax, legal, banking, or investment advice.
- The content has not been independently certified by a licensed tax professional, banking compliance specialist, security professional, or theologian.
- The six financial deep dives are an expanded learning release, not a complete financial education curriculum.

## Release status

**Source-level QA: PASS.**  
**GitHub Pages deployment: pending verification for this QA update.**  
**Hands-on browser QA: OPEN — required before declaring the full experience verified.**
