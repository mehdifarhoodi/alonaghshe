(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
document.documentElement.classList.add('js');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fa=(n,d=0)=>n.toLocaleString('fa-IR',{minimumFractionDigits:d,maximumFractionDigits:d});
const norm=s=>s.replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[آأإ]/g,'ا').replace(/[\u200c\u064b-\u0652«»،؛.؟!():]/g,' ').replace(/[۰-۹]/g,d=>d.charCodeAt(0)-1776).replace(/\s+/g,' ').trim().toLowerCase();

/* ---------- hero: a working parcel ---------- */
const live=$('#live');
if(live){
 const NS='http://www.w3.org/2000/svg',K=.1136,g=$('#draw',live),msg=$('#msg'),btns=$$('.stages button');
 const home=[[168,96],[600,150],[548,446],[112,398]];let c,stage=-1,raf=0,timer=0;
 const el=(t,a,p=g)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p.append(e);return e};
 const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
 const area=p=>Math.abs(p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-b[0]*a[1]},0))/2;
 const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 const cen=p=>{let A=0,x=0,y=0;p.forEach((a,i)=>{const b=p[(i+1)%p.length],k=a[0]*b[1]-b[0]*a[1];A+=k;x+=(a[0]+b[0])*k;y+=(a[1]+b[1])*k});return[x/(3*A),y/(3*A)]};
 const cut=(p,u,d)=>{const o=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length],x=a[0]*u[0]+a[1]*u[1]-d,y=b[0]*u[0]+b[1]*u[1]-d;if(x<=0)o.push(a);if(x*y<0)o.push(mix(a,b,x/(x-y)))});return o};
 const split=(p,n)=>{const f=[p[2][0]-p[3][0],p[2][1]-p[3][1]],L=Math.hypot(...f),u=[f[0]/L,f[1]/L],q=p.map(a=>a[0]*u[0]+a[1]*u[1]),T=area(p),out=[];let rest=p;
  for(let i=1;i<n;i++){let lo=Math.min(...q),hi=Math.max(...q);for(let k=0;k<40;k++){const m=(lo+hi)/2;area(cut(p,u,m))<T*i/n?lo=m:hi=m}out.push(cut(rest,u,lo));rest=cut(rest,[-u[0],-u[1]],-lo)}out.push(rest);return out};
 const names=['N','E','S','W'],hue=['#f2b632','#5fb7c4','#e98a6d','#9fc36b','#c79bd6'];
 const ease=t=>t<0?0:t>1?1:t*t*(3-2*t);
 function draw(s,t){
  g.replaceChildren();const P=c;
  if(s>=3){el('polygon',{points:P.join(' '),fill:'#aa2526','fill-opacity':s==3?.42*ease(t*2):.2})}
  if(s==4){split(P,5).forEach((q,i)=>{if(q.length<3)return;const k=ease(t*3-i*.4);el('polygon',{points:q.join(' '),fill:hue[i],'fill-opacity':.5*k,stroke:'#fff','stroke-width':2*k});const m=cen(q);if(k>.5){const b=el('text',{x:m[0],y:m[1]-4,'text-anchor':'middle',fill:'#fff','font-size':24,'font-weight':700});b.textContent='ABCDE'[i];const a=el('text',{x:m[0],y:m[1]+20,'text-anchor':'middle',fill:'#fff','font-size':14});a.textContent=fa(area(q)*K*K,1)+' m²'}})}
  P.forEach((a,i)=>{const b=P[(i+1)%4],p=mix(a,b,.17),q=mix(a,b,.83);
   if(s==1){const k=ease(t*4-i*.8);if(k>0)el('line',{x1:p[0],y1:p[1],x2:mix(p,q,k)[0],y2:mix(p,q,k)[1],stroke:'#fff','stroke-width':5,'stroke-linecap':'round'})}
   if(s>=2){const k=s==2?ease(t*1.4):1,x=mix(p,a,k),y=mix(q,b,k);el('line',{x1:x[0],y1:x[1],x2:y[0],y2:y[1],stroke:s==2?'#f2b632':'#fff','stroke-width':5,'stroke-linecap':'round'})}
   if(s<4)[[p,1],[q,2]].forEach(([w,n],j)=>{const k=s==0?ease(t*5-(i*2+j)*.5):1;if(k<=0)return;const e=el('g',{transform:`translate(${w[0]} ${w[1]-(1-k)*60})`,opacity:s>2?.55*k:k});el('path',{d:'M0 0C-4-9-11-13-11-22a11 11 0 0 1 22 0C11-13 4-9 0 0Z',fill:'#aa2526',stroke:'#fff','stroke-width':2},e);el('circle',{cy:-22,r:4,fill:'#fff'},e);const l=el('text',{y:-39,'text-anchor':'middle',fill:'#fff','font-size':17,'font-weight':700},e);l.textContent=names[i]+n});
   if(s>=3){const m=mix(a,b,.5),z=cen(P),d=dist(m,z),o=[m[0]+(m[0]-z[0])/d*22,m[1]+(m[1]-z[1])/d*22];let r=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;if(r>90||r<-90)r+=180;const l=el('text',{x:o[0],y:o[1]+6,'text-anchor':'middle',fill:'#fff','font-size':17,transform:`rotate(${r} ${o[0]} ${o[1]})`});l.textContent=fa(dist(a,b)*K,2)}
  });
  if(s>=2)P.forEach((a,i)=>{{const k=s==2?ease(t*2-.9):1;const h=el('g',{class:'h',transform:`translate(${a[0]} ${a[1]})`,'data-i':i,opacity:k});el('circle',{r:30},h);if(s==2)el('circle',{r:13+22*(1-k),fill:'none',stroke:'#f2b632','stroke-width':3},h);el('circle',{r:12,fill:'#aa2526',stroke:'#fff','stroke-width':3},h)}
  });
  if(s==3){const m=cen(P),k=ease(t*1.6),A=area(P)*K*K,a=el('text',{x:m[0],y:m[1],'text-anchor':'middle',fill:'#fff','font-size':38,'font-weight':700});a.textContent=fa(A*k,2)+' m²';const l=P.reduce((x,a,i)=>x+dist(a,P[(i+1)%4]),0)*K,b=el('text',{x:m[0],y:m[1]+32,'text-anchor':'middle',fill:'#fff','font-size':19});b.textContent='محیط '+fa(l*k,2)+' متر'}
 }
 const say=()=>msg.textContent=['۸ نقطه از گیرنده آمد؛ دو نقطه روی هر دیوار','هر دیوار با دو نقطه خودش رسم شد','امتداد دیوارها به هم رسید و گوشه‌ها ساخته شد','مساحت آماده است؛ گوشه‌ها را بکشید و تغییر آن را ببینید','پنج قطعه هم‌مساحت؛ گوشه‌ها را بکشید تا دوباره حساب شود'][stage];
 function go(s,auto){cancelAnimationFrame(raf);clearTimeout(timer);stage=s;btns.forEach((b,i)=>b.setAttribute('aria-pressed',i==s));say();
  const t0=performance.now(),D=[1500,1600,1500,1500,1500][s];
  if(calm){draw(s,1);return}
  (function f(now){const t=Math.min(1,Math.max(0,(now-t0)/D));draw(s,t);if(t<1)raf=requestAnimationFrame(f);else if(auto&&s<4)timer=setTimeout(()=>go(s+1,1),900)})(t0)}
 const start=()=>{c=home.map(p=>[...p]);calm?go(4):go(0,1)};
 btns.forEach((b,i)=>b.onclick=()=>go(i));$('#again').onclick=start;start();
 const sv=$('svg',live);let on=-1;
 const pt=e=>{const r=sv.getBoundingClientRect();return[(e.clientX-r.left)*720/r.width,(e.clientY-r.top)*540/r.height]};
 const convex=p=>{let s=0;return p.every((a,i)=>{const b=p[(i+1)%4],d=p[(i+2)%4],k=Math.sign((b[0]-a[0])*(d[1]-b[1])-(b[1]-a[1])*(d[0]-b[0]));if(!s)s=k;return k===s})};
 sv.addEventListener('pointerdown',e=>{const h=e.target.closest('.h');if(!h)return;on=+h.dataset.i;cancelAnimationFrame(raf);clearTimeout(timer);if(stage<3)go(3);sv.setPointerCapture(e.pointerId);e.preventDefault()});
 sv.addEventListener('touchstart',e=>{if(e.target.closest('.h'))e.preventDefault()},{passive:false});
 sv.addEventListener('pointermove',e=>{if(on<0)return;const p=pt(e),n=c.map((q,i)=>i==on?[Math.max(30,Math.min(690,p[0])),Math.max(50,Math.min(500,p[1]))]:q);if(convex(n)&&area(n)>12000){c=n;cancelAnimationFrame(raf);draw(stage,1)}});
 ['pointerup','pointercancel'].forEach(n=>sv.addEventListener(n,()=>on=-1));
}

