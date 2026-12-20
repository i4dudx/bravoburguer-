const fs=require('fs');
const Y='#E5A900',K='#171717',W='#F4F0E6';
const P=a=>'M'+a.map(p=>p.map(n=>+n.toFixed(2)).join(' ')).join('L')+'Z';
const R=(x0,y0,x1,y1)=>P([[x0,y0],[x1,y0],[x1,y1],[x0,y1]]);
// letras proprias: w largura, H altura, S haste, t barra, c chanfro
const L={
B:(x,y,w,H,S,t,c)=>P([[x,y],[x+w-c,y],[x+w,y+c],[x+w,y+H/2-c*.7],[x+w-c*.7,y+H/2],[x+w,y+H/2+c*.7],[x+w,y+H-c],[x+w-c,y+H],[x,y+H]])+R(x+S,y+t,x+w-S,y+H/2-t/2)+R(x+S,y+H/2+t/2,x+w-S,y+H-t),
R:(x,y,w,H,S,t,c)=>{const m=H*.6;return P([[x,y],[x+w-c,y],[x+w,y+c],[x+w,y+m-t/2-c*.7],[x+w-c*.7,y+m-t/2],[x+w,y+m-t/2+c*.7],[x+w,y+H],[x+w-S,y+H],[x+w-S,y+m],[x+S,y+m],[x+S,y+H],[x,y+H]])+R(x+S,y+t,x+w-S,y+m-t)},
U:(x,y,w,H,S,t,c)=>P([[x,y],[x+S,y],[x+S,y+H-t],[x+w-S,y+H-t],[x+w-S,y],[x+w,y],[x+w,y+H-c],[x+w-c,y+H],[x+c,y+H],[x,y+H-c]]),
G:(x,y,w,H,S,t,c)=>P([[x+c,y],[x+w-c,y],[x+w,y+c],[x+w,y+H*.34],[x+w-S,y+H*.34],[x+w-S,y+t],[x+S,y+t],[x+S,y+H-t],[x+w-S,y+H-t],[x+w-S,y+H*.66],[x+w*.52,y+H*.66],[x+w*.52,y+H*.47],[x+w,y+H*.47],[x+w,y+H-c],[x+w-c,y+H],[x+c,y+H],[x,y+H-c],[x,y+c]]),
E:(x,y,w,H,S,t)=>P([[x,y],[x+w,y],[x+w,y+t],[x+S,y+t],[x+S,y+H/2-t/2],[x+w*.9,y+H/2-t/2],[x+w*.9,y+H/2+t/2],[x+S,y+H/2+t/2],[x+S,y+H-t],[x+w,y+H-t],[x+w,y+H],[x,y+H]])};
function bravo(x,y){const H=190,S=40,t=34,c=16;let d=L.B(x,y,108,H,S,t,c)+L.R(x+118,y,108,H,S,t,c);
 const a=x+232,s=38,e=k=>s+36*(H-k)/H;
 d+=P([[a+36,y],[a+92,y],[a+128,y+H],[a+128-s,y+H],[a+128-e(154),y+154],[a+e(154),y+154],[a+s,y+H],[a,y+H]])+P([[a+64,y+53],[a+128-e(122),y+122],[a+e(122),y+122]]);
 const v=a+102;d+=P([[v,y],[v+s,y],[v+64,y+137],[v+128-s,y],[v+128,y],[v+92,y+H],[v+36,y+H]]);
 const o=v+134,w=112;d+=P([[o+c,y],[o+w-c,y],[o+w,y+c],[o+w,y+H-c],[o+w-c,y+H],[o+c,y+H],[o,y+H-c],[o,y+c]]);
 // miolo do O = chama
 d+=`M${o+50} ${y+30}C${o+58} ${y+62} ${o+84} ${y+82} ${o+84} ${y+120}C${o+84} ${y+144} ${o+73} ${y+158} ${o+56} ${y+158}C${o+39} ${y+158} ${o+28} ${y+144} ${o+28} ${y+122}C${o+28} ${y+104} ${o+36} ${y+94} ${o+42} ${y+82}C${o+50} ${y+66} ${o+53} ${y+50} ${o+50} ${y+30}Z`;
 return d}
