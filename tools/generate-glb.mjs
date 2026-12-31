// Generate real binary glTF (.glb) 3D model files from the procedural specs.
// Zero dependencies: node tools/generate-glb.mjs
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');
const PAINT={'lh-day':[.75,.08,.06],'lh-sleeper':[.05,.22,.65],'lh-flat':[.9,.45,.05],'lh-tank':[.85,.85,.88],'lh-stock':[.12,.45,.18],'lh-heavy':[.08,.08,.1],'lh-city':[.95,.75,.08],'lh-ranch':[.45,.18,.08],'lh-semi-aero':[.08,.35,.75],'lh-semi-classic':[.55,.05,.08],'lh-pickup':[.05,.25,.65],'lh-pickup-dually':[.75,.08,.06],'lh-box':[.92,.93,.95],'lh-box-reefer':[.75,.88,.95],'lh-dump':[.95,.55,.05],'lh-tow':[.95,.75,.08],'lh-tow-heavy':[.85,.12,.08],'lh-cement':[.9,.45,.05],'lh-garbage':[.12,.55,.25],'lh-utility':[.95,.95,.95]};
const TRAILER={'dry-van':[.92,.93,.95],'refrigerated':[.75,.88,.95],'flatbed':[.35,.36,.38],'tanker':[.8,.83,.86],'livestock':[.7,.72,.75],'heavy-equipment':[.85,.55,.08],'gooseneck-flatbed':[.25,.27,.3],'enclosed-cargo':[.9,.9,.92],'car-hauler':[.35,.36,.38],'dump-trailer':[.15,.15,.16]};
function mats(id,kind){const paint=kind==='trucks'?PAINT[id]||[.2,.4,.8]:TRAILER[id]||[.9,.9,.9];return{
 paint:{base:[...paint,1],rough:.35,metal:.25},trailer:{base:[...paint,1],rough:.45,metal:kind==='trailers'&&id==='tanker'?.8:.15},
 glass:{base:[.05,.12,.2,.85],rough:.08,metal:.1,alpha:true},chrome:{base:[.85,.88,.92,1],rough:.18,metal:.95},
 frame:{base:[.08,.08,.09,1],rough:.7,metal:.4},tire:{base:[.02,.02,.02,1],rough:.95,metal:0},
 light:{base:[1,.9,.55,1],rough:.3,metal:0,emissive:[1,.75,.3]},tail:{base:[.8,.03,.03,1],rough:.3,metal:0,emissive:[.7,0,0]},
 white:{base:[.95,.95,.95,1],rough:.5,metal:.1},dark:{base:[.12,.12,.13,1],rough:.8,metal:.2}}}
function box(w,h,d){const x=w/2,y=h/2,z=d/2;const F=[[[0,0,1],[-x,-y,z],[x,-y,z],[x,y,z],[-x,y,z]],[[0,0,-1],[x,-y,-z],[-x,-y,-z],[-x,y,-z],[x,y,-z]],[[1,0,0],[x,-y,z],[x,-y,-z],[x,y,-z],[x,y,z]],[[-1,0,0],[-x,-y,-z],[-x,-y,z],[-x,y,z],[-x,y,-z]],[[0,1,0],[-x,y,z],[x,y,z],[x,y,-z],[-x,y,-z]],[[0,-1,0],[-x,-y,-z],[x,-y,-z],[x,-y,z],[-x,-y,z]]];
 const pos=[],nor=[],idx=[];F.forEach((f,i)=>{const b=i*4;for(let k=1;k<5;k++){pos.push(...f[k]);nor.push(...f[0])}idx.push(b,b+1,b+2,b,b+2,b+3)});return{pos,nor,idx}}