/* ---------- step player ---------- */
const big=$('#big'),bi=$('img',big),bp=$('p',big);let set=[],at=0;
const show=i=>{at=(i+set.length)%set.length;bi.src=set[at][0];bi.alt=set[at][1];bp.textContent=set[at][1]};
const open=(l,i)=>{set=l;show(i);big.showModal()};
$('.x',big).onclick=()=>big.close();$('.nx',big).onclick=()=>show(at+1);$('.pv',big).onclick=()=>show(at-1);
big.addEventListener('click',e=>{if(e.target===big)big.close()});
big.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(at+1);if(e.key==='ArrowRight')show(at-1)});

const near=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){near.unobserve(e.target);e.target.init()}}),{rootMargin:'500px'});
let stopAll=()=>{};
$$('.walk').forEach(w=>{
 const li=$$('.steps li',w),scr=$('.scr',w),tap=$('.tap',scr),pl=$('.pl',w),pics=li.map(l=>$('img',l));let cur=-1,tm=0;
 const gal=()=>li.filter((l,i)=>pics[i]).map(l=>[$('img',l).src,$('h4',l).textContent+': '+$('p',l).textContent]);
 const zoom=i=>{const k=pics.slice(0,i+1).filter(Boolean).length-1;if(k>=0)open(gal(),k)};
 const to=i=>{if(i===cur)return;cur=i;li.forEach((l,k)=>{l.classList.toggle('on',k===i);l.classList.toggle('done',k<i);const b=$('button',l);k===i?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current')});
  const im=pics[i]||(!$('img',scr)&&pics.find(Boolean));if(im){const n=new Image();n.alt=im.alt;n.className='in';n.src=im.src;const old=$$('img',scr);scr.insertBefore(n,tap);setTimeout(()=>old.forEach(o=>o.remove()),500)}
  const t=pics[i]&&li[i].dataset.tap;tap.hidden=!t;if(t){const[x,y]=t.split(',');tap.style.left=x+'%';tap.style.top=y+'%'}
  [i+1,i+2].forEach(k=>{if(pics[k])new Image().src=pics[k].src})};
 const stop=()=>{clearInterval(tm);tm=0;pl.textContent='پخش'};
 const play=()=>{stopAll();stopAll=stop;if(cur>=li.length-1)to(0);pl.textContent='توقف';tm=setInterval(()=>{if(cur>=li.length-1)return stop();to(cur+1)},3400)};
 pl.onclick=()=>tm?stop():play();
 $('.pr',w).onclick=()=>{stop();to(Math.max(0,cur-1))};$('.ne',w).onclick=()=>{stop();to(Math.min(li.length-1,cur+1))};
 li.forEach((l,i)=>{l.onclick=e=>{if(e.target.closest('figure'))return zoom(i);if(matchMedia('(min-width:721px)').matches){stop();to(i)}}});
 scr.onclick=()=>zoom(cur);w.init=()=>cur<0&&to(0);near.observe(w)});
$$('.shots').forEach(s=>$$('button',s).forEach((b,i)=>b.onclick=()=>open($$('img',s).map(m=>[m.src,m.alt]),i)));
$$('.scen .shot').forEach(b=>b.onclick=()=>{const m=$('img',b);open([[m.src,m.alt]],0)});

/* ---------- drawings ---------- */
const see=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){see.unobserve(e.target);e.target.classList.add('on')}}),{threshold:.5});
$$('.motif').forEach(m=>see.observe(m));
const run=o=>{o.classList.remove('run');o.getBoundingClientRect();o.classList.add('run')};
const ops=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){ops.unobserve(e.target);$$('.op',e.target).forEach((o,i)=>setTimeout(run,i*110,o))}}),{threshold:.25});
$$('.pal ul').forEach(p=>ops.observe(p));
$$('.pal a').forEach(a=>['pointerenter','focus'].forEach(n=>a.addEventListener(n,()=>run($('.op',a)))));

