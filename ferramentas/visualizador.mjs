// Gera cardapio/3d/model-viewer-4.4.0-mesa.js a partir do original, com a colocação ajustada para uma mesa.
// O original põe o modelo a no mínimo 1 m e, ao achar a superfície, corrige só a altura.
import fs from 'fs';
let s=fs.readFileSync(new URL('./node_modules/@google/model-viewer/dist/model-viewer-umd.min.js',import.meta.url),'utf8');
const r=(a,b)=>{if(s.split(a).length!==2)throw new Error('trecho não é único: '+a);s=s.replace(a,()=>b)};
r('Math.max(1,2*t.boundingSphere.radius)','Math.max(.45,2*t.boundingSphere.radius)');
// superfície a mais de 1 m costuma ser o chão visto "através" da mesa: espera uns 6 s por outra antes de aceitar
r('null!=r&&(this.placementBox.show=!0,this.isTranslating||(this.placeOnWall?this.goalPosition.copy(r):this.goalPosition.y=r.y)',
  'null!=r&&(this.placeOnWall||this.frames>360||r.distanceTo(this.presentedScene.getCamera().position)<1)&&(this.placementBox.show=!0,this.isTranslating||this.goalPosition.copy(r)');
fs.writeFileSync(new URL('../cardapio/3d/model-viewer-4.4.0-mesa.js',import.meta.url),'/* @google/model-viewer 4.4.0 (Apache-2.0), modificado por ferramentas/visualizador.mjs */\n'+s);
