export function validateCatalog(trucks,trailers){const e=[];const ids=new Set();
for(const t of trucks){if(ids.has(t.id))e.push('dup '+t.id);ids.add(t.id);
 if(!t.category||!t.bodyType)e.push('missing category/bodyType '+t.id);
 if(!(t.hp>0&&t.price>0&&t.level>=1&&t.weightLb>0))e.push('bad '+t.id);
 for(const tr of t.trailers)if(!trailers.some(x=>x.id===tr))e.push(t.id+' unknown trailer '+tr)}
const tids=new Set();
for(const t of trailers){if(tids.has(t.id))e.push('dup trailer '+t.id);tids.add(t.id);
 if(!t.category)e.push('missing trailer category '+t.id);
 if(!(t.capacityLb>0&&t.lengthFt>0&&t.price>0&&t.level>=1))e.push('bad trailer '+t.id)}return e}
