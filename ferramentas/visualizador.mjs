// Gera cardapio/3d/model-viewer-4.4.0-mesa5.js a partir do original, com a colocação ajustada para uma mesa.
import fs from 'fs';
let s=fs.readFileSync(new URL('./node_modules/@google/model-viewer/dist/model-viewer-umd.min.js',import.meta.url),'utf8');
const r=(a,b)=>{if(s.split(a).length!==2)throw new Error((s.split(a).length-1)+'x: '+a);s=s.replace(a,()=>b)};
// começa perto da pessoa, já visível
r('const e=Math.max(1,2*t.boundingSphere.radius);','const e=Math.max(.35,2*t.boundingSphere.radius);');
r('this.initialized=!1,this.turntableRotation=t.yaw','this.initialized=!1,this.miraDesde=0,this.estimada=!1,this.jaPousou=!1,this.turntableRotation=t.yaw');
// mira no centro da tela; o original mirava 20 graus abaixo e caía fora da beirada
r('{x:0,y:-Math.sin(a),z:-Math.cos(a)}','{x:0,y:0,z:-1}');
// superfície a mais de 85 cm abaixo do celular é o chão: nunca vale, nem ao arrastar
r('n.elements[5]>.75!==this.placeOnWall?Cv.setFromMatrixPosition(n):null}','n.elements[5]>.75===this.placeOnWall?null:(Cv.setFromMatrixPosition(n),!this.placeOnWall&&this.presentedScene.getCamera().position.y-Cv.y>.85?null:Cv)}');
// não espera a mesa: aparece no centro da tela supondo a mesa 28 cm abaixo do celular e acompanha a mira. Com o celular
// inclinado para baixo, para em 1 s. Quando a mesa real é achada, corrige altura e distância sem sair do lugar na tela
r('const e=this.initialHitSource;if(null==e)return;const i=t.getHitTestResults(e);if(0==i.length)return;const n=i[0],r=this.getHitPoint(n);null!=r&&(this.placementBox.show=!0,this.isTranslating||(this.placeOnWall?this.goalPosition.copy(r):this.goalPosition.y=r.y),e.cancel()',
`const e=this.initialHitSource;if(null==e&&(this.estimada||this.jaPousou))return;let r=null;if(null!=e)for(const i of t.getHitTestResults(e))if(null!=(r=this.getHitPoint(i)))break;
const s=this.presentedScene,c=s.getCamera(),a=c.position,g=this.goalPosition;
if(null==r&&!this.estimada){if(this.isTranslating){this.estimada=!0;return}const i=c.getWorldDirection(new yn),n=i.y<-.35,o=n?.28/-i.y:.4,l=Math.hypot(i.x,i.z)*o,h=l>.32?.32/l:1,u=performance.now();g.x=a.x+i.x*o*h,g.y=a.y+i.y*o,g.z=a.z+i.z*o*h,this.goalYaw=Math.atan2(a.x-g.x,a.z-g.z);n?this.miraDesde||(this.miraDesde=u):this.miraDesde=0;n&&u-this.miraDesde>1e3&&(this.estimada=!0,this.placementBox.show=!0,this.dispatchEvent({type:"status",status:bv}));return}
if(null!=r&&this.estimada){if(this.isTranslating)return;const i=(r.y-a.y)/(g.y-a.y);i>.3&&i<3.2&&(g.x=a.x+(g.x-a.x)*i,g.z=a.z+(g.z-a.z)*i,g.y=r.y,e.cancel(),this.initialHitSource=null);return}
null!=r&&(this.jaPousou=!0,this.placementBox.show=!0,this.isTranslating||(()=>{const i=r.x-a.x,n=r.z-a.z,o=Math.hypot(i,n),l=o>.32?.32/o:1;g.x=a.x+i*l,g.y=r.y,g.z=a.z+n*l,this.goalYaw=Math.atan2(a.x-g.x,a.z-g.z)})(),e.cancel()`);
// contorno fino, do tamanho do hambúrguer, em Amarelo Bravo; sobra mais tela para girar com um dedo
r('BASE_RADIUS:.15,LINE_WIDTH:.02','BASE_RADIUS:.03,LINE_WIDTH:.003');
r('EDGE_FALLOFF:new Cr(.98,.98,.98),EDGE_CUTOFF:new Cr(.8,.8,.8)','EDGE_FALLOFF:new Cr(.78,.4,0),EDGE_CUTOFF:new Cr(.78,.4,0)');
r('ACTIVE_EDGE:new Cr(1,1,1)','ACTIVE_EDGE:new Cr(.78,.4,0)');
fs.writeFileSync(new URL('../cardapio/3d/model-viewer-4.4.0-mesa5.js',import.meta.url),'/* @google/model-viewer 4.4.0 (Apache-2.0), modificado por ferramentas/visualizador.mjs */\n'+s);