/* ---------- contents, menu, top ---------- */
const toc=$('.toc'),menu=$('.menu'),links=$$('a',toc).filter(a=>{const i=a.getAttribute('href').split('#')[1],f=document.body.dataset.p,h=a.getAttribute('href');if(h[0]!=='#'&&h===f){a.setAttribute('href','#'+$('.ch.first').id);return true}return h[0]==='#'&&!!i}),secs=links.map(a=>$(a.getAttribute('href'))),up=$('.up');
const shut=()=>{toc.classList.remove('open');menu.setAttribute('aria-expanded','false')};
menu.onclick=()=>menu.setAttribute('aria-expanded',toc.classList.toggle('open'));
toc.onclick=e=>{if(e.target.closest('a'))shut()};
let tick=0;const mark=()=>{tick=0;let k=-1;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.45)k=i});links.forEach((a,i)=>{a.parentNode.classList.toggle('past',i<k);if(i===k){if(!a.hasAttribute('aria-current')){a.setAttribute('aria-current','true');if(toc.scrollHeight>toc.clientHeight)toc.scrollTop=a.offsetTop-toc.clientHeight/2}}else a.removeAttribute('aria-current')});up.classList.toggle('on',scrollY>1200)};
addEventListener('scroll',()=>tick||(tick=requestAnimationFrame(mark)),{passive:true});mark();
up.onclick=()=>scrollTo({top:0});

