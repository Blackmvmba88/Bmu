# 🗺️ BlackMamba University — Consolidation Roadmap

This roadmap replaces the old phase numbering with a validation-first path toward one canonical BMU platform.

## Foundational alignment

The [BMU Foundational Manifesto v1.1](./PHILOSOPHY.md) guides product and institutional development. The following design work translates its principles into future implementation; these items are not yet delivered.

- [ ] Specify BlackMamba Honors, cumulative achievement graph, evidence requirements and digital/physical recognition (including the Marco de la Excelencia and Vitrina de Honor).
- [ ] Design modular enrollment and merit-based scholarships, with academic quality and financial feasibility gates.
- [ ] Design consent-based academic identity and recognition of real-world contributions, including international opportunities.
- [ ] Define online and intensive campus learning pathways, continuous digital research access and institutional safeguards.
- [ ] Define the BMU Workshop as a learning and validation layer: reusable administration tools, documented experiments, evidence, and educational adapters to independently maintained BlackMamba projects. External device and transport projects remain out of BMU implementation scope unless separately approved; integrate educational capabilities only after maturity, safety and relevance review.

## Phase A — Canonicalize and validate

- [x] Declare `Blackmvmba88/Bmu` the canonical academic product.
- [x] Add ecosystem map for XarvisCore, Kodex and REALIDADAUMENTADA.
- [x] Normalize package identity and add `typecheck` / `check` scripts.
- [x] Add GitHub Actions validation for typecheck + production build.
- [x] Add machine-readable curriculum registry.
- [x] Document production security boundary for AI credentials and learner telemetry.
- [ ] Resolve all CI/type errors discovered by the new validation gate.
- [ ] Inventory duplicate or unmounted BMU components and classify them as active, candidate or legacy.

## Phase B — Normalize the BMU core

- [ ] Introduce a canonical module manifest/type shared by navigation, mastery map and curriculum.
- [ ] Reconcile every existing component with the curriculum registry.
- [ ] Replace hard-coded navigation tables with registry-driven navigation.
- [ ] Define a versioned telemetry event schema.
- [ ] Separate identity/profile persistence from learning-event persistence.
- [ ] Add tests for mastery transitions and telemetry reducers.

## Phase C — Integrate the wider BlackMamba ecosystem

- [ ] Import XarvisCore curriculum concepts as normalized BMU data.
- [ ] Add GeoMaster adapter.
- [ ] Add Kodex lab adapter.
- [ ] Add Kodex portfolio artifact adapter.
- [ ] Add profession-routing adapter.
- [ ] Add AR training adapter for REALIDADAUMENTADA.
- [ ] Keep experimental engines in source repositories until their contracts are stable.

## Phase D — Production AI and shared deployment

- [ ] Move provider API keys out of the browser bundle.
- [ ] Introduce BMU server/edge AI gateway.
- [ ] Add authorization for Alumno, Mentor, Maestro and Creador roles.
- [ ] Add rate limiting, quotas and structured AI audit logs.
- [ ] Define learner-data retention, export and deletion behavior.
- [ ] Replace local-only persistence with an optional synchronized backend while preserving offline-first behavior where useful.

## Phase E — Multidisciplinary missions

- [ ] Build a mission schema that can combine several domains.
- [ ] Ship a first mission spanning at least physics + mathematics + engineering.
- [ ] Connect music/frequency/oscillation material as a cross-domain lab.
- [ ] Generate portfolio artifacts from completed missions.
- [ ] Add mentor review and evidence-based mastery checkpoints.
- [ ] Add [Collaboration Lab](COLLABORATION_LAB.md) based on Mission Packets, roles, artifacts and evidence.
- [ ] Prototype Collaboration Lab locally before adding a social or network layer.

Collaboration Lab is a BMU module that absorbs the former `CLABORATIONMIT` concept. BMU remains the canonical academic platform.

## Phase F — Certification and institutional layer

- [ ] Define what BMU can certify itself versus what requires external accreditation.
- [ ] Create evidence packages: objectives, attempts, artifacts, assessments and mentor review.
- [ ] Version curricula and certification requirements.
- [ ] Add campus/node abstraction only after identity, persistence and authorization are production-ready.

## Validation rule

No large migration is considered complete until it passes:

```text
READ → PLAN → WRITE → READ BACK → COMPARE → VALIDATE
```

For code changes, `npm run check` is the minimum local/CI gate. Integration work should add domain-specific tests before obsolete implementations are removed.
