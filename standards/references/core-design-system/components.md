# Canonical component contracts
Consolidation of approved component refinements MD-ADR-089–146. All implementation remains unverified. Each native component inventory record must identify anatomy, properties, slots, variants, states, semantic dependencies, accessibility, responsive behavior and tests.

## Badge and button
Badge noninteractive, min 1.5rem, small .8rem semibold, pill, expandable; Status uses 10% feedback tint, validated foreground and meaningful icon/label, Label uses contextual Theme and substantiated distinctions. Dark-surface Status Badge contract (MD-ADR-149): background = 10% alpha of the corresponding feedback anchor; text, icon and border = corresponding feedback 400 color. Use Theme semantic bindings, Surface default border width and pill radius. Applies to the Badge itself, not all feedback panels or form states. Preserve orange Warning and gold Rating anchors. Validate contrast on actual dark surfaces including raised/elevated contexts; use an accessible contextual foreground/border override when necessary. Chip navigates/filters/selects; button initiates action. Button label, optional leading/trailing icon, primary/secondary/accent, filled/tinted/outline/text, flat/raised, approved radius, content/full width; default/hover/active/focus/loading/disabled. Native links for navigation, buttons for actions. MD-ADR-150: three color families and four treatments yield twelve combinations under one shared design contract. Tinted background uses anchor alpha 20% default, 40% hover, 60% active; Outline transparent default, 10% hover, 20% active; Text transparent; Filled uses contextual solid colors. Theme owns contrast-safe foreground, border, background and state selection. Raised only for Filled or Tinted; Outline and Text flat. Badge retains 10% tint. Independent native properties preferred; combined variant fallback permitted if necessary. Verify all states and preserve existing behavior bindings. BMSD order (MD-ADR-152): `button is-primary is-tinted is-raised`; Base owns layout/dimensions, Modifier selects color family, Surface selects treatment, Decoration adds optional elevation without removing the treatment border. Combined color-treatment native combo styles are temporary staging resources, not a replacement for the approved responsibility model. Verify independent class attribute composition before migration.
- MD-BTN01 minimum interaction dimensions
- MD-BTN02 action-specific labels
- MD-BTN03 one dominant action per decision context
- MD-BTN04 preserve dimensions during loading, prevent duplicate submission
- MD-BTN05 visible unobscured keyboard focus
- MD-BTN06 explain unmet prerequisites for disabled actions

## Form
Atoms label/input/textarea/select/checkbox/radio/icon/button/feedback. Molecules field, checkbox/radio group, field group, error summary, actions. Organisms contact, quote, booking, multi-step. Core owns neutral pieces, Base inquiry infrastructure, optional modules specialized workflows, client fields and destinations. Field: associated unique label, name, type/inputmode/autocomplete, required only when needed, placeholder optional, helper/error, state icon, validation, floating preferred or external where appropriate. Floating minimum 3.5rem, standard visual 2.5rem, 44px target independently. Feedback min 1rem, grows for long text; avoid movement, never clip. Default/focused/filled/valid/invalid/autofilled/disabled/read-only. Validate after interaction or submit, timely accurate positive feedback, revalidate correction, preserve data on recoverable failure, accessible error summary with field navigation. Authoritative validation and actual lead delivery. Autofill remains enabled and readable, labels persist. Native styling first; browser-specific CSS only when justified.
Input mapping: name text/name, given-name and family-name; email email/email; tel tel/tel; ZIP text/numeric/postal-code (US five-digit only where applicable); street text/street-address; OTP text/numeric/one-time-code; password/current-password or new-password; number only actual quantity. Preserve leading zeros.
- MD-FRM01 persistent labels before placeholder-dependent identification
- MD-FRM02 contextual validation before premature errors
- MD-FRM03 stable layouts before unnecessary movement
- MD-FRM04 governed autofill before disabling browser assistance
- MD-FRM05 correct data semantics before keyboard appearance
- MD-FRM06 necessary information before unnecessary fields
- MD-FRM07 specific corrective feedback before generic errors
- MD-FRM08 preserve entered information during recoverable failures
- MD-FRM09 accessible interaction before decorative treatment
- MD-FRM10 verified delivery before submission success claims

## Selection
Atoms checkbox/radio/switch/select. Molecules selection row, checkbox/radio group, segmented control, select-all group, select field. Switch immediate setting, checkbox independent selection (may apply immediately if clear), radio mutually exclusive, segmented contextual choice or tabs depending actual behavior. Use native inputs/labels; full row where appropriate, no nested unrelated interactive elements. 44×44 CSS px hit area separate from visual size. Parent checked/unchecked/indeterminate derives from actual eligible children; native indeterminate property with justified shared JS. Selected is not automatically success. Reuse Theme roles; default, selected/unselected, focus, disabled, mixed as applicable. Immediate failure reflects actual setting. Group names, keyboard operation, accessible state.
- MD-SEL01 functional intent before appearance
- MD-SEL02 immediate settings use switches; independent selections use checkboxes
- MD-SEL03 prefer radios up to five mutually exclusive options, dropdown for larger sets subject to context
- MD-SEL04 prefer segmented controls for two to four related options
- MD-SEL05 applicable indeterminate parent checkboxes
- MD-SEL06 extend interaction targets through associated labels
- MD-SEL07 native semantics before custom behavior

