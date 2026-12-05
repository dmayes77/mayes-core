# MD-SPEC-002 Primitive Inventory
Target 1.0.0. Only Base holds manually defined foundational inputs and approved formula parameters. Eight groups. Instantiate only needed values.

| Group | Contract |
|---|---|
| Base | default-size 0.5rem; font-size 1rem; type-ratio 1.25; line-height 1.5; letter-spacing 0rem; heading/body/utility font inputs; regular 400, semibold 600; approved brand/neutral/feedback anchors; accent rotation and saturation per color spec; alpha 10%; duration 100ms; motion-scale 1; fluid-min-width 22.5rem and fluid-max-width 80rem |
| Sizes | N = default-size × whole N, including 0; instantiate required steps only |
| Typography | minus-1 = font-size / ratio; 0 = font-size; 1–6 recursive multiplication |
| Colors | Primary, Secondary, Accent, Success, Warning, Error, Information, Rating 50–900 as needed |
| Neutrals | 50–900 per color spec |
| Alphas | Primary, Secondary, Accent, Light, Dark and other justified families, approved five steps |
| Glass | 0–4 = default-size × N |
| Duration | N = base duration × N, as needed |

No semantic roles in Primitives. REM-first; em, %, vw, dvh, fr, ch, degrees, ms/s, unitless and px for platform breakpoints/justified technical exceptions. Root font respects browser settings. Fractional functional dimensions and justified negative spacing calculated in semantics. No competing ramps. See color spec for formulas. Migration from 0.25rem must remap consumers before changing base; do not merely double dimensions.
