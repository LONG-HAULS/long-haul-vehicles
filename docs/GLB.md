# GLB 3D Models

Real binary glTF 2.0 files, units in meters, original LONG HAUL models — **30 models**.

- Trucks (20): `models/glb/trucks/` — semi tractors (`lh-day`, `lh-sleeper`, `lh-flat`, `lh-tank`, `lh-stock`, `lh-heavy`, `lh-city`, `lh-ranch`, `lh-semi-aero`, `lh-semi-classic`), pickups (`lh-pickup`, `lh-pickup-dually`), box trucks (`lh-box`, `lh-box-reefer`), `lh-dump`, tow (`lh-tow`, `lh-tow-heavy`), `lh-cement`, `lh-garbage`, `lh-utility`.
- Trailers (10): `models/glb/trailers/` — `dry-van`, `refrigerated`, `flatbed`, `tanker`, `livestock`, `heavy-equipment`, `gooseneck-flatbed`, `enclosed-cargo`, `car-hauler`, `dump-trailer`.
- Manifest: `models/glb/manifest.json` (id, name, file, bytes for all 30).
- Regenerate after editing a spec in `models/trucks|trailers/*.json`: `npm run generate:glb` (zero dependencies).

Each GLB has named nodes (cab, hood, glass, wheels + hubs, grille, headlights, mirrors; distinctive bed/cargo box/dump bed/rollback/boom/mixer drum/compactor/service body; trailer body, ribs/slats, reefer unit, tanker hatches, ramps, landing gear, lights) and PBR materials (paint, glass, chrome, tire, frame, emissive lights). Load with Babylon.js `SceneLoader`, Three.js `GLTFLoader`, or open in Blender.

Honest limit: procedural low-poly models built from the JSON specs — not scanned/licensed vehicle models.
