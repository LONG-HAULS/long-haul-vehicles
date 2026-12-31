# Adding a vehicle

1. Add the vehicle to `data/trucks.json` (unique id, `category`, `bodyType`, compatible trailer ids) or a trailer to `data/trailers.json` (unique id, `category`).
2. Add `models/trucks/<id>.json` or `models/trailers/<id>.json` procedural spec (boxes/cylinders in meters, named parts, materials: paint/trailer/glass/chrome/frame/tire/light/tail/white/dark).
3. Run `npm run generate:glb` to rebuild the GLB files + manifest.
4. Run `npm test` — validation checks ids, categories, trailers, model files, and every GLB.
