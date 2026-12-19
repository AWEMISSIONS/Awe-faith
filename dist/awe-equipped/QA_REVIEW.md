# AWE Equipped — Senior QA Review

Review date: December 17, 2026  
Target: `dist/awe-equipped/`  
Application: https://awemissions.github.io/Awe-faith/awe-equipped/

## Scope

This review covers the 13-track, 39-lesson starter catalog; expanded financial guidance; the new cooking, nutrition, meal-planning, and food-safety material; progress tracking; and the installable PWA shell. It includes source-level inspection and static integration checks. It is not a substitute for hands-on browser/device testing or independent subject-matter review.

## Latest curriculum work

### Financial Intelligence & Stewardship
The first three lessons include guided instruction and six deep dives covering account selection, deposit insurance, overdrafts, payment timing, fraud and identity-theft response, pay stubs, W-2/1099 distinctions, estimated taxes, filing, and tax scams. These sections are educational and U.S.-focused.

### Cooking, Nutrition & Food Management
The first three food lessons now include full mentor/learner guidance and nine deep dives:

1. Meal planning, grocery budgeting, unit prices, label literacy, food access, and reducing waste.
2. Basic cooking, kitchen/knife/heat safety, thermometer use, safe cooking temperatures, allergies, and cross-contact prevention.
3. Food storage, leftovers, safe thawing, refrigerator organization, and power outages.

Food-safety material is aligned to official FDA, USDA/FSIS, CDC, FoodSafety.gov, and other relevant primary resources. Key controls include:
- Poultry: 165°F; ground meat: 160°F; whole cuts of beef, pork, lamb, and veal: 145°F with a 3-minute rest; fin fish: 145°F; egg dishes: 160°F; leftovers: 165°F.
- Refrigerate perishables within two hours, or one hour above 90°F; keep refrigerators at 40°F or below and freezers at 0°F or below.
- Refrigerated leftovers: generally 3–4 days; reheat to 165°F throughout.
- Do not wash raw meat or poultry; prevent cross-contamination; do not rely on smell, appearance, or tasting to establish safety.
- Food allergies are treated as a safety issue; learners are directed to read labels, prevent cross-contact, and follow the person's emergency plan.

Food access and budget guidance explicitly avoids shaming learners or assuming equal access to transportation, refrigeration, equipment, money, or household control.

### Home Management & Maintenance

The existing three home lessons now include full mentor/learner guidance and nine deep dives:

1. Cleaning routines, chemical labels, disinfectants, safe storage, and indoor moisture.
2. Laundry care labels, washer/dryer settings, lint maintenance, and dryer-fire warning signs.
3. Utility shutoffs, basic tool selection, repair boundaries, smoke/CO alarms, and fire escape planning.

Safety boundaries are explicit: never mix household cleaners; follow product labels and ventilation requirements; stop using a dryer with unusual heat, burning odors, or airflow problems; do not work on energized wiring or attempt gas, structural, roof, or complex plumbing repairs without qualified help. Renters are directed to notify the landlord/property manager when appropriate. The content links to EPA, CDC, Poison Help, U.S. Fire Administration, CPSC, OSHA, FTC, and Department of Energy resources.

The lesson renderer now displays topic-specific safety notices rather than showing a tax-specific disclaimer in unrelated tracks.

## Findings and fixes applied

1. **Progress visibility:** The progress screen reports learned, practiced, and demonstrated counts for all 39 lessons, with the same three counts shown for each learning track.
2. **Safe mentorship:** Outside verification is optional. A private self-assessment is acceptable, and learners are explicitly told not to involve an unsafe person.
3. **Completed quiz integrity:** Once a lesson is marked learned, its answer choices are locked to prevent conflicting saved quiz/completion state.
4. **Nested content readability:** Financial deep dives have distinct panels and responsive styling. Food guides and deep dives reuse the same escaped, structured lesson renderer.
5. **Source handling:** Curriculum links use HTTPS and open with `rel="noopener noreferrer"`. The FDA food-allergy references were updated to the current FDA consumer guidance destination.
6. **Cache invalidation:** Service-worker cache advanced to `awe-equipped-v8` and precaches `food-content.js`, `home-content.js`, and `vehicle-content.js`.

## Automated/source-level checks

**Food curriculum integration: 21 of 21 static checks passed.**

