# Semantic reconciliation: implementation notes
Date 2026-12-05. Candidate mapping only. Sources: MD-SPEC-003, variables.snapshot.json, priority-style-variable-edges.json, semantic-reconciliation.json.

## Scope
267 existing semantic records: Core 99, Theme 145, Surface 9, Motion 14. 224 target candidates: 86/80/36/22. 130 legacy records have proposed destinations; 137 require contextual resolution. A null destination is not permission to delete. Conditional target roles are not a creation list.

## Core
Preserve existing four responsive modes and pixel-equivalent spacing names; rebind to approved size steps. Section spacing and page gutter already match the target dimensions. Containers small/medium intentionally change from 48/64 to 40/56rem; add xsmall 24rem; review legacy xxlarge 96rem. Large/xlarge retain 72/80rem. Verify dependent layouts rather than treating changes as equivalent migration.

Calculated type endpoints (rem, base 1rem): Display 3.0517578125–3.814697265625; H1 2.44140625–3.0517578125; H2 1.953125–2.44140625; H3 1.5625–1.953125; H4 1.25–1.5625; Body Large 1.25; Body 1; Small .8. Clamp examples in manifest are evaluated reference values, not final dependency-preserving native expressions. Generate from approved base, ratio and viewport limits; verify resize and zoom. Legacy eyebrow, label, caption, utility, title, navigation and button roles require actual usage review. Do not blindly map font weights or tracking. Semantic font-family aliases are candidates to eliminate direct Primitive bindings. Preserve existing button/control minimums and mobile modes; add floating labels, selection controls, feedback space and overlay snap points. Exact field gap and navigation geometry remain pending. Review button max-height for clipping and input size for mobile zoom.

## Theme
Preserve Base, Dark and On Image modes. Map legacy Action and Button by actual intent, presentation and state, not merely name. Outline/ghost/glass need contextual role resolution; do not collapse distinct values without verification. Text/default→primary, subtle→secondary, dark background→inverse are candidate mappings, not proven equivalent. Legacy on-brand/on-accent/on-dark text must match actual contrasting surface; do not replace all with inverse indiscriminately. Legacy feedback subtle→background and feedback anchor→foreground candidates require contrast validation. Existing overlay currently references a solid neutral in base mode; verify actual backdrop behavior and alpha in all modes. Swatches are documentation-only candidates, not production semantic roles; inspect use before removal. Effect aliases must resolve by responsibility (shadow, border, overlay, glass, etc.), not nearest alpha. 47 Swatch and 15 Effect records account for 62 unresolved Theme records. Preserve all until usage is established.

## Surface
Existing .5/1/1.5/2rem radii retain dimensions but become calculated aliases. Legacy .25rem xsmall and .75rem button need geometry/configuration review. Border 1/2px become .0625/.125rem, respecting user font settings. Layered elevation target dimensions (rem): low contact .0625/.125, ambient .125/.5; medium contact .125/.25, ambient .25/1; high contact .25/.5, ambient .5/2. X/spread zero. Theme owns shadow colors; Surface may alias only where justified. Native multiple shadow binding and mode contrast remain unverified. Glass optional; no navigation blur. Functional shapes and edge-aware clipping per component contract.

## Motion
Fast/standard/slow 150/300/600ms intentionally change to 100/200/400ms. Add instant/moderate/extended 0/300/600 as needed. Legacy distance 8/24/48px becomes .5/1/1.5rem (medium/large change). Legacy scale emphasized .94 is not equivalent to target emphasis 1.02; inspect behavior. Muted opacity .6 and Scroll State threshold require usage review. Easing coefficients, native numeric duration binding and existing runtime token references need validation. Reduced motion required.

## Outstanding groups
- Core/Container: 1 records
- Core/Typography: 35 records
- Core/Button: 2 records
- Core/Icon: 1 records
- Theme/Background: 9 records
- Theme/Text: 6 records
- Theme/Border: 5 records
- Theme/Action: 2 records
- Theme/Gradient: 2 records
- Theme/Nav: 1 records
- Theme/Button: 8 records
- Theme/Effect: 15 records
- Theme/Swatch: 47 records
- Surface/Radius: 1 records
- Motion/Opacity: 1 records
- Motion/Scroll State: 1 records

## Exit criteria
Resolve all legacy consumers including breakpoints, pseudo states, component variants, page and element usage, CSS/JS and interactions. Record actual target role, mode, native ID, dependency, value, rollback and rendered verification. Validate semantic color combinations against approved contrast thresholds in context; no fabricated contrast pass. Check no cyclic references and no direct Primitive styling outside approved exceptions. Isolated target only; no live mutation or publish. This is not a completed native implementation.