const burger=(x,y,h,w,g,S,t,c)=>[...'BURGER'].map((l,i)=>L[l](x+i*(w+g),y,w,h,S,t,c)).join('');
const seed=(x,y,r)=>`<rect x="${x-6}" y="${y-13}" width="12" height="26" rx="6" transform="rotate(${r} ${x} ${y})"/>`;
const bunD='M24-18C9-18 0-28 0-43C0-112 56-160 124-184C164-198 178-248 152-306C214-280 240-244 236-204C278-252 290-320 250-408C352-352 388-286 372-222C398-242 410-274 400-320C446-288 462-250 462-218C462-198 476-184 496-173C546-146 580-102 580-43C580-28 571-18 556-18Z';
const inner='M302-268C312-226 348-200 348-150C348-114 328-94 300-94C272-94 253-114 253-146C253-176 272-190 286-216C296-234 302-250 302-268Z';
let n=0;
function top(c,seeds=true){const id='s'+(n++);return `<mask id="${id}" maskUnits="userSpaceOnUse" x="-10" y="-420" width="600" height="410"><rect x="-10" y="-420" width="600" height="410" fill="#fff"/><g fill="#000" opacity="${seeds?1:0}">${seed(96,-104,38)}${seed(176,-134,22)}${seed(168,-68,24)}${seed(404,-134,-22)}${seed(412,-68,-24)}${seed(484,-104,-38)}</g></mask><path fill="${c}" fill-rule="evenodd" mask="url(#${id})" d="${bunD}${inner}"/>`}
const bottomD='M0 208H580V238C580 278 552 302 512 302H68C28 302 0 278 0 238Z';
const full=(a,b)=>top(a)+`<path fill="${b}" fill-rule="evenodd" d="${bravo(0,0)}"/><path fill="${a}" fill-rule="evenodd" d="${bottomD}${burger(107,232,46,46,18,14,10,6)}"/>`;
const icon=(a,b)=>top(a,false)+`<rect y="0" width="580" height="74" rx="24" fill="${b}"/><path fill="${a}" d="M0 92H580V112C580 162 546 190 500 190H80C34 190 0 162 0 112Z"/>`;
const horiz=(a,b)=>`<g transform="translate(0 204) scale(.5)">${icon(a,b)}</g><g transform="translate(336 18)"><path fill="${b}" fill-rule="evenodd" d="${bravo(0,0)}"/><path fill="${a}" fill-rule="evenodd" d="${burger(0,212,62,80,20,24,14,8)}"/></g>`;
const svg=(vb,s)=>{const v=vb.split(' ');return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${v[2]}" height="${v[3]}" role="img" aria-label="Bravo Burger">${s}</svg>`};
const F='-40 -448 660 790',I='-40 -448 660 678',Hh='-20 -20 960 339';
const out={'bravo-logo-principal':svg(F,full(Y,W)),'bravo-logo-fundo-amarelo':svg(F,full(K,K)),'bravo-logo-fundo-claro':svg(F,full(K,K)),'bravo-logo-horizontal':svg(Hh,horiz(Y,W)),'bravo-icone':svg(I,icon(Y,W))};
delete out['bravo-logo-fundo-claro'];out['bravo-logo-preta']=out['bravo-logo-fundo-amarelo'];delete out['bravo-logo-fundo-amarelo'];
for(const k in out)fs.writeFileSync('logo/'+k+'.svg',out[k]);
const im=(k,s)=>`<img src="logo/${k}.svg" style="${s}">`;
fs.writeFileSync('preview.html',`<style>*{box-sizing:border-box}body{margin:0;width:1600px;height:1500px;background:${K};display:grid;grid-template:980px 520px/1fr 1fr 1fr}div{display:flex;align-items:center;justify-content:center;gap:36px}</style><div style="grid-column:1/4">${im('bravo-logo-principal','height:880px')}</div><div style="background:${Y}">${im('bravo-logo-preta','height:400px')}</div><div style="background:#0d0d0d">${im('bravo-logo-horizontal','width:440px')}</div><div style="background:${W}"><span style="background:${K};border-radius:52px;width:230px;height:230px;display:flex;align-items:center;justify-content:center">${im('bravo-icone','height:190px')}</span><span style="background:${K};border-radius:16px;width:64px;height:64px;display:flex;align-items:center;justify-content:center">${im('bravo-icone','height:54px')}</span></div>`);
