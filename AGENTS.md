# TI8 contributor instructions
- Preserve one static application for GitHub Pages and localhost; do not fork the educational UI.
- The capstone is in proyecto-empresa/ and is linked from root index.html. Eight checkpoints are formative, final workbook is independently assessed.
- Never use the personal Supabase project; institutional target cbrekmtcjxsmwgeqzhlb only. No credentials or real student information in repository, logs, ZIP or tests. Use public keys only; do not enable anonymous sign-in or self-registration without institutional approval.
- Inspect schema before applying migrations. Do not apply 001/002 to an unrelated project. Verify RLS with two real test identities (synthetic data), anonymous denial, disabled student denial, duplicate insertion, server timestamp, and web/local cross-device resume.
- Run node tests/capstone-qa.mjs and node --check proyecto-empresa/project.mjs. Run existing module and game regression tests and public deployment smoke tests. No claim of real sync until it has been verified.
- Preserve existing localStorage keys and separate demo from authenticated progress. Never convert client-side checks into official marks.
- Next steps: secure teacher dashboard scoped to assigned groups; robust token refresh and authenticated offline outbox with explicit shared-PC privacy; real workbook formula/structure validation; automated browser tests; installer/package only after parity and data security checks.
- Windows local: powershell -ExecutionPolicy Bypass -File local/start.ps1. Install Python and Node LTS first. Server binds loopback, never public LAN.
