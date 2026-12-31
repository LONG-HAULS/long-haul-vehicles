# LONG HAUL Vehicles

Fourth LONG HAUL repository: every truck and trailer in the game — catalog data, customization parts, and procedural model specs. Original LH trucks, no licensed brands. Texas home base.

## Contents
- `data/trucks.json` — 8 trucks (Day Cab + Sleeper): hp, torque, engine, transmission, price, level, fuel, wheelbase, compatible trailers
- `data/trailers.json` — 6 trailers: Dry Van, Refrigerated, Flatbed, Tanker, Livestock, Heavy Equipment
- `data/paints.json` — 8 paint colors · `data/parts.json` — engines, transmissions, wheels, accessories
- `models/trucks/*.json`, `models/trailers/*.json` — procedural model specs (boxes/cylinders in meters) the game builds meshes from
- `src/catalog.js` — lookup, compatibility, filters, unlocks · `src/model.js` — spec → meshes for any engine · `src/validate.js`

## Use in the game
```js
import {trucks, compatible, filterTrucks} from 'long-haul-vehicles/src/catalog.js';
```
Game repo: https://github.com/LONG-HAULS/long-haul-game · Backend: long-haul-backend · Server: long-haul-server

## Test
`npm test`
