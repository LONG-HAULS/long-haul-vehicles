export function validateCatalog(trucks,trailers){const e=[];const ids=new Set();
for(const t of trucks){if(ids.has(t.id))e.push('dup '+t.id);ids.add(t.id);if(!(t.hp>0&&t.price>0&&t.level>=1))e.push('bad '+t.id);
for(const tr of t.trailers)if(!trailers.some(x=>x.id===tr))e.push(t.id+' unknown trailer '+tr)}
for(const t of trailers)if(!(t.capacityLb>0&&t.lengthFt>0))e.push('bad trailer '+t.id);return e}
