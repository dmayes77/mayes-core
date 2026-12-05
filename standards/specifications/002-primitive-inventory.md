# MD-SPEC-002 Base and Primitive Inventory
Target 1.0.0. Base is a separate collection, using Webflow's default Base collection. Only Base holds manually configured foundational inputs and approved formula parameters. Primitives contains seven calculated groups. Instantiate only needed values. MD-ADR-147 supersedes the previous placement of Base inside Primitives.

| Group | Contract |
|---|---|
| Base (separate collection) | default-size 0.5rem; font-size 1rem; type-ratio 1.25; line-height 1.5; letter-spacing 0rem; heading/body/utility font inputs; regular 400, semibold 600; approved brand/neutral/feedback anchors; accent rotation, saturation and lightness (80%) per color spec; alpha 10%; duration 100ms; motion-scale 1; fluid-min-width 22.5rem and fluid-max-width 80rem |
| Sizes | N = default-size × whole N, including 0; instantiate required steps only |
| Typography | minus-1 = font-size / ratio; 0 = font-size; 1–6 recursive multiplication |
| Colors | Primary, Secondary, Accent, Success, Warning, Error, Information, Rating 50–900 as needed |
| Neutrals | 50–900 per color spec |
| Alphas | Primary, Secondary, Accent, Light, Dark and other justified families, approved five steps |
| Glass | 0–4 = default-size × N |
| Duration | N = base duration × N, as needed |

Base inputs are authoritative; Primitives consume Base or other calculated Primitives without cycles. Native references or verified CSS expressions must use actual generated identifiers. Routine site configuration is restricted to approved Base inputs; mathematical defaults and standardized feedback values require governed approval. Configuration-time derived outputs, if required for HSC gamut/contrast optimization, are generated artifacts, not manually editable independent anchors. Legacy aliases and transitional resources are not canonical groups and must be reconciled before release.

No semantic roles in Primitives. REM-first; em, %, vw, dvh, fr, ch, degrees, ms/s, unitless and px for platform breakpoints/justified technical exceptions. Root font respects browser settings. Fractional functional dimensions and justified negative spacing calculated in semantics. No competing ramps. See color spec for formulas. Migration from 0.25rem must remap consumers before changing base; do not merely double dimensions.