The checks covered:
- Food and main application JavaScript syntax.
- Catalog integrity: 13 tracks, 39 lessons, and 3 food lessons.
- Three complete food lesson guides and nine complete deep dives.
- Required mentor, learner, steps, scenario, mastery, rationale, prayer, and source fields.
- 32 food curriculum source URLs, all HTTPS.
- Food curriculum script loads before the application script.
- Food content is included in the service-worker precache.
- Service-worker cache version is v6.
- Food guides and deep dives are connected to the lesson renderer.
- Food-specific reflection/prayer and quiz rationale are connected.
- Core cooking-temperature guidance, leftover time/temperature rules, allergy/cross-contact guidance, and explicit rejection of taste-testing as a safety check.

The earlier financial source-level regression also passed 21 of 21 checks. The catalog remains 13 tracks and 39 starter lessons; the food expansion enriches the existing three food lessons rather than adding duplicate lessons.

**Home curriculum integration: 23 of 23 static checks passed.** Checks covered JavaScript syntax, 13-track/39-lesson catalog integrity, three complete home guides, nine complete deep dives, required lesson fields, 29 HTTPS resource URLs, script load order, service-worker precache and v7 cache invalidation, renderer/prayer/notice integration, and chemical, dryer, electrical, gas, smoke/CO, renter, and professional-repair safety boundaries.

## Manual verification still required

The connected browser was not available during this review. The following must be tested on the published site before calling the experience fully browser-verified.

### Desktop
- Open the published app in a current desktop browser at approximately 1440 × 900.
- Open all three food lessons and confirm the mentor/learner sections, practical steps, scenarios, mastery tasks, prayers, and nine deep dives render in the correct lesson.
- Confirm lists, headings, and external links are readable and do not overflow.
- Complete a quiz correctly; confirm the lesson can then be marked learned.
- Reopen a completed lesson; confirm answer choices remain locked.
- Mark practice and demonstration; confirm counts update on the track and progress page.
- Repeat the financial lesson smoke test, including its six deep dives.

### Mobile
- Repeat at approximately 390 × 844 and 360 px wide.
- Confirm nested panels, buttons, links, quiz choices, and modal scrolling fit without horizontal scrolling.
- Confirm the modal closes and navigation works afterward.
- Confirm the service worker refreshes v8 assets after reload.

### Persistence and privacy
- Reload and confirm progress remains on the same browser/device.
- Confirm progress does not appear on another browser/device; this is expected because cloud sync is not implemented.
- Confirm no learner is asked for bank account numbers, tax identifiers, passwords, one-time codes, or other sensitive credentials.

## Review limitations

- No live desktop or mobile browser interaction was performed in this session.
- Static source-link checks confirm HTTPS formatting; they do not prove every link was clicked successfully in a browser.
- Food guidance is educational and primarily U.S.-focused. It is not individualized medical or nutrition advice.
- The curriculum has not been independently certified by a registered dietitian, food-safety inspector, licensed clinician, theologian, or other subject-matter reviewer.
- The current 39 lessons remain starter material and have not passed the full editorial rubric in `CURRICULUM_STANDARDS.md`.
- The mentor area remains a decision framework, not a connected AI mentor.
- Progress remains local to the browser/device; accounts and cloud synchronization are not implemented.

## Release status

**Source-level QA for the food expansion: PASS (21/21).**  
**Hands-on browser QA: OPEN — required before declaring the full experience verified.**  
**GitHub Pages deployment: latest vehicle curriculum commit pending verification.**


### Vehicle Ownership & Transportation

The vehicle track now includes three guided lessons and nine deep dives covering total ownership cost and financing, used-car due diligence, tires and maintenance, warning lights and repair boundaries, insurance, state-specific registration/title processes, roadside preparation, and collision response. The content links to NHTSA, FTC, CFPB, NAIC, USA.gov, and Ready.gov. It emphasizes independent inspections, written out-the-door prices, comparison of APR and total payments, monthly cold-tire checks using the vehicle placard, qualified repair boundaries, accurate insurance disclosures, and personal safety over roadside repairs.

**Vehicle curriculum integration: 22 of 22 static checks passed.** Checks covered JavaScript syntax, the retained 13-track/39-lesson catalog, three complete vehicle guides, nine deep dives, required lesson fields, 24 HTTPS source URLs, script order, service-worker precache and v8 cache invalidation, guide/deep-dive/prayer renderer integration, state-specific insurance and registration caveats, cold tire-pressure guidance, recalls and independent inspections, financing/add-on protections, repair boundaries, and collision/roadside safety. No live desktop/mobile browser test has been performed.

**Vehicle curriculum source-level QA: PASS (22/22).**
