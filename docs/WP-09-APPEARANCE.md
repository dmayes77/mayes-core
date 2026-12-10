# WP-09B Native adaptive appearance foundation
Status: saved development configuration; not published or runtime accepted.

## Native authority
Theme collection: Base mode and Dark mode, activated by native classes core-appearance-light and core-appearance-dark. Existing On Image and contextual Dark modes, Typography and Spacing responsive modes, and foundational values retained. Native selector emission and nested inheritance require compiled CSS and browser verification.

## Optional capability
Opt in via meta name="core-appearance" content="enabled". Load core-appearance-head.js synchronously before appearance-dependent rendering, core-appearance.css in head, core-appearance.js defer in footer after core.js. All three are standalone distributions; no design-color duplication. Root data-core-appearance, data-appearance-preference, data-appearance-resolved and mutually exclusive native classes. System default; storage key mayes-core:appearance; explicit Light/Dark overrides; storage errors tolerated; system and cross-tab changes synchronized. Runtime API CoreAppearance.set/get/init; change event core:appearance-change; existing CoreThemeColor.refresh invoked. Radio options data-appearance-option; current label data-appearance-current. Actual radio-group markup, independent group names and selector UI are WP-09D pending.

## Evidence
CI run 45 passed engineering and 16 pinned CDN comparisons. Candidate 87746c998e875f7af6e635b9b2db6748ac4e9739. All 38 site/page code blocks verified after saved activation and pin synchronization (14 changed). Rollback record https://chatgpt.com/space/page_20db06f83bec81919b02e3925980872a . Native classes verified: light 111dddad-57c0-7907-cfc8-f1a6866b1431; dark 5d6f427e-265e-a430-8ebc-215b50ff34df.

## Acceptance gate
Confirm generated Webflow CSS emits both activation selectors (unused-class pruning possible), root inheritance, nested contextual modes, modal inheritance, responsive modes, first render, storage restrictions, live OS changes, browser chrome limitations. If classes are omitted, retain them via intentional native reference elements on a test/reference page before retesting. Do not duplicate native color definitions. No staging publication authorized. No release or merge to main.
