# Mayes Core 3.0 | Development candidate

Mayes Core is a native-first Webflow atomic design system, not a website template. It provides governing rules, semantic variables, reusable component contracts and shared engineering for distinct site experiences.

**Status:** WP-02 development cutover saved and structurally verified; staging publication, browser regression and owner acceptance pending. Existing client releases remain pinned and unchanged.

## Architecture

- Webflow owns native styles, component structure and the seven variable collections: Base, Primitives, Typography, Spacing, Theme, Surface and Motion.
- Base is the authority for manual foundation inputs; Primitives derive ramps; components consume semantic tokens.
- BMSD means Base, Modifier, Surface, Decoration. Maximum four classes; attributes and component properties express supported variants.
- Native behavior first; shared CSS and JS cover justified gaps. Product and site configuration remain separate.
- Reference pages demonstrate the system rather than prescribe a page template.

## Development installation

The Mayes Core 3.0 reference environment is pinned to immutable asset revision `2e8beaed0cb634b99f35a959009b6dd3ee6d5600`. Do not use a floating branch, and do not migrate existing clients without approval.

Preserve early consent initialization and site-specific metadata. Use the exact site and page loading configuration in [WP-02 asset loading](docs/WP-02-ASSET-LOADING.md). The required assets are `dist/core.css` and `dist/core.js`; optional modules are loaded only for approved consumers.

The required JS includes Sheet, Consent, Accessibility, Form, Disclosure, Overlay and Navigation Theme Color. The CSS includes shared base and v3 extensions. Native variables remain a dependency of the v3 candidate.

## Engineering

- Source: `javascript/`, `css/`; generated assets: `dist/`.
- Run `sh build.sh` to regenerate distributions; commit sources and matching distributions.
- Run `sh check.sh` for nine structural engineering checks.
- Development CI also checks pinned CDN assets byte-for-byte. This is not browser regression or release acceptance.

See [WP-02 migration record](docs/WP-02-MIGRATION.md), [asset loading](docs/WP-02-ASSET-LOADING.md), and [development acceptance](docs/WP-02-ACCEPTANCE.md).

## Release control

Development branch `develop/core-3-wp02` is isolated. No merge, release tag or production publishing is authorized by this documentation. Existing v2 instructions and historical decisions remain in the legacy documents and release history; they are not v3 installation authority.
