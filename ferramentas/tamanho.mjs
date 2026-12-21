// Ajusta o tamanho real pela largura do pão de cima, em cm: node tamanho.mjs ../cardapio/3d/bbq-bacon.glb 12
import {NodeIO} from '@gltf-transform/core';
const [,,arq,cm]=process.argv;const io=new NodeIO();const d=await io.read(arq);
const p=d.getRoot().listMeshes()[0].listPrimitives()[0].getAttribute('POSITION');
const mede=()=>{const a=p.getMin([]),b=p.getMax([]),v=[],h=b[1]-a[1];let x0=9,x1=-9,z0=9,z1=-9;
 for(let i=0;i<p.getCount();i++){p.getElement(i,v);if(v[1]>a[1]+h*.7){x0=Math.min(x0,v[0]);x1=Math.max(x1,v[0]);z0=Math.min(z0,v[2]);z1=Math.max(z1,v[2])}}
 return{pao:Math.max(x1-x0,z1-z0),total:[0,1,2].map(i=>+((b[i]-a[i])*100).toFixed(1)),base:a[1]}};
const m=mede();console.log('antes',m);const k=cm/100/m.pao,v=[];
for(let i=0;i<p.getCount();i++){p.getElement(i,v);p.setElement(i,v.map(n=>n*k))}
console.log('depois',mede());await io.write(arq,d);