## Overlays
Native modal first. Bottom sheet contextual mobile; drawer contextual desktop; modal focused decision; page complex independent journey. Peek/Half/Full 15/50/92dvh available, not fixed requirements; content, safe areas, keyboard, scroll, text resize. Intentional distance/velocity dismissal, explicit close, Escape where appropriate, focus management/restoration, data-loss protection. One active contextual sheet preferred, replace rather than stack; justified confirmation separately governed. Drawer bounded responsive calculation per semantic spec. Existing data-sheet contracts preserved until mapped. Gesture thresholds unverified.
- MD-OVR01 context determines container
- MD-OVR02 governed snap points before arbitrary dimensions
- MD-OVR03 intentional gestures before accidental dismissal
- MD-OVR04 responsive containment before unrestricted drawer sizing
- MD-OVR05 replace rather than unnecessarily stack

## Confirmation
Status icon atom; toast, inline feedback, progress and confirmation panel molecules; confirmation page composition. Specific verified outcome, meaningful next step. Temporary toast only low-impact; persistent meaningful submission/transaction and receipt where appropriate. Accessible announcement; accurate workflow progress, no simulated business activity. Optional meaningful celebration, reduced motion, no delay.
- MD-CNF01 specific outcomes before generic success
- MD-CNF02 meaningful next actions before dead ends
- MD-CNF03 persistence proportional to importance
- MD-CNF04 accurate workflow progress before artificial activity
- MD-CNF05 meaningful milestones before decorative celebration

## Card
One defined entity; optional media, heading, description, metadata, badge, action; flat/bordered/elevated, concentric geometry. Contextual default light border, tinted layered elevation, existing panel flat, dark lighter surface/border. One dominant action, whole-card link OR explicit action, no improperly nested interactive controls. Avoid unnecessary card-within-card treatment; legitimate atomic composition allowed. Conventional grid consistent 4:3 default, 3:4 portrait, 16:9 wide; justified editorial exceptions. Reconcile existing Card definitions before rebuilding.
- MD-CRD01 one card, one defined entity
- MD-CRD02 context determines surface treatment
- MD-CRD03 clear action hierarchy
- MD-CRD04 composition before unnecessary nesting
- MD-CRD05 consistent media ratios within conventional grids
- MD-CRD06 contextual dark surfaces before excessive shadows

## Pricing
Optional module, not required section. Reuse Card/Button/Badge/Segmented Control; one justified recommendation, evidence for popularity, concise feature differences with complete comparison available, actual prices and billing intervals, no artificial toggle. Annual savings = 12 × monthly price − actual annual total, compare equivalent offerings; disclose actual charge and interval. Business pricing data is not a design token.
- MD-PRC01 one justified dominant recommendation
- MD-PRC02 meaningful distinctions before decorative labels
- MD-PRC03 feature differences before unnecessary repetition
- MD-PRC04 clear action hierarchy before competing CTAs
- MD-PRC05 calculated monetary savings before unsupported claims

## Landing composition
No prescribed section order. Specific customer outcomes, relevance, purposeful color, authentic business proof and demonstrated capability. No fabricated testimonials or mandatory modules.
- MD-LND01 customer outcomes before generic adjectives
- MD-LND02 purposeful color before decorative distraction
- MD-LND03 clear action hierarchy before competing CTAs
- MD-LND04 authentic proof before unsupported credibility claims
- MD-LND05 demonstrated capability before abstract feature claims

## Radius and geometry
See semantic spec. Functional pill/circle/track; circles square with 50% radius. Edge-contact corners square where appropriate: bottom sheet top corners rounded; top sheet bottom; left drawer right; right drawer left; floating modal all; flush navigation square, floating rounded. Inward/outward concentric formula includes border geometry. Flush media parent clips, inset calculated inner radius, standalone semantic media radius. Prefer scoped clipping if full card would obscure focus/menu/content. Native per-corner and clipping first. Proposed modifier names is-edge-bottom/top/left/right, is-floating, is-media-flush pending inventory; no duplicate classes.
- MD-RAD01 calculated concentric radii before arbitrary nested corners
- MD-RAD02 approved scale before independently entered values
- MD-RAD03 functional shape before literal magnitude
- MD-RAD04 exposed corners before edge-contacting corners
- MD-RAD05 calculated surrounding radii before mismatched rings
- MD-RAD06 parent-controlled clipping before redundant flush media radii

## QA
Verify all applicable states, contrast on actual surfaces/crops/video, keyboard/focus, target dimensions, reflow, labels/autofill, specific errors, data preservation, native semantics, actual delivery, selection synchronization, overlay dismissal and containment, card interactions and geometry, pricing claims and billing, reduced motion. No pass without evidence. See MD-STD-006.

### Button icon configuration (MD-ADR-153)
Preserve the link overlay and native slots. Independent `Icon Leading` and `Icon Trailing` Boolean properties default false; bind each to its own icon wrapper visibility. Leading wrapper before label, trailing wrapper after label. Reuse `icon-1x1-button` and `button-icon-slot`; 1.25rem icon, .5rem flex gap, currentColor, no shrink. Decorative icon wrappers aria-hidden=true; no interactive content in icon slots. No extra root classes. Standard button horizontal padding 1.5rem; minimum height 2.75rem desktop/tablet, 3rem mobile. Native properties govern content and visibility, classes govern appearance, data attributes govern behavior where needed. Preserve legacy trailing slot and visibility IDs during migration. Validate all four icon combinations, accessible overlay naming and actual hidden layout.
