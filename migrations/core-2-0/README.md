# Core 2.0 → Mayes Core 3.0 migration
Status: preparation only. Preserve main, current Webflow master, production sites and immutable tags. Recommended isolated duplicate of Core 2.0; not yet approved/created. Apex first validation implementation; Mayes Digital production migration later. No publishing.

## Observed legacy repository conflicts
Read README, docs/ARCHITECTURE.md, docs/DECISIONS.md, docs/NATIVE_FIRST.md, docs/RELEASES.md on main. Legacy .25rem Tailwind sizing, container widths, typography/weights, Theme naming, fixed five-tab navigation, no floating bars, and fixed product/template concepts differ from target standards. Preserve historical docs and deployed behavior; map before changing. Native Modal, sheet open-by-name, scroll lock, consent, business, install, accessibility, quote quiz and before/after code already exist. Reuse rather than rebuild. Existing historical v3.0.0 tag note: verify tag history before any runtime release; target architecture label is not a tag authorization. Release docs contain temporary test-pin exceptions; production remains immutable tags only.

## Ordered work
1. Ratify consolidated docs; reconcile historical decision evidence and gaps.
2. Verify current Webflow projects and exact names/IDs, modes, values, class bindings, component/slot/prop/variant inventory, attributes, CMS and code dependencies. Export snapshots and establish rollback.
3. Prepare isolated target; do not change .25rem base until remapping every consumer. Existing Sizes/2,4,6,8,12,16,32 map to target 1,2,3,4,6,8,16 for nominal 8,16,24,32,48,64,128 spacing. Verify actual consumers rather than assume all match.
4. Reconcile Primitive and semantic inventories, color generation/contrast, modes and computed geometry.
5. Map BSMD classes and existing atoms/molecules/organisms; native capability experiments for multiple shadows, variable expressions, form labels/autofill, selection, overlay gestures and radius clipping.
6. Reconcile Page Shell, business data, navigation, optional modules, shared runtime contracts. Keep old attributes until verified. No blanket cleanup.
7. Run checks/build/browser tests as appropriate, QA gates, real Android/iPhone, review saved and rendered results.
8. Update authoritative inventory with evidence; replacement plugin consumes standards via progressive disclosure.
9. Validate Apex; controlled migration Mayes Digital only after explicit release authorization.

## Required manifest fields
Resource type, site, native ID, legacy path/value, target path/value, dependency consumers, action (retain/map/create/deprecate), risk, rollback, verification evidence, status. For classes include combos and breakpoints/pseudos; for components include slots/props/variants; for runtime include attributes/events/API and tag dependencies.

Outstanding: exact dependency graph, Webflow duplication availability, HSC deterministic generator, theme mode contrasts, drawer constraints at zoom, gesture thresholds, native autofill/focus, runtime compatibility. No migration or tests executed by this document.
