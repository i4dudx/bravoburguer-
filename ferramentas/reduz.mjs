import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {weld,simplify,prune,dedup} from '@gltf-transform/functions';import {MeshoptSimplifier} from 'meshoptimizer';import sharp from 'sharp';
await MeshoptSimplifier.ready;const [,,ent,sai]=process.argv;const io=new NodeIO().registerExtensions(ALL_EXTENSIONS);
const d=await io.read(ent);const r=d.getRoot();for(const e of r.listExtensionsUsed())e.dispose();
for(const m of r.listMeshes())for(const p of m.listPrimitives())p.setAttribute('TANGENT',null);
await d.transform(weld());const pr=r.listMeshes()[0].listPrimitives()[0];console.log('antes',pr.getIndices().getCount()/3);
await d.transform(simplify({simplifier:MeshoptSimplifier,ratio:120000/(pr.getIndices().getCount()/3),error:.004}),prune(),dedup());
console.log('depois',pr.getIndices().getCount()/3,'vert',pr.getAttribute('POSITION').getCount());
// largura real: 11 cm, base no chao
const pos=pr.getAttribute('POSITION'),mn=pos.getMin([]),mx=pos.getMax([]);const k=.11/Math.max(mx[0]-mn[0],mx[2]-mn[2]);const v=[];for(let i=0;i<pos.getCount();i++){pos.getElement(i,v);pos.setElement(i,[(v[0]-(mn[0]+mx[0])/2)*k,(v[1]-mn[1])*k,(v[2]-(mn[2]+mx[2])/2)*k])}
console.log('cm',[0,1,2].map(i=>((mx[i]-mn[i])*k*100).toFixed(1)));
for(const t of r.listTextures()){const n=t.getName(),q=/basecolor/.test(n)?[2048,84]:/normal/.test(n)?[2048,86]:[1024,80];const md=await sharp(t.getImage()).metadata();const b=await sharp(t.getImage()).resize(q[0],q[0]).flatten().jpeg({quality:q[1],chromaSubsampling:'4:4:4',mozjpeg:true}).toBuffer();t.setImage(new Uint8Array(b)).setMimeType('image/jpeg').setURI('');console.log(n,md.width,'->',q[0],b.length>>10,'KB')}
const mt=r.listMaterials()[0];mt.setName('burger');console.log('fatores',mt.getMetallicFactor(),mt.getRoughnessFactor(),mt.getBaseColorFactor());
await io.write(sai,d);
