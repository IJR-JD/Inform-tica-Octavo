# QA V9 — review and release criteria
Baseline: V8 commit 9d2a0d8dbe80bd3e8201121daf098511b3b87187, Actions run 46688613604. All existing unit and browser checks passed. Evidence artifact 15510309138 contains 16 screenshots. Inspected campaign full-page screenshot: plant consists of primitive shapes; customer names and quantities compete for space; lower workbook contains long instructional content and save controls at bottom.
| Finding | Severity | Remediation | Validation |
|---|---|---|---|
| Hard-coded duplicated scene geometry | Medium | Shared 15-type library, original assets and gallery | Asset bounds, mesh validation, live catalog |
| Customer identity weak | Medium | Distinct model colors and 3 original portrait vectors | Actual customer dialog and world bubble |
| Saved formula badge could mask incorrect draft | Medium | Distinguish current draft from saved verification | Browser modifies previously approved formula |
| Async XLSX import could overwrite a newer sheet | High | Guard role, ticket and version after await | Existing stale-file tests; code inspection for concurrent import |
| Retry write only checked day | Medium | Explicit campaign ticket on edit/host validation | Existing stale workbook test; code inspection |
| Motion continued after settlement | Medium | Freeze productive movement on closed phase | Code inspection; existing settlement tests |
| No pre-deploy unit gate | High | Syntax, economic, campaign, asset checks before publishing | CI |
| No visual catalog / audio feedback | Medium | Interactive WebGL asset catalog; audio off by default | Browser gallery and audio toggle |
| Long workbook | Medium | Sticky action row, remove blank rows, clearer skill cues | Browser regressions and screenshot |
## Scope
Game path only, not a full audit of the entire institutional repository. Browser suite uses Chromium software WebGL, not a physical GPU. Actual independent-device PeerJS connectivity and classroom network behavior are not verified. Client storage is not a secure grading database; users can modify local storage. Formula engine is intentionally limited. Audio toggle is tested, not acoustic quality. No professional 3D rig/GLB export, external licensed art or real-world user testing. No claim of complete accessibility conformance. Public tests run after deployment; pre-deploy tests run first.
## Reproduction
GitHub Actions Deploy Informatics Learning Hub; see job logs and screenshot artifact for measured results. Run asset unit test after bundling Three.js. The public smoke verifies the exact release stamp before testing.
