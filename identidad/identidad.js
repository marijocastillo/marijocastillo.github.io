/* Identidad · sin dependencias. No toca nada fuera de .id */
(()=>{
const R=document.querySelector('.id');if(!R)return;
const $=s=>R.querySelector(s),$$=s=>[...R.querySelectorAll(s)],mq=matchMedia('(prefers-reduced-motion: reduce)');
let quieto=mq.matches;const movil=()=>innerWidth<=800;
const lerp=(a,b,t)=>a+(b-a)*t,cl=(t,a=0,b=1)=>Math.min(1,Math.max(0,(t-a)/(b-a))),out=t=>1-Math.pow(1-t,4),io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;

/* entradas */
if(!quieto)R.classList.add('id-js');
$$('.id-gran').forEach(g=>g.querySelectorAll('.id-sube i').forEach((e,i)=>e.style.setProperty('--n',i)));
$$('.id-tela').forEach((e,i)=>e.style.setProperty('--n',i));
const ver=(els,fn,m='0px 0px -18% 0px')=>{const o=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){o.unobserve(x.target);fn(x.target)}}),{rootMargin:m});els.forEach(e=>o.observe(e))};
ver([...$$('.id-ve'),$('.id-ap'),$('.id-hilo'),...$$('.id-fin .id-gran')],e=>e.classList.add('id-on'));

/* títulos: si una traducción sale más larga, la letra se achica hasta entrar en su mitad */
function cabe(){const W=R.clientWidth,x=R.getBoundingClientRect().left,mar=Math.max(20,W*.042);for(const g of $$('[data-id-cabe]')){g.style.fontSize='';const it=g.querySelectorAll('.id-sube>i');let k=1;
  it.forEach(i=>{const a=i.getBoundingClientRect(),w=i.scrollWidth||a.width,l=i.parentElement.getBoundingClientRect().left-x,libre=!!i.closest('.id-ap')&&movil()?W-mar:l<W*.44?W*.448-Math.max(12,W*.026):W-mar;k=Math.min(k,(libre-l)/w)});
  if(k<1)g.style.fontSize=(parseFloat(getComputedStyle(g).fontSize)*k*.995).toFixed(2)+'px'}}
cabe();document.fonts&&document.fonts.ready.then(cabe);

/* los porcentajes del plano se escriben como en cada idioma */
$$('.id-cota *').forEach(e=>{if(!e.children.length&&/^[\d,. ]+%$/.test(e.textContent.trim()))e.textContent=(parseFloat(e.textContent.replace(',','.'))/100).toLocaleString(document.documentElement.lang||'es',{style:'percent',minimumFractionDigits:1})});

/* logo animado (sale de etapa-2/motion) */
const L=$('[data-id-logo]'),svg=$('[data-id-svg]'),tela=$('[data-id-tela]'),q=n=>R.querySelector('#idm-'+n),fi=$$('.idm-f'),
 letras=$$('.idm-l').map(e=>({e,i:+e.dataset.i,p:q('k'+e.dataset.i).querySelector('path')})),DUR=2.7;
