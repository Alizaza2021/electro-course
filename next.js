// Кнопка «Далі: урок N» у всіх тренажерах. Порядок і назви беруться з course.json.
const NEXT=(()=>{
const T=(typeof LANG==='undefined'?(s,...v)=>typeof s==='string'?s:s.reduce((a,x,i)=>a+v[i-1]+x):LANG.t);
const PG={level:'trainer',panel:'panel',groups:'groups',fault:'fault',proto:'protokol'},isL=i=>!!i.lesson||i.type==='lesson';
let list=null,extra=[],now=null,to=null;
// список завдань (.pick) видно лише у «Вільній практиці» (?free), у режимі автора або коли завдання в адресі не вказано
const Q=new URLSearchParams(location.search),H0=location.hash.slice(1),ROOT=document.documentElement;
if(Q.has('free')||Q.has('author')||!H0)ROOT.classList.add('free');
document.head.insertAdjacentHTML('beforeend',`<style>html:not(.free) .pick{display:none!important}.nx{margin-left:auto;display:inline-block;border:1.5px solid var(--acc);color:var(--acc);border-radius:8px;padding:5px 13px;font-size:15px;font-weight:600;line-height:1.4;white-space:nowrap;text-decoration:none}.nx::first-letter{text-transform:uppercase}.nx.go,.nxb{background:var(--acc);color:var(--bg)}.nx[hidden],.nx em{display:none}.nx em{font-style:normal}.nxb{display:inline-block;border-radius:8px;padding:8px 14px;margin-top:10px;font-weight:600;line-height:1.35;text-decoration:none}@media(max-width:760px){.top{column-gap:8px}.top h1{flex:0 0 100%}.top p{flex:1;min-width:0;font-size:14px}.nx{padding:2px 9px;font-size:14px}.nx span{display:none}.nx em{display:inline}}</style>`);
const a=document.createElement('a');a.className='nx';a.hidden=true;document.querySelector('.top').append(a);
// куди далі: наступний пункт курсу, а в кінці рівня — сторінка наступного рівня
function find(){const {type,id,ids}=now;if(extra.some(i=>i.type===type&&i.id===id))return null;
let k=-1;for(let n=ids.indexOf(id);n>=0&&k<0;n--)k=list.findIndex(x=>x.i.type===type&&x.i.id===ids[n]); // завдання поза курсом — як попереднє
const c=list[k],b=list[k+1];if(!c||!b)return null;if(b.l!==c.l)return b.l.label?{h:'index.html#'+b.l.id,s:b.l.title,m:T('далі'),t:b.l.title}:{h:'index.html#'+b.l.id,s:T`рівень ${b.l.id}`,t:T`рівень ${b.l.id}. ${b.l.title}`};
if(isL(b.i)){const n=list.slice(0,k+2).filter(x=>isL(x.i)).length;return{h:'lesson.html?id='+(b.i.lesson||b.i.id),s:T`урок ${n}`,t:T`урок ${n}. ${b.i.lessonTitle||b.i.title}`}}
return{h:PG[b.i.type]+'.html#'+b.i.id,s:T('завдання'),m:T('далі'),t:T`завдання «${b.i.title}»`}}
function draw(){if(!list||!now)return;if(H0&&extra.some(i=>i.type===now.type&&i.id===H0))ROOT.classList.add('free'); // стара закладка на вільну практику
to=find();a.hidden=!to;if(!to)return;a.href=to.h;a.innerHTML=`<span>${T('Далі:')} ${to.s}</span><em>${to.m||to.s}</em> →`;a.title=T('Далі:')+' '+to.t;a.classList.toggle('go',!!now.ok)}
(typeof LANG==='undefined'?fetch('course.json').then(r=>r.json()):LANG.json('course.json')).then(j=>{list=j.levels.flatMap(l=>l.modules.flatMap(m=>m.items.map(i=>({l,i}))));extra=(j.extra||{}).items||[];draw()}).catch(()=>{});
return{
get free(){return ROOT.classList.contains('free')},
set(type,id,ids,ok){now={type,id:String(id),ids:(ids||[id]).map(String),ok};draw()}, // відкрито завдання; ok — уже пройдене
done(){if(now){now.ok=1;draw()}return to?`<div><a class="nxb" href="${to.h}">${T('Далі:')} ${to.t} →</a></div>`:''}}})(); // завдання виконано: кнопка для повідомлення