/* ---------- search ---------- */
const q=$('#q'),hits=$('.hits');let idx,sel=-1;
const page=document.body.dataset.p;
const build=()=>{idx=[];const add=(id,t,k,b,f)=>idx.push({id,t,k,h:norm(t),b:norm(b),f});
 if(window.GX){GX.forEach(([f,i,t,k,b])=>add(i,t,k,b,f===page?'':f));return}
 $$('.ch').forEach(c=>add(c.id,$('h2',c).textContent,'فصل',$('.chh p',c)?.textContent||''));
 $$('.use').forEach(w=>add(w.id,$('h4',w).textContent,'کاربرد',w.textContent));
 $$('.org').forEach(w=>add(w.id,$('h3',w).textContent,'سازمان مرجع',w.textContent));
 $$('.walk').forEach(w=>add(w.id,$('h3',w).textContent,'آموزش گام‌به‌گام',w.textContent));
 $$('.tool').forEach(w=>add(w.id,$('h4',w).firstChild.textContent+' ('+$('h4 span',w).textContent+')','ابزار هندسی',w.textContent));
 $$('.scen').forEach(w=>add(w.id,$('h3',w).textContent,'سناریو',w.textContent));
 $$('.faq details').forEach(d=>add(d.id,$('summary',d).textContent,'رفع اشکال',d.textContent));
 $$('.gloss div').forEach(d=>add(d.id,$('dt',d).textContent,$('dd',d).textContent,d.textContent))};
const score=(o,w)=>w.reduce((s,x)=>s<0?s:o.h.includes(x)?s+(o.h.startsWith(x)?6:4):o.b.includes(x)?s+1:-1,0);
const close=()=>{hits.hidden=true;sel=-1;q.setAttribute('aria-expanded','false')};
if(page)q.addEventListener('focus',()=>{const s=document.createElement('script');s.src='search.js';s.onload=()=>{idx=null;if(q.value)q.dispatchEvent(new Event('input'))};document.head.append(s)},{once:true});
q.addEventListener('input',()=>{idx||build();const w=norm(q.value).split(' ').filter(Boolean);if(!w.length)return close();
 const r=idx.map(o=>[score(o,w),o]).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]).slice(0,12);hits.replaceChildren();sel=-1;
 r.forEach(([,o])=>{const a=document.createElement('a');a.href=(o.f||'')+'#'+o.id;a.textContent=o.t;const s=document.createElement('small');s.textContent=o.k;a.append(s);hits.append(a)});
 if(!r.length){const p=document.createElement('p');p.textContent='چیزی پیدا نشد. کلمه کوتاه‌تری بنویسید؛ مثلاً «مساحت» یا «DWG».';hits.append(p)}
 hits.hidden=false;q.setAttribute('aria-expanded','true')});
