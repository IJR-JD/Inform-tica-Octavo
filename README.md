# Inform-tica-Octavo
Informática-Octavo

## Demostraciones animadas
- `motion-figures.js` / `motion-figures.css`: motor compartido (hoja de cálculo y editor HTML/CSS). Lo usan el Hub (`index.html`, vista Theory) y `unidad-01-excel/`.
- `hub-enhanced.css`: refinamientos visuales del Hub.
- `assets/gifs/`: GIF de cada tema (`topic-01…12.gif`) y de cada ejercicio de la unidad 01 (`u01-*.gif`); `assets/gifs/thumbs/` contiene las miniaturas ligeras de las tarjetas.

## TI8 Learning Studio
- `studio-shell.css`: shared light workspace appearance and global navigation across all seven routes.
- `tests/studio-shell-qa.mjs`: checks navigation, responsive widths and consistent diagnostic wording.
- Existing lesson engines, media, grading rules and browser storage are unchanged. The visual reference is an interpretation of AniMotionPDF; the private source was unavailable for exact parity.

### Vector media workspace
12 resolution-independent lesson previews generated from the original SVG engine; a direct step timeline and playback speed; 7 Unit 01 interactive figures and 15 contextual seed-based SVG illustrations in units 02–04. Existing MP4 files are retained as optional media. No external AniMotionPDF assets are copied because the private repository is inaccessible from the current connection.

### Shared Excel Core
All four calculation surfaces use `excel-core.js`. Scalar educational subset, not the Microsoft Excel engine. Spanish mode uses semicolon arguments and decimal comma (also decimal dot for existing exercises); English mode uses comma arguments and decimal dot. The extended lab provides ten optional challenges without changing existing module progress keys. Exclusions: full workbooks, arrays, dates, named ranges, exact Excel paste/format behavior, arbitrary Excel functions. Circular and syntax errors retain simulator-specific labels. Regression tests: `tests/excel-core-qa.mjs`.

### Independent module access
Modules 02–04 are available even when the preceding module is incomplete or has no local progress. The previous module is suggested for review only. Sequential verification within each module and existing progress keys remain unchanged.

### Full open learning path
Every lesson, video, figure, worksheet and optional final lab in modules 01–04 is accessible without prerequisites, including on a fresh browser. Individual checks record completion; editing or resetting one exercise revokes only that exercise, not others. The home page counts independent completions. No progress is fabricated by visiting content.

### Open learning release verification
Every module has static lesson content generated from its canonical exercise data, including theory, videos, seed tables and instructions. The interactive engine replaces it only after successful initialization. GitHub Pages stamps the actual commit in `release.json`, then runs fresh-browser checks against the public URL; a release is not considered fully verified until this job passes. `tests/open-learning-smoke.mjs` also checks the no-JavaScript fallback.

### Term I capstone workspace
My First Enterprise now has a responsive guided route, worked examples, evidence per stage, local practice resume/reset, workbook structure review and shared navigation. Existing diagnostic, modules, laboratory and game engines are unchanged. The new review is formative and local-only; institutional Supabase remains unconfigured. Browser smoke tests cover navigation and practice, and on public builds XLSX export/import.

### Focused navigation — Units 01–04
One active concept at a time, same explanations, examples, videos and interactive sheets. A successful check saves existing progress and advances automatically; errors stay in place. Sidebar and URL fragments allow free review; no-JavaScript fallback remains available. All localStorage keys are unchanged.

### Dedicated Theory and Workshop routes
All twelve cards now route to a dedicated applied workshop with three challenges. Complementary topics 05–12 have three guided theory concepts each. Existing 01–04 guided theory is preserved. The new workshop state is local and distinct from previous checkpoints; no institutional Supabase writes. Browser tests exercise all 36 solutions and reject incorrect answers.

### Excel point mode and range selection
The shared excel-selection.js controller is used by guided units 01–04, workshops and the full Excel Sandbox. Click a reference while composing a formula, drag an interval to insert its A1 range, or use Shift+click to select a rectangle. Point mode preserves the active formula editor and existing validation and storage. See tests/excel-selection-qa.mjs for mouse-driven Chromium coverage.

### Mastery learning (Theory and Workshop)
Each module is independently assignable; within it the first unapproved concept is the last unlocked concept. Correct answers unlock the next; navigation/hash cannot skip gaps. Editing or resetting a verified answer locks dependent steps without erasing later work. Workshops require all theory checks. Modules 05–12 have 24 specific theory checks under `theoryMastery`; old read-only flags remain stored but do not count. Next-module CTA requires the workshop. Local pedagogical control is not server-side grading or tamper-proof authorization. Browser QA solves 46 theory exercises and all 36 workshops with actual inputs.

Mastery navigation hardening: hidden guided exercise handlers reject inactive concepts; workshop approval rechecks Theory prerequisites; stale restored workshop pages reload. Modules remain independently selectable from the hub, but each module requires sequential Theory then Workshop. Local progress is not authoritative grading.
