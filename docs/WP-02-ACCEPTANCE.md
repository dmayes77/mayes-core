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
