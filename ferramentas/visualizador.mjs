// Gera cardapio/3d/model-viewer-4.4.0-mesa2.js a partir do original, com a colocação ajustada para uma mesa.
import fs from 'fs';
let s=fs.readFileSync(new URL('./node_modules/@google/model-viewer/dist/model-viewer-umd.min.js',import.meta.url),'utf8');
const r=(a,b)=>{if(s.split(a).length!==2)throw new Error((s.split(a).length-1)+'x: '+a);s=s.replace(a,()=>b)};
// fica escondido até achar a mesa, para a câmera não atravessar um modelo flutuando
r('const e=Math.max(1,2*t.boundingSphere.radius);','t.scenePivot.visible=!1,this.achou=0;const e=Math.max(.45,2*t.boundingSphere.radius);');
// mira quase no centro da tela; o original mirava 20 graus abaixo e caía fora da beirada
r('{x:0,y:-Math.sin(a),z:-Math.cos(a)}','{x:0,y:-.105,z:-.995}');
// pousa no ponto mirado, de frente para a pessoa. Superfície a mais de 1 m costuma ser o chão: só aceita depois de uns 6 a 10 s
r('null!=r&&(this.placementBox.show=!0,this.isTranslating||(this.placeOnWall?this.goalPosition.copy(r):this.goalPosition.y=r.y),e.cancel()',
`if(null==r)return;const s=this.presentedScene,a=s.getCamera().position;if(!(this.frames>300||r.distanceTo(a)<1)||++this.achou<12)return;this.isTranslating=this.isRotating=!1,this.goalPosition.copy(r),s.scenePivot.position.copy(r),s.scenePivot.position.y+=.04,s.scenePivot.scale.set(.7,.7,.7),s.yaw=this.goalYaw=Math.atan2(a.x-r.x,a.z-r.z),s.scenePivot.visible=!0,(e.cancel()`);
// contorno fino, do tamanho do hambúrguer, em Amarelo Bravo; sobra mais tela para girar com um dedo
r('BASE_RADIUS:.15,LINE_WIDTH:.02','BASE_RADIUS:.03,LINE_WIDTH:.003');
r('EDGE_FALLOFF:new Cr(.98,.98,.98),EDGE_CUTOFF:new Cr(.8,.8,.8)','EDGE_FALLOFF:new Cr(.78,.4,0),EDGE_CUTOFF:new Cr(.78,.4,0)');
r('ACTIVE_EDGE:new Cr(1,1,1)','ACTIVE_EDGE:new Cr(.78,.4,0)');
// ao sair da câmera, volta a aparecer na tela 3D
r('e.scenePivot.scale.set(1,1,1),e.setShadowOffset(0)','e.scenePivot.visible=!0,e.scenePivot.scale.set(1,1,1),e.setShadowOffset(0)');
fs.writeFileSync(new URL('../cardapio/3d/model-viewer-4.4.0-mesa2.js',import.meta.url),'/* @google/model-viewer 4.4.0 (Apache-2.0), modificado por ferramentas/visualizador.mjs */\n'+s);