const mix=(a,b,t)=>'rgb('+a.map((v,i)=>Math.round(lerp(v,b[i],t)))+')',CI=[134,178,194],MO=[35,40,28],TU=[247,246,248];
let raf=0,t0=0,visto=false;
function pinta(t){
  const s0=L.getBoundingClientRect(),r=svg.getBoundingClientRect(),k=6706/r.width,H=s0.height,top=r.top-s0.top,abajo=1246+(H-top)*k;
  const dy=lerp(abajo-1246+150,0,out(cl(t,.05,1))),an='translate(0 '+dy.toFixed(1)+')';q('aguja').setAttribute('transform',an);q('ag2').setAttribute('transform',an);
  const y=lerp((1992+dy)/k+top,-H*.5,io(cl(t,.42,1.08))),pt=[];
  for(let u=0;u<=1.001;u+=.05)pt.push((u*100).toFixed(0)+'% '+(y+H*(.46*Math.pow(u,1.5)+.022*Math.sin(u*9+t*6)*u)).toFixed(1)+'px');
  tela.style.clipPath=t>=1.08?'none':'polygon('+pt.join(',')+',100% 100%,0 100%)';q('cmr').setAttribute('y',t>=1.08?0:(y-top)*k+1246);
  const base=3238+dy,tira=io(cl(t,.85,1.95)),px=lerp(1500,3648.5,tira),py=lerp(abajo+300,base,tira),c=(1-tira)*(900+500*Math.sin(t*5.2)),h=q('hilo');
  h.setAttribute('d',`M${px} ${py}C${px+c} ${py-c*.9} ${3648.5-c*.55} ${base+c*1.15} 3648.5 ${base}`);h.style.opacity=t<.05||tira>=.999?0:1;
  fi.forEach((e,j)=>{const iz=e.classList.contains('idm-i'),w=iz?3001.5:3704.5,a=.62+(j%2?0:.12),p=out(cl(t,a,a+.95)),g=cl(t,a+.45,a+1.05),hh=lerp(Math.max(14,1.6*k),30.5,g),y0=(j%2?2831:1788)+15.25;
    e.setAttribute('width',Math.max(.01,w*p));e.setAttribute('x',iz?3648.5-w*p:3648.5);e.setAttribute('height',hh);e.setAttribute('y',y0-hh/2);e.style.fill=g>=1?'':mix(CI,iz?MO:TU,g)});
  letras.forEach(({e,i,p})=>{const n=i<6?5-i:i-6,a=.8+n*(i<6?.1:.078),v=io(cl(t,a,a+.78));p.setAttribute('stroke-dashoffset',1-v);e.style.visibility=v>0?'visible':'hidden';v>=1?e.removeAttribute('mask'):e.setAttribute('mask','url(#idm-k'+i+')')});
  const z=out(cl(t,1.75,2.5));q('cir').setAttribute('x',3610-680*z);q('cir').setAttribute('width',680*z);q('cdr').setAttribute('width',1150*z);
}
const va=()=>{cancelAnimationFrame(raf);if(quieto)return pinta(DUR);pinta(0);raf=requestAnimationFrame(function f(n){if(!t0)t0=n;const t=(n-t0)/1000;pinta(Math.min(t,DUR));t<DUR?raf=requestAnimationFrame(f):t0=0})};
pinta(quieto?DUR:0);ver([L],()=>{visto=true;t0=0;va()},'0px 0px -38% 0px');
const rep=$('[data-id-rep]');rep.hidden=quieto;rep.onclick=()=>{t0=0;va()};

/* monograma: el logo cambia de versión según el ancho */
const V=$('[data-id-v]'),rg=$('[data-id-r]'),ou=$('[data-id-o]'),reglas=[[340,'logo'],[48,'mono'],[0,'fav']].map(([w,k])=>[w,k,...ou.dataset[k].split('|')]);
function talla(){const max=Math.min(V.clientWidth,760),v=rg.value/100,w=Math.round(v>.5?lerp(340,max,(v-.5)*2):v>.14?lerp(48,Math.min(300,V.clientHeight*1.02),(v-.14)/.36):lerp(16,47,v/.14)),g=reglas.find(x=>w>=x[0]);
  V.querySelectorAll('svg').forEach(s=>{const on=s.dataset.v===g[1];s.toggleAttribute('data-on',on);if(on)s.style.width=w+'px'});
  ou.firstElementChild.textContent=g[2]+', '+w+' px';ou.lastElementChild.textContent=g[3];rg.setAttribute('aria-valuetext',g[2]+', '+w+' px')}
rg.addEventListener('input',()=>{rg._u=1;talla()});talla();
ver([$('.id-tam')],()=>{if(quieto)return;const a=performance.now();(function f(n){if(rg._u)return;const t=cl((n-a)/3200),p=t<.5?1-io(t*2)*.95:.05+io(t*2-1)*.32;rg.value=p*100;talla();if(t<1)requestAnimationFrame(f)})(a)},'0px 0px -30% 0px');

