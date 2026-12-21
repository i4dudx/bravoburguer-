// Cor do pão e do queijo, brilho, farelos soltos e tamanho real. node acabamento.mjs <id> (lê m-<id>.glb, grava em cardapio/3d)
import {NodeIO} from '@gltf-transform/core';import {prune} from '@gltf-transform/functions';import sharp from 'sharp';
// corte: altura onde começa o pão de cima; h/v: ajuste do pão; q: ajuste do queijo; base: ajuste do pão de baixo; f: fosco
const M={insano:{corte:.76,h:6,v:.93,q:9,base:0,f:30},classico:{corte:.69,h:9,v:.95,q:7,base:8,f:38},cebola:{corte:.67,h:9,v:1.2,q:2,base:0,f:45},cogumelo:{corte:.66,h:12,v:.9,q:9,base:10,f:35},'figo-bacon':{corte:.62,h:5,v:1,q:2,base:2,f:35}};
const id=process.argv[2],c=M[id];const io=new NodeIO(),d=await io.read(`m-${id}.glb`),r=d.getRoot(),pr=r.listMeshes()[0].listPrimitives()[0];
const pa=pr.getAttribute('POSITION'),P=pa.getArray(),U=pr.getAttribute('TEXCOORD_0').getArray();let I=pr.getIndices().getArray();const N=P.length/3;
{const key=new Map(),rep=new Int32Array(N);for(let i=0;i<N;i++){const k=P[i*3].toFixed(6)+P[i*3+1].toFixed(6)+P[i*3+2].toFixed(6);if(!key.has(k))key.set(k,i);rep[i]=key.get(k)}
const u=Int32Array.from({length:N},(_,i)=>i),f=i=>{while(u[i]!==i)i=u[i]=u[u[i]];return i};for(let i=0;i<I.length;i+=3){const a=f(rep[I[i]]);u[f(rep[I[i+1]])]=a;u[f(rep[I[i+2]])]=a}
const n={};for(let i=0;i<N;i++)n[f(rep[i])]=(n[f(rep[i])]||0)+1;const main=+Object.entries(n).sort((a,b)=>b[1]-a[1])[0][0];const J=[];for(let i=0;i<I.length;i+=3)if(f(rep[I[i]])===main)J.push(I[i],I[i+1],I[i+2]);
console.log(id,'triângulos soltos removidos',(I.length-J.length)/3);I=new Uint32Array(J);pr.getIndices().setArray(I)}
const vivos=new Set(I);let mn=[9,9,9],mx=[-9,-9,-9];for(const i of vivos)for(let k=0;k<3;k++){mn[k]=Math.min(mn[k],P[i*3+k]);mx[k]=Math.max(mx[k],P[i*3+k])}const hm=mx[1]-mn[1];
const t=r.listTextures().find(t=>/basecolor/.test(t.getName()));const {data,info}=await sharp(t.getImage()).raw().toBuffer({resolveWithObject:true});const W=info.width,H=info.height,ch=info.channels,alt=new Float32Array(W*H).fill(-1);
for(let i=0;i<I.length;i+=3){const v=[0,1,2].map(k=>{const j=I[i+k];return[U[j*2]*W,U[j*2+1]*H,(P[j*3+1]-mn[1])/hm]});const[a,b,e]=v,D=(b[1]-e[1])*(a[0]-e[0])+(e[0]-b[0])*(a[1]-e[1]);if(!D)continue;
 for(let y=Math.max(0,Math.floor(Math.min(a[1],b[1],e[1])-2));y<=Math.min(H-1,Math.max(a[1],b[1],e[1])+2);y++)for(let x=Math.max(0,Math.floor(Math.min(a[0],b[0],e[0])-2));x<=Math.min(W-1,Math.max(a[0],b[0],e[0])+2);x++){
  const l=((b[1]-e[1])*(x-e[0])+(e[0]-b[0])*(y-e[1]))/D,m=((e[1]-a[1])*(x-e[0])+(a[0]-e[0])*(y-e[1]))/D,n=1-l-m,dentro=l>=0&&m>=0&&n>=0,k=y*W+x;if(dentro)alt[k]=l*a[2]+m*b[2]+n*e[2];else if(alt[k]<0)alt[k]=(a[2]+b[2]+e[2])/3}}
const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
for(let k=0;k<W*H;k++){const i=k*ch,R=data[i]/255,G=data[i+1]/255,B=data[i+2]/255,V=Math.max(R,G,B),C=V-Math.min(R,G,B);if(C<.06||V!==R)continue;let h=60*(G-B)/C,s=C/V,v=V;if(h<-8||h>58)continue;const y=alt[k];
 const topo=ss(c.corte-.06,c.corte+.03,y)*ss(.35,.55,s)*(y>c.corte+.06?1:ss(6,12,h))*(1-ss(34,44,h));
 const pe=(1-ss(.2,.3,y))*ss(.5,.65,s)*ss(.5,.62,V)*ss(5,11,h)*(1-ss(26,34,h));
 const qj=(1-topo)*(1-pe*(c.base>0))*ss(.66,.8,V)*ss(.45,.6,s)*ss(13,20,h)*(1-ss(34,44,h));
 h+=topo*c.h+pe*c.base+qj*c.q;v=Math.min(1,v*(1+topo*(c.v-1)*(1-.6*ss(.8,1,v))));h=Math.max(0,h);const c2=s*v,m=v-c2;data[i]=255*v;data[i+1]=255*(m+c2*h/60);data[i+2]=255*m}
t.setImage(new Uint8Array(await sharp(data,{raw:{width:W,height:H,channels:ch}}).jpeg({quality:86,chromaSubsampling:'4:4:4',mozjpeg:true}).toBuffer()));
const rm=r.listTextures().find(t=>/_rm/.test(t.getName()));rm.setImage(new Uint8Array(await sharp(rm.getImage()).linear([1,.8,1],[0,c.f,0]).jpeg({quality:84,chromaSubsampling:'4:4:4'}).toBuffer()));
r.listMaterials()[0].setMetallicFactor(0).setRoughnessFactor(1);
// pão de cima com 12 cm, centro no meio e base no chão. Pontos soltos vão para a base e não aparecem
let x0=9,x1=-9,z0=9,z1=-9;for(const i of vivos)if((P[i*3+1]-mn[1])/hm>c.corte+.04){x0=Math.min(x0,P[i*3]);x1=Math.max(x1,P[i*3]);z0=Math.min(z0,P[i*3+2]);z1=Math.max(z1,P[i*3+2])}
const pao=(x1-x0+z1-z0)/2,k=.12/pao,cx=(mn[0]+mx[0])/2,cz=(mn[2]+mx[2])/2;for(let i=0;i<N;i++)pa.setElement(i,vivos.has(i)?[(P[i*3]-cx)*k,(P[i*3+1]-mn[1])*k,(P[i*3+2]-cz)*k]:[0,0,0]);
await d.transform(prune());console.log(id,'cm largura/altura/fundo',mx.map((v,j)=>((v-mn[j])*k*100).toFixed(1)).join(' / '));await io.write(`../cardapio/3d/${id}.glb`,d);
