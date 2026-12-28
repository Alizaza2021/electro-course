// Герой-помічник у кутку. Без ШІ: усі відповіді записані тут, у ITEMS. Назви уроків і порядок беруться з course.json.
// Підключається рядком <script src="helper.js"></script> перед </body>. Кольори бере зі сторінки (--card, --acc …).
(()=>{
const TG='', // адреса для «Написати Alex», наприклад https://t.me/назва; поки порожньо, цієї кнопки немає
IMG='images/heroi-';
// Субтитри привітання: [секунда відео, текст]. Мають збігатися зі словами героя, коли у відео з'явиться голос.
const SUBS=[[0,'Вітаю!'],[.7,'Я триматиму вас у напрузі,'],[2.1,'а от щиток перед роботою знеструмимо.'],[3.8,'Почнемо з першого уроку?']];
const VOICE=false; // true, коли у heroi-pryvitannia.mp4 буде голос; без голосу відео йде повільніше, щоб субтитри встигли прочитати
const GOOD=['Правильно! Контакт є.','Точно. Так і тримай.','Є! Знання теж під рукою.'],BAD=['Не той дріт. Буває.','Майже. Тут помилятися безпечно.','Цю тему варто повторити.'];

const page=location.pathname.split('/').pop().replace(/\.html$/,'')||'index',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const get=k=>{try{return localStorage.getItem(k)||''}catch(e){return''}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const lessonId=page==='lesson'?new URLSearchParams(location.search).get('id')||'':'';

// ---- уроки за порядком курсу ----
let list=[];
const ready=fetch('course.json').then(r=>r.json()).then(j=>{list=j.levels.flatMap(l=>l.modules.flatMap(m=>m.items)).filter(i=>i.lesson||i.type==='lesson').map((i,n)=>({id:i.lesson||i.id,t:i.lessonTitle||i.title,n:n+1}));if(list.some(x=>x.id===lessonId))put('ec_last',lessonId)}).catch(()=>{});
const url=x=>'lesson.html?id='+x.id,name=x=>`урок ${x.n} «${x.t}»`;
// останній відкритий урок, якщо він не пройдений; інакше наступний непройдений
function where(){let done={};try{done=JSON.parse(get('ec_lessons')||'{}')}catch(e){}const k=list.findIndex(x=>x.id===get('ec_last')),any=k>=0||list.some(x=>done[x.id]);
return{any,x:list.slice(Math.max(k,0)).find(x=>!done[x.id])||list.find(x=>!done[x.id])}}

const ITEMS=[
{q:'З чого почати?',a:()=>({p:['Якщо електрика для тебе поки темний ліс, починай з першого уроку. Світло ввімкнемо по дорозі.','Уже вмієш підключити світло й розетки? Пройди тест: 10 питань, і видно, чи можна одразу на другий рівень.'],
  b:[list[0]&&['Відкрити урок 1',url(list[0])],['Тест на другий рівень','test.html?level=2']]})},
{q:'Продовжити урок',a:()=>{const {any,x}=where();if(!list.length)return{p:['Не вдалося завантажити список уроків. Спробуй оновити сторінку.']};
  if(!x)return{p:['Усі уроки пройдено. Лишилася практика, а кава вже заслужена.'],b:[['Вільна практика','trainer.html?free']]};
  return x.id===lessonId?{p:[`Ти саме тут: ${name(x)}. Щоб урок зарахувався, дай правильні відповіді на питання в кінці.`]}
  :{p:[any?`Далі в тебе ${name(x)}. Інструмент я вже розклав.`:`Поки що жодного уроку не відкрито. Почнемо з першого: «${x.t}».`],b:[[any?'Продовжити':'Почати',url(x)]]}}},
{q:'Правила безпеки',a:()=>({p:['Тут без жартів. Перед роботою:'],o:['Перевір мультиметр на розетці, де напруга точно є.','Вимкни автомат своєї лінії. Не знаєш який, вимкни ввідний.','Постав на важіль блокіратор.','Перевір місце роботи між кожною парою дротів: L і N, L і PE, N і PE. Скрізь близько 0 В.','Ще раз перевір мультиметр там, де напруга є.'],
  w:'Когось ударило струмом? Не торкайся людини, вимкни струм і дзвони 103 або 112.',b:[['Урок про безпеку й першу допомогу','lesson.html?id=04-instrument']]})},
TG&&{q:'Написати Alex',a:()=>{const x=list.find(x=>x.id===lessonId);return{p:['Напиши, на якому місці незрозуміло. Фото теж допоможе, лише зроби його, коли все знеструмлено.'],
  b:[['Відкрити Telegram',TG+'?text='+encodeURIComponent((x?`Урок ${x.n} «${x.t}». `:'')+'Маю питання: ')]]}}}].filter(Boolean);

// ---- вигляд ----
const host=document.createElement('div'),root=host.attachShadow({mode:'open'});
root.innerHTML=`<style>
:host{font:16px/1.5 "Segoe UI",system-ui,sans-serif;color:var(--fg)}*{box-sizing:border-box}[hidden]{display:none!important}
button{font:inherit;color:inherit;cursor:pointer;background:none;border:0;padding:0}:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.dock,.box{position:fixed;z-index:50;right:calc(12px + env(safe-area-inset-right,0px));bottom:calc(12px + env(safe-area-inset-bottom,0px))}
.dock{display:flex;align-items:flex-end;gap:8px;pointer-events:none}.dock>*{pointer-events:auto}
.face{flex:none;width:72px;height:72px;border-radius:50%;overflow:hidden;border:3px solid var(--card);box-shadow:0 0 0 2px var(--acc),0 6px 16px #0004;background:#8d979c url(${IMG}oblychchia.webp) center/cover}
.face video{display:block;width:100%;height:100%;object-fit:cover}
.tip{background:var(--card);border:1px solid var(--line);border-radius:12px 12px 3px 12px;padding:8px 12px;max-width:min(230px,58vw);margin-bottom:16px;font-weight:600;line-height:1.35;box-shadow:0 4px 14px #0003}
.tab{position:fixed;z-index:50;right:0;bottom:calc(20px + env(safe-area-inset-bottom,0px));min-height:44px;padding:0 12px;background:var(--card);border:1px solid var(--acc);border-right:0;border-radius:10px 0 0 10px;color:var(--acc);font-size:14px;font-weight:600}
.box{width:min(370px,calc(100vw - 24px));max-height:calc(100dvh - 24px);display:flex;flex-direction:column;background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden;box-shadow:0 14px 44px #0006}
.st{position:relative;flex:0 1 350px;min-height:120px;background:#8d979c}.st video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 0}
.sub{position:absolute;left:0;right:0;bottom:0;margin:0;padding:34px 16px 12px;text-align:center;color:#fff;font-size:18px;font-weight:600;line-height:1.3;text-wrap:balance;background:linear-gradient(#1d222700,#1d2227d9 45%)}
.sub.all{font-size:15.5px;text-wrap:wrap}
.r{position:absolute;top:8px;min-width:44px;height:44px;border-radius:22px;background:#1d2227;color:#fff;font-size:14px;font-weight:600;display:grid;place-items:center}.x{right:8px}.snd{left:8px;padding:0 14px}
.hd{flex:none;display:flex;align-items:center;gap:12px;padding:10px 60px 10px 12px;border-bottom:1px solid var(--line)}.hd img{width:52px;height:52px;border-radius:50%}.hd h2{font-size:19px;line-height:1.25;margin:0;outline:0}
.bd{flex:0 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:12px 14px 4px}
.home .bd{flex-shrink:0;max-height:70%}
p{margin:0 0 10px}ol{margin:0 0 10px;padding-left:22px}li{margin-bottom:5px}.w{border-left:4px solid var(--acc);padding-left:10px;font-weight:600}
.q{display:flex;justify-content:space-between;align-items:center;width:100%;min-height:46px;padding:8px 12px;margin-bottom:7px;text-align:left;border:1px solid var(--line);border-radius:10px;background:var(--bg);font-weight:600}.q::after{content:'›';color:var(--acc);font-size:20px}.q:hover{border-color:var(--acc)}
.go{display:block;text-align:center;text-decoration:none;font-weight:600;border-radius:8px;padding:11px 14px;margin-bottom:8px;border:1.5px solid var(--acc);color:var(--acc)}.go:first-of-type{background:var(--acc);color:var(--card)}
.ft{flex:none;display:flex;justify-content:space-between;padding:0 14px 4px}.ft button{min-height:44px;color:var(--mut);font-size:14px}.ft .bk{color:var(--acc);font-weight:600}
@media(max-width:640px){.face{width:62px;height:62px}}
@media(prefers-reduced-motion:no-preference){.box,.tip{animation:in .2s ease-out}@keyframes in{from{opacity:0;transform:translateY(12px)}}}
</style>
<div class="dock"><div class="tip" role="status" hidden></div><button class="face" aria-label="Помічник курсу" aria-expanded="false"></button></div>
<button class="tab" hidden>Помічник</button>
<section class="box" role="dialog" aria-label="Помічник курсу" hidden>
<div class="st"><video playsinline preload="none" poster="${IMG}pryvitannia.webp" src="${IMG}pryvitannia.mp4"></video><p class="sub"></p><button class="r snd">Послухати</button></div>
<div class="hd"><img src="${IMG}oblychchia.webp" alt=""><h2 tabindex="-1"></h2></div>
<button class="r x" aria-label="Закрити">✕</button><div class="bd"></div>
<div class="ft"><button class="bk">← Усі питання</button><button class="hide">Сховати помічника</button></div></section>`;
document.body.append(host);
document.head.insertAdjacentHTML('beforeend','<style>body{padding-bottom:84px}</style>'); // щоб герой не закривав кінець сторінки
const $=s=>root.querySelector(s),dock=$('.dock'),face=$('.face'),tab=$('.tab'),box=$('.box'),v=$('.st video'),snd=$('.snd'),bd=$('.bd'),sub=$('.sub'),tip=$('.tip');
const E=(t,s,c)=>{const e=document.createElement(t);e.textContent=s||'';if(c)e.className=c;return e};

// ---- герой у кутку: рухається лише на головній, в уроках і тестах не відволікає ----
if(page==='index'&&!calm&&!get('ec_helper')){const l=E('video');Object.assign(l,{muted:true,loop:true,playsInline:true,src:IMG+'kutok.mp4'});l.setAttribute('muted','');l.onerror=()=>l.remove();face.append(l);l.play().catch(()=>l.remove())}
const loop=on=>{const l=face.querySelector('video');if(l)on?l.play().catch(()=>{}):l.pause()};

// ---- привітання з субтитрами: лише після натискання ----
const FULL=SUBS.map(x=>x[1]).join(' ');
// поки відео йде, видно поточну репліку, а на паузі й у кінці — все привітання
const label=()=>{sub.classList.toggle('all',v.paused);snd.textContent=v.paused?(v.currentTime?'Ще раз':VOICE?'Послухати':'Показати'):'Зупинити';sub.textContent=v.paused?FULL:SUBS.filter(x=>x[0]<=v.currentTime+.05).pop()[1]};
['play','pause','ended','timeupdate'].forEach(e=>v.addEventListener(e,label));
const speak=()=>{v.muted=!VOICE;v.playbackRate=VOICE?1:.75;v.currentTime=0;v.play().catch(label)};label();
snd.onclick=()=>v.paused?speak():v.pause();

function home(){box.classList.add('home');$('.st').hidden=false;$('.hd').hidden=true;$('.bk').style.visibility='hidden';
bd.replaceChildren(...ITEMS.map(i=>{const b=E('button',i.q,'q');b.onclick=()=>answer(i);return b}));bd.scrollTop=0}
async function answer(i){v.pause();await ready;const a=i.a();box.classList.remove('home');$('.st').hidden=true;$('.hd').hidden=false;$('.bk').style.visibility='';$('h2').textContent=i.q;
const o=a.p.map(t=>E('p',t));if(a.o){const l=E('ol');a.o.forEach(t=>l.append(E('li',t)));o.push(l)}if(a.w)o.push(E('p',a.w,'w'));
(a.b||[]).filter(Boolean).forEach(([t,h])=>{const g=E('a',t,'go');g.href=h;if(/^https/.test(h)){g.target='_blank';g.rel='noopener noreferrer'}o.push(g)});
bd.replaceChildren(...o);bd.scrollTop=0;$('h2').focus({preventScroll:true})}
function open(){tip.hidden=dock.hidden=true;box.hidden=false;face.setAttribute('aria-expanded','true');loop(false);home();$('.x').focus({preventScroll:true});
let first=true;try{first=!sessionStorage.getItem('ec_hello');sessionStorage.setItem('ec_hello','1')}catch(e){}if(first)speak()} // вітається раз за візит, далі кнопкою
function close(){v.pause();box.hidden=true;dock.hidden=false;face.setAttribute('aria-expanded','false');loop(true);face.focus({preventScroll:true})}
face.onclick=open;$('.x').onclick=close;$('.bk').onclick=()=>{home();bd.querySelector('.q').focus({preventScroll:true})};
$('.hide').onclick=()=>{close();loop(false);dock.hidden=true;tab.hidden=false;put('ec_helper','hidden');tab.focus({preventScroll:true})};
tab.onclick=()=>{tab.hidden=true;put('ec_helper','');open()};
root.addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden)close()});
if(get('ec_helper')){dock.hidden=true;tab.hidden=false}

// ---- репліка на відповідь у питаннях уроку й тесту ----
let tm,n=0;const say=t=>{if(dock.hidden)return;clearTimeout(tm);tip.textContent=t;tip.hidden=false;tm=setTimeout(()=>tip.hidden=true,4500)};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button[data-r]');if(!b||b.disabled||b.parentElement.dataset.lock)return;
setTimeout(()=>{const g=b.classList.contains('good');if(!g&&!b.classList.contains('bad'))return;const end=page==='lesson'&&g&&document.querySelector('#r.done');say(end?'Урок пройдено. Можна й каву.':(g?GOOD:BAD)[n++%3])})},true);
})();
