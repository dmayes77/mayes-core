# BSMD class reconciliation
Date: 2026-12-05. Status: base declaration inventory and preliminary role mapping committed; no native edits.

## Evidence and coverage
795 style records returned and matched to the metadata snapshot: 548 global, 241 combo, 6 tag. All base property records captured in styles.base-properties.json. Detected 1,675 variable binding occurrences, 65 direct Primitive occurrences across 60 styles. 24 of those styles are reference candidates, 36 other styles. Detection is limited to returned declarations and recognized variable IDs/CSS references. This is not a rendered usage graph.

bsmd-class-reconciliation.json records candidate responsibility for all 795: Base 309, Surface 95, Modifier 204, Decoration 6; reference 158, tag 6, unresolved 17. Reference/tag/unresolved are audit categories, not BSMD roles. Classification uses selector naming and property heuristics and is not final. Native combo status does not itself prove Modifier responsibility. 166 mixed structural/visual declarations need contextual review; no automatic class splitting.

## Priority findings
11 candidate nested combo selectors (depth greater than one):
- `.chip.is-on-bar.is-active`
- `.chip.is-on-bar.is-icon`
- `.layout-split.is-split.is-reverse`
- `.cookie-notice.is-hidden.layout-column`
- `.form-block.bg-neutral-0.surface-elevated`
- `.button.is-secondary.is-raised`
- `.cookie-notice.layout-column.is-hidden`
- `.form-block.bg-neutral-0.surface-elevated.radius-rounded`
- `.button.is-large.is-flat`
- `.section-medium.bg-neutral-0.surface-elevated`
- `.md-styleguide-component-section.bg-neutral-0.surface-elevated`

Review actual selector specificity and assignments before flattening. Native combo depth is separate from manual element class count. Preserve state/behavior hooks and Webflow platform classes. Independent class attribute composition must be tested; never infer element-level compliance from the selector list.

Direct Primitive usage needs review: 26 binding occurrences in reference candidates, 39 in other styles. Actual production use remains to be verified. Reference-only swatches may have documented exceptions; normal styles should consume approved semantic roles. Do not create a semantic alias for every property without a functional reason.

## Responsive and pseudo coverage
119 priority style IDs requested with additional breakpoints medium/small/tiny/large/xl/xxl and hover/active/focus/focus-visible/focus-within/placeholder/before/after. All 119 returned. Recursive extraction of base pseudo declarations and sibling breakpoint maps found 76 non-base variable binding occurrences across 21 styles. Nonempty declaration scope counts: {"base":111,"base/pseudo:hover":7,"base/pseudo:focus-within":1,"base/pseudo:focus-visible":6,"base/pseudo:placeholder":1,"breakpoint:medium":8,"breakpoint:small":14,"breakpoint:tiny":4,"base/pseudo:active":5,"base/pseudo:after":1}. See styles.priority-responsive.json and styles.priority-responsive-edges.json. Coverage remains limited to requested styles/states and returned declarations; component variants, element usage and rendered verification outstanding.

## Migration work order
1. Keep selectors and IDs until usage is mapped; inspect elements, component variants, custom attributes, CMS, shared runtime and independent classes.
2. Resolve actual BSMD responsibilities; distinguish structural, semantic surface, modifier and decoration. Retain existing names when already appropriate. Do not rename based on name length or heuristic flags alone.
3. Resolve direct Primitive bindings to approved semantics, including typography family roles. Document reference-only exceptions and verify actual use.
4. Map legacy color utilities to actual contextual surface responsibilities; do not erase distinct theme-mode treatments or replace off-scale alpha blindly.
5. Reconcile nested combos with approved depth limit, preserving cascade and behavior; rename combos before global class names when justified. Verify class attribute support and specificity.
6. Map element class sets against maximum four manually assigned styling classes, normally one per responsibility, excluding platform/runtime classes. No blanket unused cleanup.
7. In isolated target, rebind dimensions, test breakpoints and states, verify rendered components, update manifests and retain rollback. No mutation or publishing in this phase.

## Exit criteria
Actual element usage and behavior references mapped; exact target classes, selectors, properties, bindings, modes, variants, responsive states, migration action and rollback documented; no unexplained visual change or broken state; accessibility verified. Current phase remains partial until those checks are completed.
