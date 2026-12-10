# WP-02 | Development acceptance checklist

Status: saved cutover structurally verified; no staging publication or runtime acceptance recorded.

## Evidence completed
- CI run 14: nine engineering categories passed.
- CI run 15: 13 CDN assets compared byte-for-byte.
- Site head/footer and 36 page blocks compared exactly; one pinned asset revision, no legacy CDN references in saved freeform code.
- Native Spacing reconciliation and rollback records verified.

## Staging-only testing (pending)
1. Obtain explicit owner authorization for staging publication; never publish to production or create a release during WP-02.
2. Verify served revision, request status, MIME types, console errors, no duplicates, page-specific capability coverage, especially quote sheet on non-Quote pages.
3. Check responsive breakpoints 320, 360, 390, 479, 480, 767, 768, 991, 992, 1280, 1440 and 1920 CSS pixels; actual iOS and Android where available.
4. Exercise buttons and variants, native form/autofill/validation/reset, FAQ keyboard and reduced motion, overlays and confirmation events, sheet open/close/focus/scroll restoration/snap and header stacking, safe areas, skip link, before/after, quote quiz, sharing, business data, PWA install and standalone refresh.
5. Confirm browser theme-color on visible navigation, opaque and glass surfaces, theme changes, responsive nav and no-navigation pages. Browser chrome behavior is platform-dependent.
6. Verify reference forms cannot transmit real data; check accessibility and performance. Record environment, expected/actual, evidence, severity and retest. Do not claim WCAG conformance from automated checks alone.
7. Resolve blocking defects; restore exact private rollback configuration if required. Owner acceptance precedes merge/release authorization.

CI validates source syntax and distribution reproducibility, not actual Webflow behavior. No acceptance or production release is implied.

## Owner-reported staging regression results, 2026-12-10

REG-004: six of six mobile functional checks passed after staging publication at 12:02:44 PM Eastern, asset revision 2e8beaed0cb634b99f35a959009b6dd3ee6d5600, Quiz v1.0.1. Owner confirmed automatic advancement after one radio selection, mutual exclusivity, all three question groups, answer retention on Back, sheet close/reopen, and standalone Quote page behavior. Functional radio defect resolved. Submission payload, keyboard accessibility and broader cross-browser regression are not independently verified. REG-002 quiz loading confirmed. REG-001 Android status-bar mismatch remains open after startup fallback. REG-003 browser access unavailable in current session. No formal WP-02 acceptance or release implied.

## REG-001 disposition, 2026-12-10
Owner confirmed on Android Chrome that switching to Light theme displays the correct navy browser color; Dark theme displays black. This isolates the observed discrepancy to browser theme-dependent behavior on the tested device. Retain semantic theme-color controller and startup fallback; do not force browser light mode. Disposition: accepted browser-controlled limitation for this tested configuration; installed PWA and other browser behavior not independently verified.
