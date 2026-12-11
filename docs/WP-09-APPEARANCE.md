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

## WP-09B staging regression (2026-12-10)
Published staging only at 13:22:26 Eastern, candidate 87746c998e875f7af6e635b9b2db6748ac4e9739. Owner report: 1 pass (Light appearance), 3 failures (automatic Dark, page background/text adaptation, navigation adaptation), 7 not tested. Screenshot shows dark Chrome chrome with light page background and dark text. Browser preference signal, root activation class and compiled Theme mode inheritance are unverified; screenshot alone does not establish which layer failed. Record REG-006; block WP-09B acceptance. Do not change semantic colors before isolating the activation failure. No further publication authorized.

## REG-006 mobile regression, 2026-12-10
Initial staging test failed visual dark appearance. URL-opt-in Style Guide diagnostic established successful system detection, root activation, runtime initialization and native Theme variable inheritance on the tested device. Native Body lacked background-color binding; bound main/noPseudo background-color to Background/page (variable-ea739747-822d-5439-93cf-b94a8e5ad6ec). Existing Body declarations independently verified unchanged. Rollback: https://chatgpt.com/space/page_ed44886e455481919b81178cb2ea04ed . Staging publication 17:43:07 Eastern, revision 87746c998e875f7af6e635b9b2db6748ac4e9739. Owner confirmed 6/6 mobile regression checks: Home background dark, Hero heading light, supporting text light, both buttons readable, Quote Sheet adapts, switching to Light restores original appearance. REG-006 functional defect resolved for tested device. Broader contextual, responsive, first-render, keyboard, cross-browser and measured contrast verification remains pending. Temporary page-scoped diagnostic remains installed; remove under rollback-controlled cleanup. WP-09C semantic reconciliation and WP-09D appearance UI pending. No production release or merge to main.

## WP-09D appearance choice, 2026-12-11
Saved in Designer, not published. Sheet / Site Settings (component 17671aee-7de0-e036-73b5-7710e7986341) has a new Appearance section between App and Privacy & cookies: `div.settings_section[data-settings-section=appearance][role=radiogroup][aria-label=Appearance]`, a visible `h2.heading-h4` (aria-hidden, the group carries the name), then three full-row `label.settings_row[data-settings-row]` rows. Each row holds `settings_row-text` (title, and for System a one-line description) and a native `input.form-radio[type=radio][name=core-appearance][data-appearance-option=system|light|dark]`. Order: System default, Light, Dark. No Save button: core-appearance.js applies and stores the choice on change. No quiz auto-advance behavior.

Native Webflow form radios need a Form parent, and the Settings sheet is not a form, so the rows are Webflow custom elements (label, input) styled with existing classes; no new classes. Shared sheet-row tap feedback in core-v3-extensions.css now also covers `label[data-settings-row]` (hover, pressed, keyboard focus ring via `:has(:focus-visible)`, reduced motion).

Also 2026-12-11: the temporary REG-006 Style Guide diagnostic was removed; the Style Guide footer keeps only core-documentation.js.

Pending: repoint site code to the commit carrying the label-row CSS, staging publish (owner approval), and checks on phone, tablet, desktop, keyboard and both color modes.
