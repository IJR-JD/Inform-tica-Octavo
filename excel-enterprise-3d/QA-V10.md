# QA V10 — progression and gameplay review
Baseline V9 run 46692613972: deployment and verify-public success. Scope: Excel Enterprise game, not the complete institutional website.
## Design findings and corrections
- First scenario required choosing resources, prices, budget and formulas simultaneously. V10 uses previously paid finished inventory, and only three order cells editable.
- SUM and MAX previously introduced together before an isolated SUM exercise. V10 separates references, SUM, MIN, net purchasing MAX, then IF.
- Previous IF rule set workforce to zero if demand exceeded capacity; unrealistic. V10 uses a bulk contract rule: if requested demand >= contractual threshold, apply agreed discount.
- Salary could be set to zero; V10 fixes the contract wage at 100 EC throughout campaign. Finance budget is introduced only when production resources become variable. Free mode remains unrestricted.
- Previously every scenario opened with defaults unrelated to the situation. V10 starts with documented scenario resources and unlocks 3, 4, 5, 8, 9 editable cells. Other cells remain readable. Model and XLSX save paths enforce locks.
- Preview without cost explains insufficient capacity, price, budgets and failed skills; settlement remains separate. Retries retain history and start with the same resources.
- Scenarios are separate contracts; no cumulative balance across campaign; free mode retains cumulative economic play. V10 starts a new campaign namespace so old completed V9 levels cannot bypass new gates.
## Automated validation
Predeploy tests execute real apply(), not merely assigning evaluated values; validate locked salary, stale attempt, fixed cap, real function results, zero production in tutorial, pricing error, IF policy and all five solutions. Browser suite validates readonly fields, preview nonmutation, actual XLSX, full campaign, synchronized tabs, gallery and original free mode. Browser and predeploy jobs are separate; consult Actions for actual results.
## Limits
Designed for grade 8 based on the existing project, not a validated classroom study. Difficulty is a designed increase in independent variables and formula composition; actual learner performance requires pilot testing. Three.js animation is representational and turns are discrete, not continuous production. Independent-device PeerJS is still unverified. Client-side locks are pedagogical, not tamper-proof assessment. Formula support remains a subset of Excel.
