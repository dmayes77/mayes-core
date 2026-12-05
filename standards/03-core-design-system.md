# MD-STD-003 Core Design System
Target version 1.0.0.

## Architecture
Atomic levels: Tokens, Atoms, Molecules, Organisms, Page Architecture, Pages. Higher levels may consume any lower level. Universal Core is business-neutral; Base owns common infrastructure; Optional Modules are requirements-driven; Client Implementation owns identity, content, compositions and integrations.

Six collections: Base, Primitives, Core, Theme, Surface, Motion. Webflow's default Base collection is the authoritative configuration boundary; it holds foundational inputs. Primitives contains seven calculated groups: Sizes, Typography, Colors, Neutrals, Alphas, Glass, Duration. Core, Theme, Surface and Motion own semantic roles. Classes consume semantic variables, not Base or Primitives, except documented exceptions. Dependencies never point upward or form cycles. Routine configuration changes only approved Base inputs; other variable changes require governed design system development. Base system defaults remain protected by governance. Collection separation is not proof of enforced editing permissions. See canonical specifications.

## Variable laws
- MD-VAR01: Base is the sole collection for manually configured foundational inputs.
- MD-VAR02: Primitive values are calculated or referenced, not independently configured.
- MD-VAR03: Semantic variables reference governed values or approved mathematical relationships.
- MD-VAR04: Routine site configuration does not modify calculated or semantic definitions. Governed system development and documented technical constants remain distinct from configuration. Temporary legacy compatibility resources must be reconciled before release.

## BMSD
Base = structure and dimensions; Modifier = identity, variation or functional purpose (including state/layout where applicable); Surface = visual treatment; Decoration = optional visual enhancement. MD-ADR-152 supersedes BSMD naming and order: Base → Modifier → Surface → Decoration. Base required; other responsibilities optional where defaults suffice. Decoration must not override structural, identity or surface responsibilities. Example: `button is-primary is-tinted is-raised`. Class attribute order documents responsibility; CSS cascade is governed by selector specificity and stylesheet order, not HTML class order. Normally 1–3 manually assigned styling classes, maximum four; normally one per responsibility and three meaningful words per name. Maximum one combo nesting. Independent styling through controlled class attributes where verified; distinguish native combos from independent classes. Runtime classes excluded from manual count; utilities classified, not a loophole. Consolidate repeated combinations. Blocks use hyphen names, elements underscore (bottom-nav_tab), modifiers is-*. Inspect dependencies before rename or removal; rename combos before global classes, variables largest first where collisions matter. Never blindly clean unused styles on Mayes Digital.

## Structure
Canonical responsibilities: section > padding-vertical > padding-horizontal > container-* > section-layout (row/column/grid), omit unnecessary wrappers. Structural Page Templates permitted, predetermined visual sites not required. 60/30/10 flexible guidance, not compulsory layout. Media default 4:3, portrait 3:4, wide 16:9; preserve justified square/other existing use until mapped. Native component contracts specify anatomy, properties, slots, variants, states, dependencies, responsiveness, accessibility and laws. Shared Libraries require evaluation before mandate. No imported Relume class system/components/templates; external references for inspiration only.

## Mobile
Primary header logo/chip destinations; secondary back/title/ellipsis settings; sensible direct-entry back fallback. Bottom quick actions configured per business (Call, Message, Quote, Share reference, not mandatory). Flush and Float variants, no navigation blur. Native modal sheets with accessible close and safe areas; account for fixed bars and keyboard. Business Settings/Hours and shell-data authoritative. See overlay contracts and SCR. Preserve existing legacy navigation until mapped.

## Components
See [canonical contracts](references/core-design-system/components.md) for approved badge, button, form, selection, overlay, confirmation, card, pricing, landing and geometry rules. Reuse approved resources before adding definitions; native validation required.
