# Original asset library

All procedural geometry, SVG portraits and synthesized sound cues in this directory were authored for Excel Enterprise 3D. No downloaded models, textures, fonts or recorded audio are included. Third-party Three.js is distributed separately under its own MIT license.

## Runtime integration
- models.mjs: 15 reusable builders, shared geometry/material cache, asset IDs, local units, editable JS source.
- visuals.mjs: three customer portraits and four optional, original Web Audio cues.
- index.html / gallery.mjs: actual WebGL preview of every model, not mock screenshots.
- The game uses the same builders as the gallery. The visual library does not modify economic decisions; the existing model controls quantities and status.
- Materials that change with individual customer or machine state are independent instances.
- The scene uses a stylized industrial low-poly design, with original assets. No GLB/FBX export or skeletal rig is included.

Models: CNC, worker, customer, truck, raw warehouse, finished warehouse, crate, conveyor, financial beacon, forklift, office, tree, lamp, pallet, sign.


## Factory District V12
- `district.mjs`: six original static module types (reception kiosk, safety rail, quality bench, dispatch bay, utility station, entry gate), shared material/geometry cache, eleven instances in live scene, plus flat markings.
- `art/`: eight editable 480×240 SVG illustrations (welcome, camera, spreadsheet, five missions) and one SVG icon sprite with eight symbols.
- `artwork.mjs`: URL registry and context routing; `../district.css`: design tokens and applied visual style.
- All assets are original code/vector geometry; no external stock illustrations, raster textures or fonts. No GLB/FBX export; the game uses procedural Three.js directly. Decorative modules do not add gameplay mechanics. The original 15 dynamic model types and their gallery remain available.
- Gallery shows all 21 model types, eight artwork thumbnails, three portraits and four sounds. Tests inspect geometry, image loading and actual game integration. Chromium software WebGL is not a physical-GPU benchmark.