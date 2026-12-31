# LONG HAUL Vehicles

Fourth LONG HAUL repository: every vehicle and trailer in the game — catalog data, customization parts, procedural model specs, and real GLB 3D model files. Original LH vehicles, no licensed brands. Texas home base.

## Contents
- `data/trucks.json` — **20 trucks**: 10 Semi Trucks, 2 Pickup Trucks (incl. dually), 2 Box Trucks (dry + reefer), Dump Truck, 2 Tow Trucks (rollback + heavy wrecker), Cement Mixer, Garbage Truck, Utility Truck. Each has category/body type, cab, hp, torque, engine, transmission, price, unlock level, fuel, wheelbase, weight, drive, seats, payload, tow capacity, compatible trailers.
- `data/trailers.json` — **10 trailers**: Dry Van, Refrigerated, Flatbed, Tanker, Livestock, Heavy Equipment Lowboy, Gooseneck Flatbed, Enclosed Cargo, Car Hauler, Dump Trailer.
- `data/paints.json` — 8 paint colors · `data/parts.json` — engines, transmissions, wheels, accessories.
- `models/trucks/*.json` (20), `models/trailers/*.json` (10) — procedural model specs (boxes/cylinders in meters) with distinctive parts: pickup bed/dually fenders, cargo box/reefer, dump bed + hydraulic ram, rollback/wrecker boom, mixer drum, compactor body, service body + crane.
- `models/glb/trucks/*.glb` (20) + `models/glb/trailers/*.glb` (10) — real binary glTF 2.0 3D models (paint, glass, chrome, lights, mirrors, hubs, trailer ribs/slats/reefer/tanker hatches/ramps), load in Babylon/Three.js/Blender; `models/glb/manifest.json` lists all 30; regenerate with `npm run generate:glb`.
- `src/catalog.js` — lookup, categories, compatibility, category/body/cab/trailer/price filters, unlocks · `src/model.js` — spec → meshes for any engine · `src/validate.js`.

## Use in the game
```js
import {trucks, truckCategories, compatible, filterTrucks} from 'long-haul-vehicles/src/catalog.js';
const pickups = filterTrucks({category: 'Pickup Truck'});
```
Game repo: https://github.com/LONG-HAULS/long-haul-game · Backend: long-haul-backend · Server: long-haul-server

## Test
`npm test`