function cyl(r,len,axis='z',seg=28){const pos=[],nor=[],idx=[];const pt=(a,t)=>{const c=Math.cos(a)*r,s=Math.sin(a)*r;return axis==='x'?[t,c,s]:axis==='y'?[c,t,s]:[c,s,t]};
 const nm=a=>{const c=Math.cos(a),s=Math.sin(a);return axis==='x'?[0,c,s]:axis==='y'?[c,0,s]:[c,s,0]};
 for(let i=0;i<=seg;i++){const a=i/seg*Math.PI*2;pos.push(...pt(a,-len/2),...pt(a,len/2));nor.push(...nm(a),...nm(a))}
 for(let i=0;i<seg;i++){const b=i*2;idx.push(b,b+2,b+1,b+1,b+2,b+3)}
 for(const end of[-1,1]){const c=pos.length/3;const n=axis==='x'?[end,0,0]:axis==='y'?[0,end,0]:[0,0,end];
  pos.push(...(axis==='x'?[end*len/2,0,0]:axis==='y'?[0,end*len/2,0]:[0,0,end*len/2]));nor.push(...n);
  const ring=pos.length/3;for(let i=0;i<=seg;i++){const a=i/seg*Math.PI*2;pos.push(...pt(a,end*len/2));nor.push(...n)}
  for(let i=0;i<seg;i++)end>0?idx.push(c,ring+i,ring+i+1):idx.push(c,ring+i+1,ring+i)}
 return{pos,nor,idx}}
