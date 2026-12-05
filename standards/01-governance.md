# MD-STD-001 Governance
Target version 1.0.0; consolidation pending ratification.

Authority in descending order: applicable legal, security, privacy and contractual obligations; explicit owner approval and approved architectural decisions; governing standards; canonical specifications; approved site configuration and scoped exceptions within authorized bounds; reference implementations; supporting references; AI plugins and tools. Resolve conflicts explicitly; no tool may silently override standards.

MUST denotes a requirement; SHOULD denotes a default with justified exceptions; MAY denotes permitted choice. Record proposal, approval, implementation, verification, deprecation and retirement separately. Approval is not evidence of implementation.

Owner approval is required for architectural changes, exceptions, release tags and each publication. Change reusable resources in Core first; inspect dependencies, verify affected sites and real devices, and propagate only after regression verification. Exceptions record scope, rationale, affected resources, approval and review date; never waive mandatory accessibility, legal or security obligations.

Version standards, specifications, shared runtime, Webflow reference implementation and plugin independently. Production uses immutable release tags; no unversioned CDN references. Do not move or reuse tags. Preserve legacy code and contracts until migration is verified. Architecture target 3.0 does not itself authorize a runtime v3.0.0 tag.

Quality is built into the system, not inspected into the finished product. See MD-STD-006 for gates and MD-STD-007 for configuration approval.
