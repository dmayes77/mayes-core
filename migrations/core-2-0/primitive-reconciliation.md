# Primitive reconciliation and implementation readiness
Date: 2026-12-05. Status: mapping committed; no native edits.

Sources: variables.snapshot.json (154 Primitive records, all returned modes), size-mapping.json, priority-style-variable-edges.json, MD-SPEC-001–003. See primitive-reconciliation.json for all 154 legacy dispositions and 204 conditional target candidates. The candidate count is a superset, not a creation target. Base 26, Sizes 19, Typography 8, Colors 80, Neutrals 10, Alphas 50, Glass 5, Duration 6. Instantiate only justified dependencies. Native target path spelling, types, mode values and expressions require verification.

## Findings
- 33 legacy Size variables; 17 translate to fractional multipliers when preserving equivalent dimensions with .5rem base. Do not rename steps in place without remapping consumers. 61 distinct detected transitive dependents (34 Primitives, 27 Core), 140 binding occurrences in the inspected priority styles. See foundational-impact.json. This is a lower-bound inventory, not a complete usage graph.
- Existing primary/secondary anchors and fonts are reference configuration inputs, not universal requirements. Accent literal #60719A must remain available to legacy consumers until HSC replacement is reproducibly calculated and validated. Complementary 180deg is a candidate default, not a confirmed reference-site selection.
- Existing neutral ramp is incomplete and inconsistent with approved dark proportions. Rebind endpoint consumers to near-light/dark. Do not map 750/850 blindly. Replace static status tints and off-scale alpha values only after contextual contrast and actual usage checks.
- Font weights 500/700, legacy tracking, dark surfaces, tint, safe-area and navigation variables require semantic disposition rather than blanket deletion.
- Candidate alpha expressions are expanded from approved nominal percentages, not proof of dynamic base dependency. Confirm native expression/parameter support and how the approved base controls generation; avoid parallel manually edited values.
- Large container/drawer size steps are conditional; direct semantic calculations may avoid unnecessary size steps. Existing 0 and 1 size variables may be native aliases rather than expressions where equivalent.
- HSC search/tie-break, gamut/contrast, native variable identifiers, numeric percentage conventions and duration conversion are unresolved; no accent anchor invented.

## Implementation procedure
1. Complete detailed style/variant/pseudo/breakpoint and component/element/runtime dependency inspection. Preserve snapshot and rollback.
2. Use an isolated duplicate of the master, not existing production or legacy master. Duplication not confirmed.
3. Stage new calculated namespace or temporary aliases in the isolated target to avoid name collisions and transient dimension changes. Rebind all consumers (including custom CSS references) before replacing or retiring old definitions. Verify generated native CSS identifiers.
4. Compare computed values before/after for preserved dimensions and verify intended changes separately. No blanket unused cleanup.
5. Validate reference colors, typography, controls, geometry, motion, modes, native rendering and accessibility; document evidence. Only then finalize the target inventory and approve removal of unused legacy values.
6. No publish, merge or runtime tag without appropriate owner authorization.

## Exit criteria
All consumed target variables have exact native IDs/types/values and verified dependencies; all legacy mappings resolved, exceptions documented, no dangling references, no unexplained computed dimension changes, accessibility and visual regression verified. Current phase remains partial: mapping complete at candidate level only.