q.addEventListener('keydown',e=>{const a=$$('a',hits);if(e.key==='Escape')close();if(e.key==='Enter'){(a[sel]||a[0])?.click()}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!a.length)return;sel=(sel+(e.key==='ArrowDown'?1:-1)+a.length)%a.length;a.forEach((x,i)=>x.setAttribute('aria-selected',i===sel));a[sel].scrollIntoView({block:'nearest'})}});
hits.onclick=e=>{if(e.target.closest('a')){close();q.blur()}};
document.addEventListener('click',e=>{if(!e.target.closest('.find'))close();if(!e.target.closest('.toc,.menu'))shut()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')shut();if(e.key==='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();q.focus()}});
const only=g=>{$$('.uf button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===g));$$('.ug').forEach(u=>u.hidden=!!g&&u.id!==g)};
$$('.uf button').forEach(b=>b.onclick=()=>{only(b.dataset.g);const f=$('.uf');if(f.getBoundingClientRect().top<=70)f.parentNode.scrollIntoView()});
const hash=()=>{const d=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(!d)return;if(d.tagName==='DETAILS')d.open=true;const u=d.closest('.ug');if(u&&u.hidden){only('');d.scrollIntoView()}if(d.classList.contains('vid'))$('button',d).click()};
addEventListener('hashchange',hash);hash();

/* ---------- videos ---------- */
const vst=$('#vst');
if(vst){const vs=$$('.vid'),scr=$('.vscr',vst);
 const frame=h=>{const f=document.createElement('iframe');f.src='https://www.aparat.com/video/video/embed/videohash/'+h+'/vt/frame';f.allowFullscreen=true;f.allow='autoplay; fullscreen';f.title=$('.vcap h3',vst).textContent;scr.replaceChildren(f)};
 const now=()=>vs.find(v=>$('button',v).hasAttribute('aria-current'));
 const fb=$('.vplay',scr);if(fb)fb.onclick=()=>frame(now().dataset.ap);
 const soon=$('.soon',scr)?.textContent||'این ویدیو به‌زودی اینجا پخش می‌شود. تا آن روز، آموزش تصویری همین کار را ببینید.';
 vs.forEach(v=>{const b=$('button',v);b.onclick=()=>{vs.forEach(o=>$('button',o).removeAttribute('aria-current'));b.setAttribute('aria-current','true');
  $('.vcap h3',vst).textContent=$('b',b).textContent;$('.vcap p',vst).textContent=$('small',b).textContent;$('.vcap a',vst).href=v.dataset.h;const im=$('img',b).src;
  if(v.dataset.src){const e=document.createElement('video');e.controls=e.playsInline=true;e.poster=im;e.src=v.dataset.src;scr.replaceChildren(e);e.play().catch(()=>{})}
  else if(v.dataset.ap)frame(v.dataset.ap);
  else{const m=new Image();m.src=im;m.alt='';const p=document.createElement('p');p.className='soon';p.textContent=soon;scr.replaceChildren(m,p)}
  if(vst.getBoundingClientRect().top<0)vst.scrollIntoView({block:'start'})}})}

/* ---------- help filter ---------- */
const ff=$('#ff'),qa=$$('#help .faq details');
if(ff)ff.oninput=()=>{const w=norm(ff.value).split(' ').filter(Boolean);let n=0;qa.forEach(d=>{const t=d.t||(d.t=norm(d.textContent)),ok=w.every(x=>t.includes(x));d.hidden=!ok;n+=ok});$$('#help .faq section').forEach(s=>s.hidden=!$$('details',s).some(d=>!d.hidden));$('.none').hidden=n>0};
})();
