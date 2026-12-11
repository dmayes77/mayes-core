# WP-02 | Asset loading contract

Development candidate only. Existing clients remain on their approved release. All Core CDN assets use immutable revision `63a79b02663f6d8fa702a60be1e51bcf03818ee9`.

## Required site assets
`core.css` and `core.js`. Keep native Webflow variables and classes. Early consent initialization must remain before any analytics tag; preserve site consent policy. Provide a site-specific initial theme-color meta derived from the default navigation surface. CoreThemeColor updates it from the visible navigation background, using the contextual page token for glass compositing. Browser support and mobile behavior require testing.

## Optional capabilities in this reference environment
| Scope | CSS | JavaScript |
|---|---|---|
| Site PWA | core-pwa.css | core-install.js, core-refresh.js |
| Site business and sharing | none | core-business.js, core-share.js |
| Home, Our Work, Chips Trial, Components | core-before-after.css | core-before-after.js |
| Site-wide when shared Quote Sheet is enabled | core-quiz.css | core-quiz.js |
| Setup Guide, Style Guide, Components | core-documentation.css | core-documentation.js |

The above is the saved cutover configuration, not a universal loading requirement or proof of consumer coverage. The shared Quote Sheet contains Form / Quote Quiz; its capability is therefore loaded site-wide in this reference environment. Other nested consumers still require regression testing. Business initializes before Install. Load each module once; do not mix versions.

## Saved site-wide head
```html
<meta name="core-consent-mode" content="opt-out">
<script>
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
(function(){var c={};try{c=JSON.parse(localStorage.getItem('core-consent-v1'))||{};}catch(e){}
var o=document.querySelector('meta[name="core-consent-mode"]'),out=!!o&&o.getAttribute('content')==='opt-out';
var a=(typeof c.analytics==='boolean'?c.analytics:out)?'granted':'denied',m=c.marketing?'granted':'denied';
gtag('consent','default',{analytics_storage:a,ad_storage:m,ad_user_data:m,ad_personalization:m,wait_for_update:500});})();
</script>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="Core">
<meta name="theme-color" content="#111E45">
<meta name="core-schema-type" content="LocalBusiness">
<!-- Mayes Core 3.0 development: immutable candidate -->
<meta name="core-appearance" content="enabled">
<script src="https://cdn.jsdelivr.net/gh/dmayes77/mayes-core@63a79b02663f6d8fa702a60be1e51bcf03818ee9/dist/core-appearance-head.js"></script>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/dmayes77/mayes-core@63a79b02663f6d8fa702a60be1e51bcf03818ee9/dist/core-appearance.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/dmayes77/mayes-core@63a79b02663f6d8fa702a60be1e51bcf03818ee9/dist/core.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/dmayes77/mayes-core@63a79b02663f6d8fa702a60be1e51bcf03818ee9/dist/core-pwa.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/dmayes77/mayes-core@63a79b02663f6d8fa702a60be1e51bcf03818ee9/dist/core-quiz.css">
```

## Saved site-wide footer
```html
<!-- Required shared engineering -->
<script src="https://cdn.jsdelivr.net/gh/dmayes77/mayes-core@63a79b02663f6d8fa702a60be1e51bcf03818ee9/dist/core.js" defer></script>
<!-- Enabled site capabilities -->
<script src="https://cdn.jsdelivr.net/gh/dmayes77/mayes-core@63a79b02663f6d8fa702a60be1e51bcf03818ee9/dist/core-business.js" defer></script>
<script src="https://cdn.jsdelivr.net/gh/dmayes77/mayes-core@63a79b02663f6d8fa702a60be1e51bcf03818ee9/dist/core-install.js" defer></script>
<script src="https://cdn.jsdelivr.net/gh/dmayes77/mayes-core@63a79b02663f6d8fa702a60be1e51bcf03818ee9/dist/core-refresh.js" defer></script>
<script src="https://cdn.jsdelivr.net/gh/dmayes77/mayes-core@63a79b02663f6d8fa702a60be1e51bcf03818ee9/dist/core-share.js" defer></script>
<script src="https://cdn.jsdelivr.net/gh/dmayes77/mayes-core@63a79b02663f6d8fa702a60be1e51bcf03818ee9/dist/core-quiz.js" defer></script>
<script src="https://cdn.jsdelivr.net/gh/dmayes77/mayes-core@63a79b02663f6d8fa702a60be1e51bcf03818ee9/dist/core-appearance.js" defer></script>
```

These snippets describe the development reference environment only. Client-specific consent, business metadata and optional PWA settings require approved site configuration. Preserve existing page-specific QA and experimental scripts.

The appearance lines (meta, head script, CSS and runtime) were added for WP-09 and were missing from these snippets until 2026-12-11; the snippets now match the saved site code. Page-level blocks (Style Guide, Components, Setup Guide, Our Work, Home) load documentation or before/after assets at the same pin.

## Android status-bar regression (2026-12-10)
The initial theme-color fallback was restored in the development head, preserving the existing dynamic controller. This is site-specific configuration, not a shared hardcoded color. Saved configuration verified; staging retest and installed-app manifest behavior remain unverified.

## REG-002 (2026-12-10)
Shared quote quiz dependency corrected: site-wide CSS and JS references added; duplicate references removed from Quote and Components. All six affected configuration blocks verified. Staging publication and runtime regression pending. No distribution change.

## REG-004: Native radio grouping compatibility (2026-12-10)
Quiz v1.0.1 supports opt-in `data-quiz-radio-group` on a single-question radio-only fieldset. The reference quiz uses `quote-service`, `quote-timing`, and `quote-size`. Native settings and element input-name readback disagree; a pilot native setting change did not synchronize the input name and was restored. The controller normalizes native names only for uniquely declared groups, preserving answer values. This is a scoped platform compatibility exception; verify actual radio exclusivity, validation, automatic advance, Back, keyboard behavior, independent form instances and submission payload before acceptance. CI run 25 passed engineering and CDN verification; all 38 saved site/page blocks matched the expected new pinned configuration. Staging retest pending.

## REG-005: Quiz navigation refinement (2026-12-10)
Quiz v1.0.2 hides Next on valid single-group required radio steps in pointer mode, retains manual Next for keyboard interactions and other question types, and advances on reselecting an existing answer. CI run 31 passed engineering and CDN validation. All 38 site/page blocks verified after updating 24 references in 14 blocks. Staging publication and mobile/keyboard regression remain pending. Adaptive appearance is a separate proposed work package and not included in this change.