/* el hilo: cae, sigue el scroll y se deja correr con el cursor */
const HI=$('[data-id-hilo]'),tz=$('[data-id-trazo]'),sb=$('[data-id-sombra]'),hb=$('.id-hilo-b'),hc=$('.id-hilo-c');let ph=0,mx=0,my=0,ox=0,oy=0,vivo=false;
function hilo(p){const b=HI.getBoundingClientRect(),W=b.width,H=b.height,m=W<1101,x0=W*.448,y0=movil()?W*.96:W*.336,q1=m?hb.getBoundingClientRect().bottom-b.top+20:0,q2=m?hc.getBoundingClientRect().top-b.top-18-q1:0;
  const s=1-p,A=m?[[x0,y0],[x0+W*(movil()?.012:.045),Math.max(q1+q2*.02,y0+q2*.2)],[W*.76+ox,Math.max(q1+q2*.22,y0+q2*.3)+q2*.1*s],[W*.9+ox*.6,q1+q2*(.6-.1*s)],[W*.66+ox*.5,q1+q2*.86],[W*.47,q1+q2*1.25],[x0+3,q1+q2*1.25+(H-q1-q2*1.25)*.5],[x0,H+4]]
    :[[x0,y0],[x0+W*.03,y0+H*.12],[W*.7+ox,H*.46+H*.05*s+oy],[W*.9+ox*.6,H*.58+oy*.8-H*.05*s],[W*.62+ox*.5,H*.75+oy*.5],[W*.52,H*.88],[W*.47,H*.94],[x0,H+4]];
  let d='M'+A[0];for(let i=0;i<A.length-1;i++){const a=A[i-1]||A[i],c=A[i],e=A[i+1],f=A[i+2]||e;d+=`C${c[0]+(e[0]-a[0])/6} ${c[1]+(e[1]-a[1])/6} ${e[0]-(f[0]-c[0])/6} ${e[1]-(f[1]-c[1])/6} ${e[0]} ${e[1]}`}
  tz.setAttribute('d',d);sb.setAttribute('d',d);const n=tz.getTotalLength();for(const e of[tz,sb]){e.style.strokeDasharray=n;e.style.strokeDashoffset=n*(1-p)}}
function suelta(){ox=lerp(ox,mx,.09);oy=lerp(oy,my,.09);hilo(ph);if(Math.abs(mx-ox)+Math.abs(my-oy)>.4)requestAnimationFrame(suelta);else vivo=false}
HI.addEventListener('pointermove',e=>{if(quieto||e.pointerType==='touch')return;const b=HI.getBoundingClientRect(),x=(e.clientX-b.left)/b.width;if(x<.448){mx=my=0}else{mx=(x-.75)*b.width*.34;my=((e.clientY-b.top)/b.height-.58)*b.height*.3}if(!vivo){vivo=true;requestAnimationFrame(suelta)}});
HI.addEventListener('pointerleave',()=>{mx=my=0;if(!vivo){vivo=true;requestAnimationFrame(suelta)}});

/* color */
const cc=$('[data-id-cc]'),cs=$('[data-id-cs]');let tc=0;
function elige(b){const{h,rgb,cmyk,de,f}=b.dataset;$$('.id-tela').forEach(e=>e.setAttribute('aria-pressed',e===b));
  cc.style.setProperty('--c',h);cc.style.setProperty('--t',f==='monte'||f==='grafito'?'#F7F6F8':'#23281C');$('[data-id-ch]').textContent=h;$('[data-id-cr]').textContent=rgb;$('[data-id-cm]').textContent=cmyk;$('[data-id-co]').textContent=de;$('[data-id-cf]').src=(document.documentElement.dataset.raiz||'')+'identidad/img/origen-'+f+'.webp';
  if(!quieto)cc.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:600,easing:'cubic-bezier(.16,1,.3,1)'});return h}
