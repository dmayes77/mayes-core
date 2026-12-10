# MD-SPEC-003 Semantic Inventory
Target 1.0.0. Semantic collections Core (dimensions), Theme (colors), Surface (geometry), Motion (behavior). Dependencies may consume other semantics without cycles. Classes consume semantics. Names are target paths, verify native identifiers.

## Core
Spacing names nominal px at 16px root: 0,8,16,24,32,40,48,64,80,96,128 = Sizes/0,1,2,3,4,5,6,8,10,12,16 respectively. Values stay REM; MD-ADR-076 supersedes 056. gap-24 etc. only as needed.

Section small desktop/tablet/mobile 4/4/3rem; medium 6/5/4; large 8/6/5. Page gutter desktop 2, tablet/landscape 1.5, portrait 1rem. Safe-area env and fixed-bar compensation. Containers xsmall 24, small 40, medium 56, large 72, xlarge 80rem.

Typography Display steps 5–6, H1 4–5, H2 3–4, H3 2–3, H4 1–2, Body Large 1, Body 0, Small -1. Headings 600 heading family, body 400 body family. Line heights Display/H1 1.1, H2 1.2, H3/H4 1.4, body/large 1.5, small 1.4; derive from base coefficients. Letter spacing 0 unless justified. H5/H6 use appropriate HTML with existing visual roles. Fluid clamp between 22.5 and 80rem: slope=(max-min)/(Wmax-Wmin); intercept=min-slope*Wmin; REM + vw expression. 

| Control | Value |
|---|---|
| button desktop/tablet | 2.75rem |
| button mobile | 3rem |
| standard input visual | 2.5rem |
| floating-height minimum | Sizes/7 = 3.5rem |
| chip visual | 2.125rem |
| badge minimum | 1.5rem |
| tap-target | max(2.75rem,44px) |
| inline padding / gap | 1 / 0.5rem |
| checkbox-size / radio-size | Sizes/3 = 1.5rem |
| switch-width / height | Sizes/6 / Sizes/3 |
| segment-height visual | Sizes/5 = 2.5rem |
| selection-row-height minimum | Sizes/6 = 3rem |
| Form/feedback-space | Spacing/16 = 1rem minimum |
| Form/field-gap | approved spacing role; exact binding pending |

Icons xsmall .75, small 1, medium 1.5, large 2, xlarge 3rem; currentColor. Navigation desktop 4rem, mobile header/action bar 4rem pending verification. Breakpoints desktop >=992, tablet 768–991, landscape 480–767, portrait <=479. Overlay snap points 15/50/92dvh, adaptable to content, keyboard and safe areas. Drawer candidate width clamp(20rem,30vw,40rem), max-width 40vw; validate conflict at narrow/zoomed contexts, switch container as needed.

## Theme
Background page, secondary, elevated, inverse, brand, brand-subtle, overlay. Text primary, secondary, muted, inverse, brand, accent, link, link-hover, placeholder. Action Primary/Secondary/Accent: background, foreground, border, hover-background, hover-foreground, hover-border, active-background, active-foreground; disabled shared as needed, outline/text variant coverage to verify. Border default/subtle/strong/inverse/brand; Focus ring/offset-color. Feedback Success/Warning/Error/Information/Rating background/foreground/border/icon as needed. Gradient primary/accent/overlay start/end optional. Base is client default; optional Dark and On Image. Reuse existing roles for selection, input and promotional labels; instantiate aliases only if distinct responsibility. Solid text default; dark elevated surfaces progressively lighter. Scrim reuse overlay/gradient roles; no new alpha system.

## Surface
Radius none 0, small .5, medium 1, large 1.5, xlarge 2rem; pill/circle functional exception. Default button/input/media small, sheet large, chip pill. Concentric inner=max(0,outer-effective inset); outer=inner+effective offset; account for borders/reference edges. Default card inner .5 + padding 1 = 1.5rem excluding border. Edge-aware square corners, parent clipping for flush media, preserve focus. Border width none 0, default .0625, strong/focus .125rem.

Elevation flat none; low/medium/high two layers, X=0, positive Y. Multipliers of .5rem base:
| Level | Contact Y / blur | Ambient Y / blur |
|---|---|---|
| Low | .125 / .25 | .25 / 1 |
| Medium | .25 / .5 | .5 / 2 |
| High | .5 / 1 | 1 / 4 |
Both start with dark neutral 10% alpha, validate rendered result; supersedes single-shadow formula. Glass subtle .5, standard 1, strong 2rem; alpha background/border, solid fallback; no navigation blur.

## Motion
Duration instant 0, fast 100, standard 200, moderate 300, slow 400, extended 600ms. Distance none 0, small .5, medium 1, large 1.5rem. Scale default 1, pressed .98, emphasis 1.02. Opacity hidden 0, visible 1. Stagger 50/100/150ms. Easing Linear/Enter/Exit/Standard exact coefficients pending verification. Reduced motion required.

Inventory control: exact native modes, identifiers, class bindings, context colors, easing, drawer and component states require technical verification; no new collection or mathematical scale.
