# MD-STD-004 Webflow Development
Target version 1.0.0.

Native-first order: existing approved components; properties/slots/variants; approved classes/variables; native functionality; new reusable native resource; existing approved shared code; new justified custom code. No external class systems or imported templates. Native CMS bindings where available; centralized normalized data, conditional and empty states, verified forms and integrations. Shared Libraries only after compatibility and isolation checks.

GitHub mayes-core owns shared code. Preserve javascript/, css/, dist/, products/, base/, build.sh, check.sh, test/ and release pipeline. Webflow loads immutable release tags via jsDelivr; optional addons only where required. CSS owns only justified native gaps; JS safe initialization, no duplicate listeners, reduced motion and scoped behavior. Preserve existing data-sheet-*, data-business-*, data-consent-*, data-install-*, data-motion and data-core-* contracts until mapped. New behavior attributes use controlled data-core-*, data-motion-* or data-action as appropriate; native/ARIA semantics remain independent. IDs unique. No secrets in client code.

Inspect saved and rendered behavior, test Android Motorola Razr and iPhone SE, verify dependencies across pages, components, CMS, classes, modes and runtime. No publication without explicit owner approval.

## Laws
MD-D01 inspect before creating; D02 reuse before rebuilding; D03 configure before duplicating; D04 compose before extending; D05 native before custom; D06 semantic tokens before typed values; D07 centralize before replicating; D08 analyze dependencies before changing; D09 verify before declaring completion; D10 authorization before publishing.
