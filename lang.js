// Країна і мова курсу. Українська версія — основна, її тексти стоять прямо на сторінках.
// Переклади лежать у папках ru/ і tr/: ui.js — написи сторінок, lessons/ — уроки, images/ — схеми.
// open:1 — версію видно всім у списку мов. Без цього її відкриває лише посилання ?lang=ru або ?lang=tr.
var LANG=(()=>{
const ALL={uk:{n:'Україна · українська',open:1},ru:{n:'Россия · русский'},tr:{n:'Türkiye · Türkçe'}};
const Q=new URLSearchParams(location.search),mem=v=>{try{if(v)localStorage.setItem('ec_lang',v);return localStorage.getItem('ec_lang')}catch(e){return v}};
let l=Q.get('lang');
if(ALL[l])mem(l);else{l=mem();if(!ALL[l])l=(navigator.languages||[]).map(x=>x.slice(0,2)).find(x=>ALL[x]&&ALL[x].open)||'uk'}
const uk=l==='uk',B=uk?'':l+'/';document.documentElement.lang=l;
if(!uk){document.write('<script src="'+B+'ui.js"><\/script>');if(Q.get('lang')!==l){Q.set('lang',l);history.replaceState(null,'',location.pathname+'?'+Q+location.hash)}} // мова видна в адресі, тож посиланням можна поділитися
const D=()=>(!uk&&(typeof UI!=="undefined"&&UI))||{},one=s=>D()[s]||s;
// t`Урок ${n}` або t('Урок'): шукає переклад рядка «Урок {0}», а якщо його немає, лишає українською
const t=(s,...v)=>one(typeof s==='string'?s:s.reduce((a,x,i)=>a+'{'+(i-1)+'}'+x)).replace(/\{(\d)\}/g,(m,i)=>v[i]===undefined?m:v[i]);
// рівень із "only":"uk" у course.json є лише в українській версії
const own=j=>{if(j&&Array.isArray(j.levels))j.levels=j.levels.filter(x=>!x.only||x.only===l);return j};
const deep=o=>typeof o==='string'?one(o):Array.isArray(o)?o.map(deep):o&&typeof o==='object'?Object.fromEntries(Object.entries(o).map(([k,x])=>[k,deep(x)])):o;
return{id:l,uk,t,
// файл із завданнями: свій у папці мови (якщо названий у UI_FILES), інакше спільний із перекладеними написами
json:p=>!uk&&(typeof UI_FILES!=="undefined"?UI_FILES:[]).includes(p)?fetch(B+p).then(r=>r.json()).then(own):fetch(p).then(r=>r.json()).then(j=>uk?own(j):deep(own(j))),
// урок: спершу в папці мови; якщо там його ще немає — українською
text:async p=>{if(!uk){const r=await fetch(B+p);if(r.ok)return{t:await r.text(),own:true}}const r=await fetch(p);if(!r.ok)throw 0;return{t:await r.text(),own:uk}},
img:u=>uk||!/^images\//.test(u)?`src="${u}"`:`src="${B+u}" onerror="this.onerror=null;this.src='${u}'"`,
// перекладає готові написи на сторінці
page(){if(uk)return;document.title=document.title.split(' | ').map(one).join(' | ');
const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,n=>/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)?2:1);let n;while(n=w.nextNode()){const s=n.nodeValue,k=s.trim().replace(/\s+/g,' ');if(D()[k])n.nodeValue=s.match(/^\s*/)[0]+D()[k]+s.match(/\s*$/)[0]}
document.querySelectorAll('[title],[aria-label],[placeholder],[alt]').forEach(e=>['title','aria-label','placeholder','alt'].forEach(a=>{const s=e.getAttribute(a);if(s&&D()[s])e.setAttribute(a,D()[s])}))},
// список мов; поки відкрита лише українська, учні його не бачать. Хто вже відкривав ?lang=… або вибирав мову, бачить його завжди
pick(box){const L=Object.keys(ALL).filter(k=>ALL[k].open||!uk||mem());if(!box||L.length<2)return;
box.innerHTML='<select aria-label="'+t('Країна і мова')+'" style="font:inherit;font-size:14px;padding:5px 8px;border-radius:8px;border:1px solid var(--line);background:var(--card);color:var(--fg);max-width:100%">'+L.map(k=>`<option value="${k}" ${k===l?'selected':''}>${ALL[k].n}</option>`).join('')+'</select>';
box.firstChild.onchange=e=>{mem(e.target.value);const q=new URLSearchParams(location.search);e.target.value==='uk'?q.delete('lang'):q.set('lang',e.target.value);location.href=location.pathname+(q+''?'?'+q:'')+location.hash;if(!(q+'')&&location.hash)location.reload()}}}})();
