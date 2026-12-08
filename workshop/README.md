# BMU Workshop — Evidence Core v0.1

A dependency-free experimental lifecycle module for BMU, separate from UI and persistence.

`conceived → planned → built → tested → deployed`

Every transition requires a stage-specific evidence reference. Tests must report `pass` and deployments must report `verified`. The core validates declared evidence structure; it does not independently authenticate references, execute tests, verify deployments, or grant accreditation. Production integration must enforce those checks and authorization on a trusted backend.

## Reproduce

```sh
node --test workshop/core.test.mjs
```

Sprint V, 2026-12-08: executed in an isolated Linux environment with Node v22.16.0. 10 tests, 10 passes, 0 failures. The Git blob IDs of the tested files match GitHub read-back: `5340316c1e63521bf56857d94360fd174bf1bc13` (core), `d4222d124a441787ae949d0a3c8f2169c0588494` (tests).

Not yet wired into React, learner profiles, curriculum, or a server. Full `npm run check` and browser integration remain required before merge. No deployment or remote CI rerun performed by this sprint. The default branch is unchanged.

## Next gates

- Add typed integration with the existing learning contracts and navigation.
- Implement trusted evidence verification and role authorization before shared persistence.
- Add UI and integration tests, then execute the canonical `npm run check` locally.
- Merge only after validation and review.
