// Procedural model spec -> simple meshes. Works with any engine: pass createBox/createCylinder.
export function buildModel(spec,{createBox,createCylinder,materials={}}){
 return spec.parts.map(p=>{const mesh=p.shape==='cylinder'
  ?createCylinder({name:p.name,radius:p.radius,height:p.width??p.length})
  :createBox({name:p.name,size:p.size});
  mesh.position={x:p.pos[0],y:p.pos[1],z:p.pos[2]};mesh.material=materials[p.material]||p.material;return mesh})}
