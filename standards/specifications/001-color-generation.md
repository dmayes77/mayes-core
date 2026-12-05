# MD-SPEC-001 Color Generation
Target 1.0.0; approved relationships, implementation unverified.

Base endpoints: neutral light #F8F8F8, neutral dark #111111. Authored pure #000000, #FFFFFF, #FF0000 prohibited; source imagery/logo pixels not subject to this rule. Feedback anchors success #16803A, warning #EA580C, error #CF222E, information #0969DA, rating #E8A317. Primary brand required; secondary/extra only justified. Accent derived rather than independently typed.

## Ramps
Use OKLCH color-mix with endpoint proportions:
| Step | Mix |
|---|---|
|50|95% light|
|100|80% light|
|200|60% light|
|300|40% light|
|400|20% light|
|500|anchor|
|600|20% dark|
|700|40% dark|
|800|60% dark|
|900|80% dark|

Neutral step N = N/10 percent dark (50 = 5%, 900 = 90%); endpoints separate. Validate generated CSS paths and rendered gamut.

## HSC accent
Hue rotation complementary 180deg or analogous +/-30deg. Default sRGB gamut. Chroma 75–90% of maximum in-gamut OKLCH chroma at chosen L,H (default 85%). Target bright accent lightness of 80% (Base accent-lightness); compute chroma from the gamut boundary at the rotated hue and target lightness. Separate aesthetic anchor generation from contextual semantic contrast selection. Choose near-light or near-dark foreground; context variants when required. Action against underlying surface >=3:1 where applicable; normal text >=4.5:1, large text and applicable nontext >=3:1. Accessibility overrides saturation. Achromatic primary requires approved alternative hue. Deterministic gamut-aware generator is the reference calculation; contextual action treatments select validated ramp steps or borders. Native dynamic generation preferred; reproducible configuration-time output permitted only with regeneration verification.

## Alpha
Base 10%; approved steps 10,20,40,60,80. Use color-mix(in srgb, anchor, transparent (100-A)%). Only instantiate needed families. Tinted buttons use 20/40/60 percent default/hover/active; Outline uses transparent/10/20 percent. Validate each state on actual underlying surfaces. Composite against actual background for contrast. Readable text uses solid validated semantic colors by default; alpha for overlays, glass, shadows, badges and justified treatments. Status badge tint 10%; on dark surfaces, default text, icon and border use the corresponding feedback 400 ramp value (MD-ADR-149). Contrast validation on composited backgrounds governs contextual overrides. Other feedback components and light-surface badges retain their existing governed treatment pending reconciliation. Scrims use approved alpha and On Image foreground; verify actual responsive crops and relevant video frames. Never rely on color alone. No unverified contrast claims.