function extras(spec,kind){const e=[];const B=(name,size,pos,material)=>e.push({name,shape:'box',size,pos,material});
 const C=(name,radius,length,pos,material,axis)=>e.push({name,shape:'cylinder',radius,length,pos,material,axis});
 const part=n=>spec.parts.find(p=>p.name===n);
 for(const p of spec.parts)if(p.name.startsWith('wheel'))C(p.name+'Hub',p.radius*.42,(p.width||.4)+.04,p.pos,'chrome','x');
 if(kind==='trucks'){const hood=part('hood'),cab=part('cab'),chassis=part('chassis');const fz=hood.pos[2]+hood.size[2]/2;
  const semi=spec.id.startsWith('lh-')&&['lh-day','lh-sleeper','lh-flat','lh-tank','lh-stock','lh-heavy','lh-city','lh-ranch','lh-semi-aero','lh-semi-classic'].includes(spec.id);
  const rear=chassis.pos[2]-chassis.size[2]/2, cabTop=cab.pos[1]+cab.size[1]/2, side=cab.size[0]/2;
  B('grille',[Math.min(1.7,hood.size[0]*.72),Math.min(.85,hood.size[1]*.8),.12],[0,hood.pos[1],fz+.03],'chrome');
  B('frontBumper',[cab.size[0]+.08,.32,.18],[0,.45,fz+.05],'chrome');
  B('headlightL',[.4,.26,.1],[-(side-.35),hood.pos[1]+.12,fz+.05],'light');B('headlightR',[.4,.26,.1],[side-.35,hood.pos[1]+.12,fz+.05],'light');
  B('mirrorL',[.1,.5,.28],[-(side+.17),cabTop-.45,cab.pos[2]+cab.size[2]/2-.25],'dark');B('mirrorR',[.1,.5,.28],[side+.17,cabTop-.45,cab.pos[2]+cab.size[2]/2-.25],'dark');
  if(semi)B('sunVisor',[cab.size[0],.08,.55],[0,cabTop+.02,cab.pos[2]+cab.size[2]/2+.12],'paint');
  if(semi){const back=cab.pos[2]-cab.size[2]/2-(part('sleeper')?1.85:.15);
   C('exhaustStackL',.09,2.6,[-1.18,2.1,back],'chrome','y');C('exhaustStackR',.09,2.6,[1.18,2.1,back],'chrome','y');}
  B('stepL',[.5,.09,.85],[-(side+.02),.4,cab.pos[2]],'chrome');B('stepR',[.5,.09,.85],[side+.02,.4,cab.pos[2]],'chrome');
  B('stripeL',[.04,.2,cab.size[2]],[-(side+.02),cab.pos[1]-.25,cab.pos[2]],'white');B('stripeR',[.04,.2,cab.size[2]],[side+.02,cab.pos[1]-.25,cab.pos[2]],'white');
  B('taillightL',[.35,.22,.1],[-(side-.45),.78,rear-.04],'tail');B('taillightR',[.35,.22,.1],[side-.45,.78,rear-.04],'tail');
  const rearWheel=Math.min(...spec.parts.filter(p=>p.name.startsWith('wheel')).map(p=>p.pos[2]));
  B('mudflapL',[.52,.62,.06],[-1.0,.36,rearWheel-.62],'dark');B('mudflapR',[.52,.62,.06],[1.0,.36,rearWheel-.62],'dark');
 }else{const body=part('body');const L=body.size[2],rear=body.pos[2]-L/2,front=body.pos[2]+L/2;
  B('rearBumper',[2.45,.3,.15],[0,.55,rear-.05],'chrome');
  B('taillightL',[.35,.25,.1],[-1,.95,rear-.06],'tail');B('taillightR',[.35,.25,.1],[1,.95,rear-.06],'tail');
  const rearWheel=Math.min(...spec.parts.filter(p=>p.name.startsWith('wheel')).map(p=>p.pos[2]));
  B('mudflapL',[.52,.62,.06],[-.98,.36,rearWheel-.62],'dark');B('mudflapR',[.52,.62,.06],[.98,.36,rearWheel-.62],'dark');
  if(['dry-van','refrigerated','flatbed','tanker','livestock','heavy-equipment','gooseneck-flatbed'].includes(spec.id)){
   B('landingLegL',[.14,1.1,.14],[-1,.55,front-2],'frame');B('landingLegR',[.14,1.1,.14],[1,.55,front-2],'frame');}
  if(['dry-van','refrigerated','enclosed-cargo'].includes(spec.id)){const ribs=spec.id==='enclosed-cargo'?8:14,h=body.size[1]-.15;
   for(let i=0;i<ribs;i++){const z=rear+.6+i*(L-1.2)/(ribs-1);B('ribL'+i,[.05,h,.09],[-(body.size[0]/2+.02),body.pos[1],z],'white');B('ribR'+i,[.05,h,.09],[body.size[0]/2+.02,body.pos[1],z],'white')}
   B('rearDoorSeam',[.06,h,.06],[0,body.pos[1],rear-.04],'dark')}
  if(spec.id==='refrigerated')B('reeferUnit',[1.8,1.5,.45],[0,2.35,front+.22],'white');
  if(spec.id==='livestock'){for(let i=0;i<10;i++){const z=rear+.8+i*(L-1.6)/9;B('slatL'+i,[.06,2.2,.12],[-1.32,2.05,z],'chrome');B('slatR'+i,[.06,2.2,.12],[1.32,2.05,z],'chrome')}
   for(const y of[1.35,2.05,2.75]){B('railL'+y,[.06,.12,L],[-1.32,y,0],'chrome');B('railR'+y,[.06,.12,L],[1.32,y,0],'chrome')}}
  if(spec.id==='flatbed'||spec.id==='gooseneck-flatbed'){const deckY=body.pos[1]+body.size[1]/2;
   for(let i=0;i<8;i++){const z=rear+.8+i*(L-1.6)/7;B('stakeL'+i,[.1,.72,.1],[-1.28,deckY+.36,z],'frame');B('stakeR'+i,[.1,.72,.1],[1.28,deckY+.36,z],'frame')}}
  if(spec.id==='tanker'){B('walkway',[.7,.08,L*.8],[0,3.48,0],'dark');for(let i=0;i<4;i++)C('hatch'+i,.32,.22,[0,3.55,-L/3+i*L/4.5],'chrome','y')}
  if(spec.id==='heavy-equipment'||spec.id==='car-hauler'){if(!part('rampL')){B('rampL',[.85,.12,2.2],[-.65,.75,rear-.9],'frame');B('rampR',[.85,.12,2.2],[.65,.75,rear-.9],'frame')}}
  if(spec.id==='car-hauler')for(const x of[-1.24,1.24])for(let i=0;i<5;i++)B('deckPost'+x+'_'+i,[.1,1.35,.1],[x,1.5,rear+1+i*(L-2)/4],'frame');
  if(spec.id==='dump-trailer')for(let i=0;i<5;i++){const z=rear+.55+i*(L-1.1)/4;B('wallRibL'+i,[.06,1.0,.1],[-1.2,1.28,z],'frame');B('wallRibR'+i,[.06,1.0,.1],[1.2,1.28,z],'frame')}
 }return e}
