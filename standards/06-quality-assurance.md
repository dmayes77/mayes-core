# MD-STD-006 Quality Assurance
Target version 1.0.0.

Continuous configure, develop, inspect, test, correct, approve, publish, verify. Ten domains: architecture, design system, experience, responsive, accessibility, functionality, performance, organic visibility, data/integrations, security/privacy.

Test widths 320, 360, 375, 402, 440, 479/480, 767/768, 991/992, 1280, 1440, 1920 CSS px. Real Motorola Razr and iPhone SE supplement emulation. Verify touch, keyboard, orientation, scroll, safe areas and no unexpected horizontal overflow. WCAG 2.2 AA, internal 44x44 CSS px target, text contrast 4.5:1 normal, 3:1 large, 3:1 applicable nontext; visible unobscured focus, labels, alt, reflow, text resize, reduced motion, dialogs. Automated and manual testing. Component contracts add state, geometry, delivery and accessibility criteria.

CWV field 75th percentile targets LCP <=2.5s, INP <=200ms, CLS <=0.1. Separate lab results; unavailable field data is not a pass. Lighthouse review targets performance 90+, accessibility/best practices/SEO 95+; scores are not conformance or guarantees.

Verify real success, failure and interrupted workflows, delivery and notifications, CMS empty states, metadata, consent and secrets. Clicks are not conversions.

P0 critical outage/security/data loss; P1 major broken journey, mandatory accessibility, lead delivery or major architecture; both block release. P2 moderate correct or authorized exception if not mandatory; P3 minor document/prioritize. Results Pass, Partial, Fail, N/A (justify), Unverified. Mandatory partial/fail/unverified unresolved. Findings MD-QA-[SITE]-[NUMBER] include scope/env/page/component/domain/requirement/severity/result/expected/observed/repro/evidence/fix/regression/retest/verifier/date/exception.

G1 architecture; G2 experience; G3 functionality; G4 production readiness; G5 explicit release authorization. Verify after publication. Test reference Core first then impacted sites.

## Laws
MD-Q01 evidence before completion; Q02 standards before subjective preference; Q03 dependencies before modification; Q04 actual behavior before visual assumptions; Q05 accessibility before aesthetic compromise; Q06 customer outcomes before interaction completion; Q07 root cause before superficial correction; Q08 regression before propagation; Q09 verification before approval; Q10 authorization before publication.
