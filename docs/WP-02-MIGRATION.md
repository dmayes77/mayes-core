# WP-02 migration candidate

Development branch based on eb6b58e04e1678132e6f280415ca397db7e3739e. Existing v2.7.0 and main must remain untouched. Do not load this branch on any site before review and pinned release approval.

Source capture: current Mayes Core 3.0 Webflow head and footer. Removed dedicated raised-button tap-highlight block (head block 1). Extracted 38 remaining CSS blocks into shared and dedicated capability sources; mixed selectors in shared blocks require declaration-level separation. Preserve original order until cascade review. Form configuration and validation staged together. Accessibility keyboard handler reconciled with existing module; review disabled and modifier-key behavior. Documentation and refresh scripts remain separate. Early consent initialization stays inline; no metadata or site configuration exported.

## Outstanding gates
- Native-first declaration review, mixed optional selectors, skip-link contract reconciliation.
- Build and syntax checks, browser parity, form lifecycle, overlay keyboard and focus, CSS cascade, optional dependency contracts.
- Preserve client release tags. No Webflow cutover or publication authorized by this candidate alone.

Rollback snapshot preserved privately outside the public repository.