function glb(spec,kind){const M=mats(spec.id,kind);const matNames=Object.keys(M);
 const parts=[...spec.parts,...extras(spec,kind)];const chunks=[],views=[],accessors=[],meshes=[],nodes=[];
 const addBuf=(arr,type)=>{const buf=Buffer.from(arr.buffer,arr.byteOffset,arr.byteLength);const pad=(4-buf.length%4)%4;
  const off=chunks.reduce((s,c)=>s+c.length,0);chunks.push(buf,Buffer.alloc(pad));views.push({buffer:0,byteOffset:off,byteLength:buf.length});return views.length-1};
 for(const p of parts){const g=p.shape==='cylinder'?cyl(p.radius,p.width??p.length,p.axis||(p.name.startsWith('wheel')?'x':'z')):box(...p.size);
  const pos=new Float32Array(g.pos),nor=new Float32Array(g.nor),idx=new Uint32Array(g.idx);
  const min=[1e9,1e9,1e9],max=[-1e9,-1e9,-1e9];for(let i=0;i<pos.length;i+=3)for(let k=0;k<3;k++){min[k]=Math.min(min[k],pos[i+k]);max[k]=Math.max(max[k],pos[i+k])}
  const pa=accessors.length;accessors.push({bufferView:addBuf(pos),componentType:5126,count:pos.length/3,type:'VEC3',min,max});
  accessors.push({bufferView:addBuf(nor),componentType:5126,count:nor.length/3,type:'VEC3'});
  accessors.push({bufferView:addBuf(idx),componentType:5125,count:idx.length,type:'SCALAR'});
  meshes.push({name:p.name,primitives:[{attributes:{POSITION:pa,NORMAL:pa+1},indices:pa+2,material:matNames.indexOf(p.material)}]});
  nodes.push({name:p.name,mesh:meshes.length-1,translation:p.pos})}
 const bin=Buffer.concat(chunks);
 const json={asset:{version:'2.0',generator:'LONG HAUL generate-glb.mjs',copyright:'LONG HAUL original model'},scene:0,
  scenes:[{name:spec.name,nodes:nodes.map((_,i)=>i)}],nodes,meshes,accessors,bufferViews:views,
  buffers:[{byteLength:bin.length}],
  materials:matNames.map(n=>{const m=M[n];return{name:n,pbrMetallicRoughness:{baseColorFactor:m.base,metallicFactor:m.metal,roughnessFactor:m.rough},
   ...(m.emissive?{emissiveFactor:m.emissive}:{}),...(m.alpha?{alphaMode:'BLEND'}:{})}}),
  extras:{id:spec.id,name:spec.name,units:'meters',kind}};
 const jb=Buffer.from(JSON.stringify(json));const jpad=(4-jb.length%4)%4;
 const head=Buffer.alloc(12);head.write('glTF');head.writeUInt32LE(2,4);
 const total=12+8+jb.length+jpad+8+bin.length;head.writeUInt32LE(total,8);
 const jh=Buffer.alloc(8);jh.writeUInt32LE(jb.length+jpad,0);jh.write('JSON',4);
 const bh=Buffer.alloc(8);bh.writeUInt32LE(bin.length,0);bh.writeUInt32LE(0x004E4942,4);
 return Buffer.concat([head,jh,jb,Buffer.alloc(jpad,0x20),bh,bin])}
const manifest={generatedBy:'tools/generate-glb.mjs',format:'glTF Binary (.glb) 2.0',units:'meters',trucks:[],trailers:[]};
for(const kind of['trucks','trailers']){const dir=path.join(root,'models',kind);
 for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.json')).sort()){
  const spec=JSON.parse(fs.readFileSync(path.join(dir,f),'utf8'));const out=path.join(root,'models','glb',kind,spec.id+'.glb');
  fs.mkdirSync(path.dirname(out),{recursive:true});const data=glb(spec,kind);fs.writeFileSync(out,data);
  manifest[kind].push({id:spec.id,name:spec.name,file:`models/glb/${kind}/${spec.id}.glb`,bytes:data.length});
  console.log(kind,spec.id,data.length,'bytes')}}
fs.writeFileSync(path.join(root,'models','glb','manifest.json'),JSON.stringify(manifest,null,2)+'\n');
console.log('GLB models:',manifest.trucks.length+manifest.trailers.length);
