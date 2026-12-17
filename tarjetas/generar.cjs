// Dibuja las tarjetas del hero (720x540, webp). Uso: node tarjetas/generar.cjs  (pide puppeteer-core y Google Chrome)
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),p=require(process.env.PUP||'puppeteer-core')
const React=require('react'),{renderToStaticMarkup:m}=require('react-dom/server'),L=require('lucide-react')
const ic=(n,s=120,c='currentColor',w=2)=>m(React.createElement(L[n],{size:s,color:c,strokeWidth:w}))
const f=(pkg,file)=>'data:font/woff2;base64,'+fs.readFileSync(path.join(R,'node_modules',pkg,'files',file)).toString('base64')
const C={n:'#0B1433',t:'#101C45',c:'#1FAFDB',cc:'#5CCBF0',m:'#FFB938',l:'#C6EC5B',g:'#FF7A66',i:'#B9C6FF',w:'#fff'}
const onda=[30,70,120,60,150,90,180,110,50,140,80,160,60,100,40].map(h=>`<i style="width:16px;height:${h}px;border-radius:9px;background:${C.t}"></i>`).join('')
const nudo=(c,w=34)=>`<svg viewBox="0 0 720 540" style="position:absolute;inset:0"><path d="M-40 330C120 120 330 90 400 250S250 480 190 330 330 60 500 160 600 430 430 420 270 250 420 220 640 250 780 180" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/></svg>`
const T={
 // fila de arriba: los enredos
 'recibo':[C.m,C.t,`<div class="pap" style="transform:rotate(-5deg)"><small>Recibo de la luz</small><b>Vence mañana</b><hr><hr style="width:60%"></div>`],
 'mensajes':[C.l,C.t,`<div class="h" style="font:800 220px/.85 F">128</div><p>mensajes sin leer</p>`],
 'enlace':[C.g,C.n,`<div class="glo"><small>Número desconocido</small>Pague HOY con 50 % de descuento</div><p>¿Esto es real?</p>`],
 'audio':[C.cc,C.t,`<div style="display:flex;gap:12px;align-items:center;height:200px">${onda}</div><p>Audio de 7 minutos</p>`],
 'cita':[C.i,C.t,`${ic('Stethoscope',150)}<div class="h">¿Cuándo era la cita?</div>`],
 // fila del centro: formas grandes, quedan detrás del texto
 'nudo-cian':['#1B2F74',C.w,nudo(C.c)], 'chulo':[C.l,C.t,ic('Check',330,C.t,3)], 'nudo-mango':[C.g,C.w,nudo(C.m)],
 'voz':[C.m,C.t,ic('Mic',270,C.t,2)], 'nudo-lulo':['#16224F',C.w,nudo(C.l)], 'campana':[C.cc,C.t,ic('BellRing',270,C.t,2)],
 // fila de abajo: lo resuelto
 'recordatorio':[C.w,C.t,`<span class="ico" style="background:${C.m}">${ic('BellRing',76)}</span><div class="h">Te aviso un día antes</div>`],
 'estafa':[C.t,C.w,`<span class="ico" style="background:${C.g};color:${C.n}">${ic('ShieldAlert',76)}</span><div class="h">Es estafa. No lo abras</div>`],
 'resumen':[C.l,C.t,`<div class="h" style="font:800 74px/1.1 F">128 mensajes,<br>3 importan</div><div class="li"><i></i><i style="width:78%"></i><i style="width:54%"></i></div>`],
 'mensaje-listo':[C.cc,C.t,`<div class="glo" style="color:${C.t}">Buenas tardes. ¿Qué día puede venir a revisar?</div><p>Mensaje listo ${ic('CheckCheck',56)}</p>`],
 'lluvia':[C.i,C.t,`<span class="ico" style="background:${C.t};color:${C.l}">${ic('Umbrella',76)}</span><div class="h">Hoy lleva sombrilla</div>`],
}
const css=`@font-face{font-family:Y;src:url(${f('@fontsource/young-serif','young-serif-latin-400-normal.woff2')})}@font-face{font-family:F;font-weight:300 900;src:url(${f('@fontsource-variable/figtree','figtree-latin-wght-normal.woff2')})}
*{box-sizing:border-box;margin:0}body{width:720px;height:540px}.k{position:relative;width:720px;height:540px;padding:52px;display:flex;flex-direction:column;gap:30px;align-items:center;justify-content:center;text-align:center;font:650 44px/1.2 F;overflow:hidden}
.h{font:400 80px/1.02 Y;letter-spacing:-.02em;text-wrap:balance}p{font-size:50px;display:flex;gap:16px;align-items:center}small{display:block;font-size:30px;opacity:.75;margin-bottom:12px}
.pap{background:#fff;padding:50px 46px;border-radius:14px;text-align:left;width:560px}.pap b{display:block;font:400 66px/1 Y;white-space:nowrap}.pap hr{border:0;height:16px;border-radius:9px;background:#DCE5F7;margin-top:30px}
.glo{background:#fff;border-radius:44px 44px 44px 10px;padding:36px 42px;text-align:left}.ico{width:150px;height:150px;border-radius:50%;display:grid;place-items:center}.li{display:grid;gap:20px;width:100%}.li i{height:30px;border-radius:15px;background:${C.t}}`
;(async()=>{const b=await p.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true}),g=await b.newPage();await g.setViewport({width:720,height:540})
for(const [n,[bg,c,h]] of Object.entries(T)){await g.setContent(`<style>${css}</style><div class="k" style="background:${bg};color:${c}">${h}</div>`);await g.evaluate(()=>document.fonts.ready);await g.screenshot({path:path.join(R,'src/tarjetas',n+'.webp'),type:'webp',quality:80})}
await b.close()})()
