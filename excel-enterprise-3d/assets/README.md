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