async function copia(h){try{await navigator.clipboard.writeText(h);return true}catch{const t=document.createElement('textarea');t.value=h;t.style.cssText='position:fixed;opacity:0';R.append(t);t.select();let ok=false;try{ok=document.execCommand('copy')}catch{}t.remove();return ok}}
$$('.id-tela').forEach(b=>b.addEventListener('click',async()=>{const h=elige(b),ok=await copia(h);b.focus({preventScroll:true});cs.textContent=(ok?cs.dataset.ok:cs.dataset.no).replace('{h}',h);clearTimeout(tc);tc=setTimeout(()=>cs.textContent='',3200)}));

/* foto: antes y después */
const an=$('[data-id-antes]'),ar=$('[data-id-ar]'),pon=v=>an.style.setProperty('--c',v+'%');ar.addEventListener('input',()=>{ar._u=1;pon(ar.value)});
ver([an],()=>{if(quieto)return;const a=performance.now();(function f(n){if(ar._u)return;const t=cl((n-a)/2200),v=t<.5?lerp(100,18,io(t*2)):lerp(18,44.8,io(t*2-1));ar.value=v;pon(v);if(t<1)requestAnimationFrame(f)})(a)},'0px 0px -40% 0px');

/* parallax */
const P=$$('[data-id-p]').map(e=>({e,k:+e.dataset.idP})),X=$$('[data-id-x]').map(e=>({e,k:+e.dataset.idX})),M=$$('[data-id-m]'),Z=$$('[data-id-zoom]');let pend=false,cerca=true;
const med=e=>{const b=e.parentElement.getBoundingClientRect();return(b.top+b.height/2-innerHeight/2)/innerHeight};
function cuadro(){pend=false;const vh=innerHeight,m=movil();
  const b=HI.getBoundingClientRect(),p=quieto?1:cl((vh*.78-b.top-b.height*.3)/(b.height*.72));if(b.top<vh*1.2&&b.bottom>-vh*.2){ph=p;hilo(p)}
  if(quieto)return;
  P.forEach(({e,k})=>{const lim=vh*.12;e.style.transform=m?'':`translate3d(0,${Math.max(-lim,Math.min(lim,med(e)*vh*k)).toFixed(1)}px,0)`});
  X.forEach(({e,k})=>{const c=med(e);if(Math.abs(c)<1.4)e.style.transform=`translate3d(${(c*k*(m?70:100)).toFixed(2)}vw,0,0)`});
  M.forEach(e=>{const c=med(e);if(Math.abs(c)<1.4)e.style.transform=`translate3d(0,${(Math.max(-1,Math.min(1,c))*-5.4).toFixed(2)}%,0)`});
  Z.forEach(e=>{const r=e.closest('.id-marco').getBoundingClientRect();if(r.top<vh&&r.bottom>0)e.style.transform=`scale(${(1.07-.07*cl((vh-r.top)/(vh*.9))).toFixed(4)})`});
}
const pide=()=>{if(cerca&&!pend){pend=true;requestAnimationFrame(cuadro)}};
new IntersectionObserver(l=>{cerca=l[0].isIntersecting;pide()},{rootMargin:'30% 0px'}).observe(R);
addEventListener('scroll',pide,{passive:true});addEventListener('resize',()=>{cabe();talla();if(visto||quieto){cancelAnimationFrame(raf);t0=0;pinta(DUR)}else pinta(0);pide()});
mq.addEventListener('change',e=>{quieto=e.matches;rep.hidden=quieto;if(quieto){R.classList.remove('id-js');cancelAnimationFrame(raf);pinta(DUR);[...P,...X].forEach(o=>o.e.style.transform='');[...M,...Z].forEach(o=>o.style.transform='')}else R.classList.add('id-js');pide()});
cuadro();

/* manual en PDF: aparece solo si la sección trae data-pdf="ruta" */
const pdf=$('[data-id-pdf]');if(R.dataset.pdf){pdf.href=R.dataset.pdf;pdf.hidden=false;pdf.setAttribute('download','')}
})();
