# WP-02 | Engineering migration record

Status on 2026-12-10: **development cutover saved and structurally verified; not published or accepted.**

- Baseline main and v2.7.0: `eb6b58e04e1678132e6f280415ca397db7e3739e`.
- Development asset candidate: `5567ae9f9de36154de7813e020830cc3f15fce60`.
- Source migration: shared CSS/JS extracted; optional PWA, business, sharing, quiz, comparison and reference behavior separated; duplicate initialization guards added; tap-highlight suppression removed; skip-link contracts reconciled.
- Native reconciliation: sheet handle 4px at 16px root, sheet icon semantic tap target and 8px padding, navigation safe-area bindings. All 87 Spacing variables and four updated modes compared against rollback; native responsive properties preserved.
- Dynamic browser theme follows visible navigation background; translucent backgrounds use contextual page fallback. Static white meta removed from candidate.
- Required CSS 43,736 characters; required JS 37,765 characters.
- Engineering CI run 14 succeeded; run 15 also verified 13 pinned CDN assets byte-for-byte.
- Webflow site head/footer reduced from 72,219 to 2,058 characters (97.15%). Seven pages changed; all 36 page blocks and two site blocks matched expected configuration. Old version references absent in saved freeform code.
- Rollback snapshots retained privately, outside repository.

## Outstanding

Staging-only publication requires separate explicit approval. Browser regression, optional consumer coverage, mobile theme-color behavior, accessibility and acceptance remain outstanding. No production or release authorization. See [acceptance checklist](WP-02-ACCEPTANCE.md).
