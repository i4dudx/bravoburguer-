import {NodeIO} from '@gltf-transform/core';import sharp from 'sharp';import fs from 'fs';
const io=new NodeIO();const d=await io.read('bbq-bacon.glb');const T=d.getRoot().listTextures();
for(const t of T)console.log(t.getName(),JSON.stringify((await sharp(t.getImage()).stats()).channels.map(c=>[c.min,c.max,Math.round(c.mean)])));
const b=T.find(t=>/basecolor/.test(t.getName()));const {data,info}=await sharp(b.getImage()).raw().toBuffer({resolveWithObject:true});
const ant=await sharp(b.getImage()).resize(700).toBuffer();
const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
for(let i=0;i<data.length;i+=info.channels){const r=data[i]/255,g=data[i+1]/255,bl=data[i+2]/255,mx=Math.max(r,g,bl),mn=Math.min(r,g,bl),c=mx-mn;if(c<.08||mx!==r||g<bl)continue;const h=60*(g-bl)/c,s=c/mx;
 const w=ss(3,9,h)*(1-ss(26,34,h))*ss(.42,.6,mx)*ss(.4,.6,s);if(!w)continue;
 const h2=h+w*(26-h)*.62,s2=s*(1-.1*w),v2=mx*(1-.08*w),c2=s2*v2,m=v2-c2;data[i]=255*v2;data[i+1]=255*(m+c2*h2/60);data[i+2]=255*m}
const n=await sharp(data,{raw:info}).jpeg({quality:86,chromaSubsampling:'4:4:4',mozjpeg:true}).toBuffer();b.setImage(new Uint8Array(n));
const m=d.getRoot().listMaterials()[0];m.setMetallicFactor(0).setRoughnessFactor(1);
const rm=T.find(t=>/_rm/.test(t.getName()));rm.setImage(new Uint8Array(await sharp(rm.getImage()).linear([1,.8,1],[0,70,0]).jpeg({quality:84,chromaSubsampling:'4:4:4'}).toBuffer()));
await io.write('../cardapio/3d/bbq-bacon.glb',d);
await sharp({create:{width:1410,height:700,channels:3,background:'#000'}}).composite([{input:ant,left:0,top:0},{input:await sharp(n).resize(700).toBuffer(),left:710,top:0}]).png().toFile('../render/cor.png');
