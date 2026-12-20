'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const E=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const norm=s=>String(s).toLocaleLowerCase('ru').replaceAll('ё','е').trim();
const clean=s=>String(s).replace(/\s+/g,' ').trim();
const count=(n,a,b,c)=>n+' '+(n%100>10&&n%100<20?c:n%10===1?a:n%10>=2&&n%10<=4?b:c);
const chapters=n=>count(n,'глава','главы','глав');
const roman=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV'];
const title=['Грамматика','Логика','Риторика','Арифметика','Геометрия','Музыка','Астрономия'];
const desc=['Устройство языка и смысл текста','Искусство рассуждать и доказывать','Мастерство убедительной речи','Свойства чисел и их отношения','Фигуры, построения и пропорции','Число, звучание и гармония','Движение светил и устройство неба'];
const intros=[
'Слово и вещь, которую оно называет, — как они связаны? Мы вслушаемся в ритм стиха, разберём связи слов в предложении и попробуем пересказать текст, не обронив ни одного условия, ни одного исключения.',
'С чего начинается доказательство? С вопроса. Мы научимся отыскивать посылки, проверять, следует ли из них вывод, строить контрпример и различать возможное и необходимое.',
'Вам предстоит говорить перед городским советом. Чего вы хотите добиться? Какие доводы приведёте? Ответьте на самое трудное возражение и приготовьтесь произнести свою речь без листа.',
'Перед нами горсть камешков. Сколькими способами можно разложить их на кучки? От этого простого занятия мы перейдём к делимости, отношениям и дробям, а затем к множествам, отображениям и условной вероятности.',
'Возьмём циркуль, карандаш и линейку. Проведём две пересекающиеся окружности. Вскоре мы узнаем знакомые дуги в очертаниях стрельчатой арки, разберём симметрию витража и научимся строить треугольники на сфере.',
'Можно ли услышать отношение двух длин? За ответом обратимся к монохорду. От звучания струны перейдём к интервалам, средневековым ладам и ритму. Увидим, какой рисунок даёт сложение колебаний.',
'Днём нам послужит тень, по которой мы определим высоту Солнца. Ночью — карта неба. Проследим за движением Луны и планет и сравним старинные модели неба с тем, что удаётся измерить сегодня.'
];
const paths={
 arrow:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',right:'m9 6 6 6-6 6',left:'m15 6-6 6 6 6',down:'m6 9 6 6 6-6',close:'m6 6 12 12M18 6 6 18',
 book:'M12 6c-3-2-7-2.5-10-1v14c3-1.5 7-1 10 1 3-2 7-2.5 10-1V5c-3-1.5-7-1-10 1Zm0 0v14',
 search:'M19 10.5a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM16.2 16.2 22 22',bookmark:'M6 3h12v18l-6-4-6 4V3Z',check:'m4 12 5 5L20 6',
 lock:'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4m-4 4v2',menu:'M3 6h18M3 12h18M3 18h18',list:'M8 5h13M8 12h13M8 19h13M3 5h.4M3 12h.4M3 19h.4',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',expand:'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',
 info:'M21.5 12A9.5 9.5 0 1 1 2.5 12a9.5 9.5 0 0 1 19 0ZM12 11v5m0-9v.35',clock:'M21.5 12A9.5 9.5 0 1 1 2.5 12a9.5 9.5 0 0 1 19 0ZM12 6v6l4 2',
 out:'M14 4h6v6m0-6L9 15M11 5H4v15h15v-7',play:'M7 4v16l13-8z',redo:'M4 4v6h6M4 10a8.5 8.5 0 1 1 .5 6',
 download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',pen:'m4 15 12-12 5 5L9 20l-6 1zM14 5l5 5'
};
function icon(n,size=20,cls=''){return '<svg class="ico '+cls+'" aria-hidden="true" viewBox="0 0 24 24" width="'+size+'" height="'+size+'" fill="'+(cls==='filled'?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>'}
function btnIcon(name,act,label,ext='',cls=''){return '<button class="icon-btn '+cls+'" type="button" data-act="'+act+'" aria-label="'+E(label)+'" title="'+E(label)+'" '+ext+'>'+icon(name,21)+'</button>'}
const fleur='<svg viewBox="0 0 32 32" width="23" height="23" aria-hidden="true" class="fleur"><path fill="currentColor" d="M16 1c-1 5-6 7-5 12 .4 2.8 3.4 4.7 3.8 8H13C11.3 9.6-.2 11 2.2 18.4c.7 2.1 2.4 3.7 5.2 3.4-3.1-4.6 1-6.4 3.8-.8h-.7v2H14c-.7 2.3-2 3.3-4 3.5 2.4 1.3 4.2 0 5.2-1.1-.3 1.9-.2 3.6.8 5.6 1-2 1.1-3.7.8-5.6 1 1.1 2.8 2.4 5.2 1.1-2-.2-3.3-1.2-4-3.5h3.5v-2h-.7c2.8-5.6 6.9-3.8 3.8.8 2.8.3 4.5-1.3 5.2-3.4C32.2 11 20.7 9.6 19 21h-1.8c.4-3.3 3.4-5.2 3.8-8 1-5-4-7-5-12Z"/></svg>';
function art(i){return '<span class="art" role="img" aria-label="'+['Перо и чернильница','Весы','Геральдическая труба','Счёты','Циркуль','Арфа','Армиллярная сфера','Раскрытая книга'][i]+'" style="--x:'+(i%4*100/3)+'%;--y:'+(i>3?100:0)+'%"></span>'}
const nums=LESSONS.map(a=>a.length), total=nums.reduce((a,b)=>a+b,0);
const storageKey='scriptorium.school.1',blank=()=>({done:nums.map(()=>0),marks:[],last:'',sizes:1,notes:{},attempts:{}});
let S=blank(),localOk=true,storedRaw=null,storedState=blank(),replacePending=false;
const chapterKey=k=>typeof k==='string'&&/^[0-6]\/(?:0|[1-9]\d*)$/.test(k)&&!!LESSONS[k[0]]?.[k.slice(2)];
const markKey=k=>typeof k==='string'&&(k.startsWith('lesson/')&&chapterKey(k.slice(7))||/^term\/(?:0|[1-9]\d*)$/.test(k)&&!!TERMS[k.slice(5)]);
function validate(o,strict=true){
 const invalid=()=>{throw Error('Не удалось прочитать прогресс')};
 if(!o||!Array.isArray(o.done)||o.done.length!==nums.length)invalid();
 const v=blank();
 const check=ok=>{if(!ok&&strict)invalid();return ok};
 o.done.forEach((n,i)=>{if(check(Number.isInteger(n)&&n>=0&&n<=nums[i]))v.done[i]=n});
 if(o.marks!==undefined&&check(Array.isArray(o.marks)))v.marks=[...new Set(o.marks.filter(k=>check(markKey(k))))];
 if(o.last!==undefined&&check(o.last===''||chapterKey(o.last)))v.last=o.last;
 if(o.sizes!==undefined&&check([.9,1,1.12,1.24].includes(o.sizes)))v.sizes=o.sizes;
 for(const key of ['notes','attempts']){
  const data=o[key];if(data===undefined||!check(data!==null&&typeof data==='object'&&!Array.isArray(data)))continue;
  for(const [k,x] of Object.entries(data)){
   if(!check(chapterKey(k)))continue;
   if(key==='notes'){
    if(check(typeof x==='string'&&x.length<=30000)&&x.trim())v.notes[k]=x;
   }else if(check(Number.isSafeInteger(x)&&x>=0&&x<Number.MAX_SAFE_INTEGER))v.attempts[k]=x;
  }
 }
 return v;
}
function remember(raw,state){
 storedRaw=raw;storedState=JSON.parse(JSON.stringify(state));
}
try{
 const raw=localStorage.getItem(storageKey);
 if(raw!==null){storedRaw=raw;S=validate(JSON.parse(raw),false);remember(raw,S)}
}catch{localOk=false}
// Накладываем только правки этой вкладки на последнее сохранение.
function mergeChanges(base,local,remote){
 for(let i=0;i<nums.length;i++)if(local.done[i]!==base.done[i])remote.done[i]=Math.max(local.done[i],remote.done[i]);
 for(const k of ['sizes','last'])if(local[k]!==base[k])remote[k]=local[k];
 for(const key of ['notes','attempts']){
  for(const k of new Set([...Object.keys(base[key]),...Object.keys(local[key])])){
   const x=local[key][k];if(x===base[key][k])continue;
   if(x===undefined)delete remote[key][k];
   else if(key==='attempts')remote[key][k]=Math.min(Number.MAX_SAFE_INTEGER-1,(remote[key][k]||0)+Math.max(0,x-(base[key][k]||0)));
   else remote[key][k]=x;
  }
 }
 const prev=new Set(base.marks),now=new Set(local.marks);
 remote.marks=[...new Set([...local.marks.filter(x=>!prev.has(x)),...remote.marks.filter(x=>!prev.has(x)||now.has(x))])];
 return remote;
}
function pullChanges(raw){
 if(raw===storedRaw||replacePending)return false;
 const remote=raw===null?blank():validate(JSON.parse(raw),false);
 const baseline=storedState;
 remember(raw,remote);S=mergeChanges(baseline,S,remote);
 return true;
}
function noteStatus(){
 const box=$('#notes textarea');
 if(!box)return;
 const written=!!S.notes[box.dataset.note]?.trim();
 $('#notes summary span').textContent='Мои заметки'+(written?(localOk?' · сохранены':' · не сохранены'):'');
 $('#notes small').textContent=localOk?'Сохраняются в этом браузере автоматически':'Запись в браузере недоступна. Сохраните заметки в файл через «Мой прогресс».';
}
function save(replace=false){
 const previous=localOk;
 if(replace)replacePending=true;
 try{
  if(!replacePending&&pullChanges(localStorage.getItem(storageKey)))queueMicrotask(refreshStudy);
  const raw=JSON.stringify(S);localStorage.setItem(storageKey,raw);
  storedRaw=raw;storedState=JSON.parse(raw);localOk=true;replacePending=false;
 }catch{localOk=false}
 if(previous!==localOk){
  foot();if(!localOk)toast('Не удалось записать изменения в браузере. Сохраните их в файл через «Мой прогресс».');
 }
 noteStatus();
 return localOk;
}
window.addEventListener('storage',e=>{
 if(e.key!==storageKey&&e.key!==null)return;
 try{if(pullChanges(localStorage.getItem(storageKey)))refreshStudy()}catch{localOk=false;foot();noteStatus()}
});
let toTimer;
function toast(s){let el=$('#toast');el.textContent=s;el.classList.add('active');clearTimeout(toTimer);toTimer=setTimeout(()=>el.classList.remove('active'),2800)}
const nDone=()=>S.done.reduce((a,b)=>a+b,0);
function bar(n,z){return '<span class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+z+'" aria-valuenow="'+n+'"><i style="width:'+n/z*100+'%"></i></span>'}
function ring(){return '<span class="ring" style="--progress:'+nDone()/total*360+'deg" aria-hidden="true"></span>'}
function route(){return (location.hash.replace(/^#\/?/,'')||'home').split('/')}
function go(h){if(location.hash==='#'+h)render();else location.hash=h}
const schoolName='Школа Святой Женевьевы';
function schoolBrand(){
 return '<a href="#home" class="brand" aria-label="'+schoolName+'"><img src="assets/rose.svg" alt=""><span class="brand-name">Школа Святой <span>Женевьевы</span></span></a>'
}
function header(){
 const r=route()[0],active=({subject:'home',lesson:'home'})[r]||r;
 let nav=[['home','Обучение'],['practice','Практикум'],['dictionary','Словарь'],['saved','Закладки']];
 $('#header').innerHTML='<div class="wrap top">'+schoolBrand()+'<nav id="nav" aria-label="Разделы сайта">'+nav.map(([h,t])=>'<a '+(active===h?'aria-current="page"':'')+' href="#'+h+'">'+t+'</a>').join('')+'</nav><div class="tools">'+btnIcon('search','search','Поиск по сайту (Ctrl + K)')+'<span class="vline"></span><button type="button" data-act="progress" class="myprog" aria-label="Мой прогресс, пройдено '+nDone()+' из '+total+'">'+ring()+'<span>Мой прогресс</span></button>'+btnIcon('menu','menu','Открыть меню','aria-controls="nav" aria-expanded="false"','mobile')+'</div></div>';
}
function foot(){
 $('#foot').innerHTML='<div class="wrap footrow">'+schoolBrand()+'<div class="footlinks"><button data-act="about">О курсе</button><a href="#practice">Практикум</a><button data-act="progress">Мой прогресс</button></div><span class="small">'+(localOk?'Прогресс хранится в этом браузере':'Сохранение отключено. Выгрузите прогресс в файл.')+'</span></div>';
}
const dlg=()=>$('#higher').open?$('#higher'):$('#modal');
function show(title,html,cls=''){
 const d=$('#modal').open?$('#higher'):$('#modal');
 d.className=cls;d.innerHTML='<div class="dlghead"><h2 id="'+d.id+'-title">'+E(title)+'</h2>'+btnIcon('close','close','Закрыть')+'</div><div class="dlgbody">'+html+'</div>';if(!d.open)d.showModal();else d.querySelector('[data-act=close]').focus({preventScroll:true});d.scrollTop=0;
}
function closeAll(){for(const d of [$('#higher'),$('#modal')])if(d.open)d.close()}
for(const d of [$('#higher'),$('#modal')])d.addEventListener('click',e=>{if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
function resume(){
 let [i,j]=S.last.split('/').map(Number);
 if(S.last&&LESSONS[i]?.[j]&&S.done[i]<nums[i])return i+'/'+S.done[i];
 i=S.done.findIndex((v,k)=>v<nums[k]);return i<0?'0/0':i+'/'+S.done[i]
}
function home(){
 const current=resume(),[a,b]=current.split('/').map(Number);
 return '<div class="wrap"><section class="hero"><div class="hero-text"><div class="eyebrow ornament">Тривиум и квадривиум</div><h1>Семь свободных<br>искусств</h1><p>Как из слова вырастает речь, а из числа — созвучие? Пройдём семь наук средневековой школы, от грамматики до астрономии.</p><div class="row heroacts"><a class="primary" href="#lesson/'+current+'">'+(nDone()===total?'Повторить курс':S.last||nDone()?'Продолжить обучение':'Начать обучение')+icon('arrow',21)+'</a><button class="aboutlink" data-act="about">'+icon('book',19)+'О курсе</button></div>'+(S.last&&nDone()!==total?'<a class="resume-hint" href="#lesson/'+current+'">'+title[a]+' · '+E(LESSONS[a][b].title)+'</a>':'')+'</div><div class="hero-ill"><img src="assets/genevieve.png" width="1536" height="1024" fetchpriority="high" alt="Наставник с раскрытой книгой ведёт занятие под сводами галереи. Вокруг него собрались ученики."></div></section><div class="ornrule">'+fleur+'</div>'+group(0,3,'Тривиум','Искусства слова')+group(3,7,'Квадривиум','Искусства числа')+
 '<section class="resources"><a href="#practice/all/lab">'+icon('play',26)+'<span><strong>Опыты</strong><small>28 интерактивных занятий</small></span>'+icon('arrow')+'</a><a href="#practice/all/task">'+icon('pen',26)+'<span><strong>Задачи</strong><small>Разборы по семи предметам</small></span>'+icon('arrow')+'</a><a href="#dictionary">'+icon('book',26)+'<span><strong>Словарь</strong><small>'+count(TERMS.length,'термин','термина','терминов')+'</small></span>'+icon('arrow')+'</a></section></div>';
}
function group(start,end,name,sub){
 let done=S.done.slice(start,end).reduce((a,b)=>a+b),num=nums.slice(start,end).reduce((a,b)=>a+b);
 return '<section class="block"><div class="group-title"><h2>'+name+'</h2><b class="gem"></b><span>'+sub+'</span><small>'+done+' из '+num+' глав</small></div><div class="cards '+(start?'four':'')+'">'+title.slice(start,end).map((n,k)=>{
 let i=k+start;
 return '<a class="course" href="#subject/'+i+'"><div class="cardbody"><div class="card-meta"><span>'+roman[i]+'</span><i></i>'+chapters(nums[i])+'</div><h3>'+n+'</h3><p>'+desc[i]+'</p></div>'+art(i)+'<div class="cardbase">'+(S.done[i]?'<small>'+S.done[i]+' из '+nums[i]+'</small>'+bar(S.done[i],nums[i]):'<span class="nextline"></span>')+icon(S.done[i]===nums[i]?'check':'arrow',22)+'</div></a>'}).join('')+'</div></section>';
}
function crumb(items=[]){return '<nav class="crumb" aria-label="Навигация"><a href="#home">Обучение</a>'+items.map(([l,u])=>icon('right',14)+(u?'<a href="#'+u+'">'+E(l)+'</a>':'<span>'+E(l)+'</span>')).join('')+'</nav>'}
function outline(i,j=-1){
 return '<div class="outline">'+LESSONS[i].map((c,k)=>{
 let pass=k<S.done[i],locked=k>S.done[i],cls=locked?'locked':pass?'passed':'current';
 return '<a class="olrow '+cls+(j===k?' here':'')+'" href="#lesson/'+i+'/'+k+'" '+(j===k?'aria-current="step"':'')+(locked?' data-act="locked" data-which="'+i+'" aria-label="'+E(c.title)+'. Сначала сдайте тест предыдущей главы"':'')+'><span class="ord">'+(pass?icon('check',17):String(k+1).padStart(2,'0'))+'</span><span>'+E(c.title)+'</span>'+(locked?icon('lock',17):j===k?'<i class="gem"></i>':icon('right',17))+'</a>';
 }).join('')+'</div>';
}
function subject(i){
 return '<div class="wrap inner">'+crumb([[title[i]]])+'<div class="subject-top"><div><div class="eyebrow">'+(i<3?'Тривиум':'Квадривиум')+' &nbsp; · &nbsp; '+roman[i]+'</div><h1>'+title[i]+'</h1><p class="lede">'+intros[i]+'</p><div class="row"><a class="primary" href="#lesson/'+i+'/'+(S.done[i]%nums[i])+'">'+(S.done[i]===nums[i]?'Повторить':S.done[i]?'Продолжить':'Начать изучение')+icon('arrow')+'</a><span class="small">'+S.done[i]+' из '+nums[i]+' глав пройдено</span></div></div>'+art(i)+'</div><div class="subject-grid"><section><h2>Главы</h2>'+outline(i)+'</section><aside class="paper"><h3>Как проходить курс</h3><p>Читая главу, заглядывайте в словарь по выделенным словам. Рассмотрите рисунок. Попробуйте решить задачу и сверьтесь с разбором.</p><p>Следующая глава откроется после трёх верных ответов. Число попыток не ограничено.</p><a class="textlink" href="#dictionary/'+i+'">Словарь предмета '+icon('arrow',17)+'</a><br><a class="textlink" href="#practice/'+i+'">Задачи и опыты '+icon('arrow',17)+'</a></aside></div></div>';
}
const wordRE=/[a-zа-яё][a-zа-яё\u0301]*/giu;
function linkTerms(t,seen=new Set(),subject=-1){
 const tok=[...t.matchAll(wordRE)];let out='',at=0;
 for(let i=0;i<tok.length;i++){
  for(let j=Math.min(tok.length-1,i+3);j>=i;j--){
   let last=tok[j].index+tok[j][0].length,orig=t.slice(tok[i].index,last),key=norm(orig).replace(/\u0301/g,'');
   if(!Object.hasOwn(FORMS,key))continue;
   let id=FORMS[key];
   if(subject===6&&key.startsWith('гномон'))id=FORMS['гномон солнечных часов'];
   if(!TERMS[id])continue;
   let meaning=TERMS[id][0];
   if(meaning==='Знак'&&key==='знаком'&&/^\s+(по|с|вам|нам|уже)(?![а-яё])/iu.test(t.slice(last)))break;
const after=t.slice(last).trimStart(),before=t.slice(0,tok[i].index);
   if(meaning==='Частное'&&(subject<3||/^случа|^поняти|^сужден|^утвержден|^пример|^вопрос|^вывод|^решени|^свойств/iu.test(after)))break;
   if(meaning==='Смычка'&&subject!==0)break;
   if(meaning==='Размах'&&subject!==2)break;
   if(meaning==='Связка'&&subject!==0)break;
   if(meaning==='Малый круг'&&(subject===1||subject===6&&t.includes('планет')))break;
   if(meaning==='Перенос'&&subject===1)break;
   if(meaning==='Темп'&&[3,6].includes(subject))break;
   if(meaning==='Интервал'&&subject===3&&!/музыкальн|звук|октав|высот/iu.test(t))break;
   if(meaning==='Период'&&subject===3&&/запис|дроб|запят|цифр|10x/iu.test(t))id=FORMS['периодическая дробь'];
   if(meaning==='Частота'&&[1,3].includes(subject)&&/ошибок|предложен|совпаден|обнаружения|единственность|появления/iu.test(t))id=FORMS['частота события'];
   if(meaning==='Вершина'&&subject===0){if(/звучности|треугольник/iu.test(t))break;id=FORMS['вершина словосочетания']}
   if(meaning==='Вершина'&&subject===5&&!/треугольн|многоугольн|угла/iu.test(t))break;
   if(meaning==='Вершина'&&subject===6&&!/треугольн|многоугольн|угла|многогран|площад/iu.test(t))break;
   if(meaning==='Дополнение'&&subject===3&&/переходе к дополнениям/iu.test(t))id=FORMS['дополнение множества'];
   else if(meaning==='Дополнение'&&subject===1&&/класс|области/iu.test(t))id=FORMS['дополнение класса'];
   else if(meaning==='Дополнение'&&subject!==0&&!(subject===2&&/глагол/iu.test(t)))break;
   if(meaning==='Род'&&/подобного $|в таком $|одного $/iu.test(before))break;
   // Одинаковые слова в разных предметах могут обозначать разные понятия.
   if(meaning==='Корень'&&[3,4].includes(subject)){
    if(/стебл|кончик|листв|растени/iu.test(t))break;
    if(/многочлен|полином/iu.test(after.slice(0,52))||/рациональный $/iu.test(before)&&/многочлен/iu.test(t))id=FORMS['корень многочлена'];
    else if(/уравнени/iu.test(after.slice(0,22)))id=FORMS['корень уравнения'];
    else if(/кубическ/iu.test(before.slice(-16)))break;
    else if(subject===4||/квадратн/iu.test(t)&&/√/u.test(t))id=FORMS['квадратный корень'];
    else id=FORMS['корень уравнения'];
   }
   if(meaning==='Тождество'&&[0,1,2].includes(subject)){id=FORMS['тождество предметов'];meaning=TERMS[id][0]}
   if(meaning==='Точка'&&/^зрения/iu.test(after))break;
   if(meaning==='Знак'&&key==='знаком'&&/(?:должен быть|уже|был|хорошо|давно) $/iu.test(before))break;
   if(meaning==='Знак'&&subject===3){
    if(/^коэффициента|^перед нею/iu.test(after)||/с уч[её]том $|разные $|меняющей $/iu.test(before)||/провер(ить|ьте) знаки/iu.test(t))id=FORMS['знак числа'];
    else if(/запасными $|десятичные $/iu.test(before)||/знаки условной точной модели/iu.test(t))break;
   }
   if(meaning==='Чередование'&&subject!==0)break;
   if(meaning==='Взаимность'&&subject===0)break;
   if(meaning==='Поворот'&&/интересный $/iu.test(before))break;
   if(meaning==='Проекция'&&subject===4&&/^катета/iu.test(after))id=FORMS['проекция отрезка'];
   if(meaning==='Период'&&subject===4&&/узор|орнамент|мозаик/iu.test(t))break;
   if(meaning==='Род'&&subject===0)id=FORMS['грамматический род'];
   if(meaning==='Род'&&/(?:такого|того же) $/iu.test(before))break;
   if(meaning==='Уступка'&&subject===0)break;
   if(meaning==='Перенос'&&subject===4&&(/^(раствора|того же раскрытия|уже выбранной|в материал|членов|единичной фигуры)/iu.test(after)||/для точного $/iu.test(before)))break;
   if(meaning==='Заключение'){
    if(/^в заключение /iu.test(t)||/^запишите /iu.test(after)||/переда(?:ч[ауиеы]|л).*$/iu.test(before.slice(-29)))break;
    if(subject===5&&/распева|силой заключения/iu.test(t))id=FORMS['каденция'];
   }
   if(meaning==='Звезда'){
    if(/(?:утренн|вечерн)[а-яё]+ $/iu.test(before)&&/венер|утренн.+вечерн/iu.test(t))break;
    if(/(?:восьми|десяти)конечн[а-яё]+ $/iu.test(before))id=FORMS['звездчатый многоугольник'];
    else if(subject===4){
    if(/небесн|суточн|светил|планет/iu.test(t))id=FORMS['звезда'];
    else if(/десятью вершин|десятиконечн/iu.test(t))id=FORMS['звездчатый многоугольник'];
    else id=FORMS['пентаграмма'];
    }
   }
   if(meaning==='Дуга'&&subject===5&&/лига|нотами одной высоты|ноты одной высоты|над последовательнос/iu.test(t))break;
   if(meaning==='Множество'&&/^(разных|деталей|явлений|малых знаков|быстро меняющихся|последующих отражений|станций|других предложений|регулярно расположенных|листьев)/iu.test(after))break;
   if(meaning==='Вершина'&&subject===3&&/впадин|график/iu.test(t))break;
   const biologicalCell=meaning==='Клетка'&&/кровь|тканей|движени[ея] клетки|форма клетки|изображение клетки|вместе с клеткой|рисунок клетки/iu.test(t);
   const sense=({
    0:{'Функция':'Синтаксическая функция','Перенос':'Стихотворный перенос'},
    2:{'Часть речи':'Части речи оратора','Заключение':/(?:возражения? и заключение|заключение возвращает|возражение и заключение)/iu.test(t)?'Заключение речи':'Заключение'},
    3:{'Аргумент':'Аргумент функции'},
    5:{'Ритм':'Музыкальный ритм','Метр':'Музыкальный метр'}
   })[subject]?.[meaning];
   if(sense){id=FORMS[norm(sense)];meaning=sense}
   if(subject===3&&meaning==='Знак'&&t.includes('меняющей знак'))id=FORMS['знак числа'];
   if((meaning==='Перенос'&&subject===2)||(meaning==='Поворот'&&subject===2)||(meaning==='Множество'&&t.includes('множество явлений'))||(meaning==='Знак'&&t.includes('числом знаков'))||(meaning==='Вершина'&&t.includes('графика с вершиной'))||(meaning==='Масштаб'&&t.includes('масштаб последствий')))break;
   if((meaning==='Предел'&&subject!==3&&!(subject===4&&t.includes('отношения сходятся')))||(meaning==='Определение'&&subject!==1)||(meaning==='Согласование'&&subject!==0)||(meaning==='Управление'&&subject!==0)||(meaning==='Большой круг'&&subject===1)||(meaning==='Поворот'&&subject===0)||(meaning==='Перенос'&&[3,5].includes(subject))||(meaning==='Период'&&subject===2)||(meaning==='Склонение'&&subject===0)||(meaning==='Корень'&&subject===5)||(meaning==='Знак'&&subject===6)||(meaning==='Параллельные прямые'&&key==='параллели'&&t.includes('экватора'))||(meaning==='Секущая'&&t.includes('плоскости'))||(meaning==='Интервал'&&key==='интервалу'&&t.includes('секунду')))break;
   if((meaning==='Диагональ'&&subject===1)||(meaning==='Клетка'&&[0,1,3,4,5].includes(subject)&&!biologicalCell)||(meaning==='Склонение'&&subject===0)||(meaning==='Метр'&&subject>2)||(meaning==='Кратное'&&key==='кратной'&&subject===0)||(meaning==='Частота'&&subject===2)||(meaning==='Матрица'&&subject===6)||(meaning==='Проекция'&&subject===6)||(meaning==='Период'&&subject===6)||(meaning==='Категория'&&subject!==3)||(meaning==='Термин'&&subject!==1&&subject!==0))break;
   if(subject===0&&meaning==='Перенос'&&t.includes('смысл'))break;
   if(meaning==='Точка'&&(![3,4,6].includes(subject)||/точк[иаеу] (зрения|отсч[её]та)/i.test(t)))break;
   if(meaning==='Частота'&&subject===2&&t.includes('исходная'))break;
   if(meaning==='Символ'&&subject>2&&t.includes('символов'))break;
   if(meaning==='Обращение'&&subject!==0)break;
   if((meaning==='Окончание'||meaning==='Предлог'||meaning==='Союз')&&subject>0)break;
   if(meaning==='Возможность'&&subject!==1||meaning==='Необходимость'&&subject!==1)break;
   if(meaning==='Возможность'&&subject===1&&/возможност.{0,3} (пройти|исключения|проверить)/i.test(t))break;
   if(meaning==='Знак'&&/водяной знак|знаки длительности/i.test(t))break;
   if(meaning==='Ось симметрии'&&subject===6&&t.includes('земн'))break;
   if(meaning==='Тоническое трезвучие'&&subject!==5)break;
   if(meaning==='Предел'&&subject===4&&t.includes('отношения сходятся')){id=FORMS['предел'];meaning='Предел последовательности'}
   if(meaning==='Точка'&&subject===6&&t.includes('точками отсчёта'))break;
   if((meaning==='Логика'&&key==='логик')||(meaning==='Знак'&&key==='знаком'&&/\b(?:ей|ему|нам) знаком/iu.test(t))||(meaning==='Сочинение'&&subject>0)||(meaning==='Дуга'&&subject===0)||(meaning==='Окончание'&&/срок окончания|к окончанию|после окончания/.test(t)))break;
   if(meaning==='Звезда'&&subject===0)break;
   if(meaning==='Звезда'&&subject===2)break;
   if(meaning==='Ключ'&&subject===0&&key!=='ключевое слово')break;
   if(meaning==='Период'&&subject===0)break;
   if(meaning==='Мембрана'&&subject!==5&&/клет[ок]/i.test(t))break;
   if(meaning==='Суждение'&&key==='суждениях'&&t.includes('оценочных'))break;
   if(meaning==='Тонический стих'&&key.startsWith('тоническ')&&t.slice(Math.max(0,tok[i].index-8),tok[i].index).endsWith('-'))break;
   if(meaning==='Дуга'&&subject===5&&t.includes('мелоди'))break;
   if(meaning==='Канон'&&subject===4)break;
   if(meaning==='Интервал'&&[0,1,2,4,6].includes(subject)&&!t.includes('музыкальн'))break;
   if(meaning==='Звёздная величина'&&subject===3)break;
   if(meaning==='Энергия'&&subject===2)break;
   if(meaning==='Перенос'&&subject===6)break; if(meaning==='Канон'&&subject===5)id=FORMS['канон в музыке']; if(meaning==='Окончание'&&subject===0&&/рифм|строк/.test(t))break;
   if(meaning==='Композиция'&&subject===2)id=FORMS['композиция речи'];
   if((key==='род'||key==='рода'||key==='роду')&&subject===2)break;
   if(!TERMS[id])break;
   if(seen.has(id)){i=j;break}
   out+=E(t.slice(at,tok[i].index))+'<button type="button" class="term" data-act="term" data-id="'+id+'">'+E(orig)+'</button>';seen.add(id);at=last;i=j;break;
  }
 }
 return out+E(t.slice(at))
}
function markBtn(key,iconOnly=false){
 let marked=S.marks.includes(key),label=marked?'Удалить из закладок':'Добавить в закладки';
 return '<button type="button" class="mark '+(iconOnly?'icon-btn':'subtle')+(marked?' marked':'')+'" data-act="mark" data-key="'+E(key)+'" aria-pressed="'+marked+'" title="'+label+'" aria-label="'+label+'">'+icon('bookmark',20,marked?'filled':'')+(iconOnly?'':marked?'В закладках':'В закладки')+'</button>'
}
function term(i){
 const t=TERMS[i];if(!t)return;
 const ref=termLessons[i],exact=Array.isArray(ref),lessons=exact?ref:[ref];
 const links=lessons.map(path=>{
  const [s,j]=path.split('/'),c=LESSONS[s][j];
  return '<a class="result" href="#lesson/'+path+'"'+gateAttrs(s,j)+'><span><strong>'+E(c.title)+'</strong><small>'+title[s]+' · Глава '+(+j+1)+'</small></span>'+icon(+j>S.done[s]?'lock':'right',17)+'</a>';
 }).join('');
 show(t[0],'<div class="eyebrow">'+title[t[2]]+'</div><p class="prose">'+linkTerms(t[1],new Set([i]),t[2])+'</p><div class="row">'+markBtn('term/'+i)+'<a class="textlink" href="#dictionary/'+t[2]+'">Словарь '+icon('right',16)+'</a></div><div class="related"><h4>'+(exact?'В курсе':'По теме')+'</h4>'+links+'</div>','definition')
}
const encyclo=['Grammar','Logic','Rhetoric','Arithmetic','Geometry','Music','Astronomy'];
const wiki='https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/';
const nasa={5:['Фазы Луны','moon/moon-phases/'],7:['Орбиты и законы Кеплера','solar-system/orbits-and-keplers-laws/'],8:['Звёзды','universe/stars/'],9:['Вселенная','universe/overview/']};
const extLink=(u,n)=>'<a class="extlink" href="'+u+'" target="_blank" rel="noopener noreferrer">'+E(n)+icon('out',15)+'</a>';
function listeningLabels(lesson){
 return [
  ['Ровные тоны','Две высоты'],
  ['По очереди','Вместе'],
  ['С кварты','С квинты','Две середины'],
  ['Простой тон','С гармониками','Перекличка'],
  ['Четыре квинты','Терция 5/4','Два верхних тона'],
  ['Тесный шаг в середине','Тесный шаг в конце'],
  ['Остановка на ля','Остановка на фа'],
  ['Сразу после счёта','Через круг тишины'],
  ['Вопрос и ответ','Обратный порядок'],
  ['Точный унисон','С биениями'],
  ['Верхний голос','Нижний голос','Вместе'],
  ['Без отражений','С отражениями']
 ][lesson]
}
function listeningBox(j){
 const labels=listeningLabels(j);
 return '<div class="listen" role="group" aria-label="Звуковые примеры к репетиции"><div class="listenbar">'+labels.map((t,k)=>'<button type="button" class="subtle" data-act="audition" data-id="'+k+'" aria-pressed="false">'+icon('play',14)+E(t)+'</button>').join('')+'<button type="button" data-act="quiet" class="textlink">Стоп</button></div><div class="soundnote" aria-live="polite">Звуковые примеры · выберите запись</div></div>'
}
function rehearsalScore(j,k){
 let events=[];
 const note=(at,hz,len,rich=0,amp=.065)=>events.push([at,hz,len,rich,amp]);
 const seq=(notes,step=.6,length=.5,rich=0)=>notes.forEach((hz,p)=>note(p*step,hz,length,rich));
 const [D,E1,F,G,A,C]=[288,324,1024/3,384,432,256];
 const phrase=(at,open,lower=false)=>{
  let pos=at;
  [D,F,E1,open?E1:D].forEach((f,i)=>{
   const length=i===0||i===3?.8:.4;
   note(pos,lower?f/2:f,length-.035,lower?1:0,lower?.055:.067);
   pos+=length
  })
 };
 if(j===0)seq(k?[200,300,200,300]:[200,200,200,200],.6,.3);
 if(j===1){note(0,165,1.25);note(k?0:1.42,330,1.25)}
 if(j===2)seq([[165,220,330],[165,247.5,330],[220,247.5]][k],.87,.76);
 if(j===3){
  if(k===2)[1,0,0,1].forEach((h,i)=>note(.84*i,220,.71,h));
  else note(0,220,1.85,k)
 }
 if(j===4){note(0,k===2?324:256,2.8);note(0,k===0?324:320,2.8)}
 if(j===5){let f=k?364.5:F;seq([D,E1,f,G,f,E1,D],.52,.48)}
 if(j===6)seq(k?[D,F,F,E1,D,C,E1,D]:[D,F,A,A,G,F,E1,D],.49,.46);
 if(j===7){
  for(let i=0;i<6;i++)note(i*.4,i%3===0?740:370,.105,0,.045);
  phrase(k?4.8:2.4,false)
 }
 if(j===8){phrase(0,k===0);phrase(2.4,k!==0)}
 if(j===9){note(0,D,3.8);note(0,k?290:D,3.8)}
 if(j>=10){
  if(j===11||k!==1){phrase(0,true);phrase(2.4,false)}
  if(j===11||k!==0){phrase(1.2,true,true);phrase(3.6,false,true)}
  if(j===11&&k)for(const [t,f,d,r,g] of events.slice()){
   for(const [delay,v] of [[.115,.41],[.21,.27],[.34,.16],[.47,.09],[.57,.055]])note(t+delay,f,d,r,g*v)
  }
 }
 return events
}
function listenToPractice(j,k,button){
 const pane=button.closest('.listen'),notice=pane.querySelector('.soundnote'),name=listeningLabels(j)[k];
 return playExample(button,notice,track=>{
 const score=rehearsalScore(j,k),duration=Math.max(...score.map(([s,h,d])=>s+d)),rate=ac.sampleRate;
 const clip=ac.createBuffer(1,Math.ceil(duration*rate)+1,rate),signal=clip.getChannelData(0);
 for(const [at,f,len,rich,level] of score){
  const p=Math.round(at*rate),w=Math.PI*2*f/rate,n=Math.round(len*rate);
  for(let z=0;z<n;z++){
   const q=z*w,env=Math.min(1,z/(rate*.018),(n-z)/(rate*.038));
   signal[p+z]+=level*env*(rich?.86*(Math.sin(q)+.49*Math.sin(2*q)+.31*Math.sin(3*q)):Math.sin(q))
  }
 }
 const player=ac.createBufferSource();player.buffer=clip;player.connect(ac.destination);
 track(player);player.start();
 return 'Звучит «'+name+'» · '+dec(duration,2)+' с';
 });
}

function lineFigure(key,n,last){
 const ink='#172c49',rust='#954938',gold='#a27938',navy='#224b74',faint='#ddd4bf';
 let items='',box='',cap='';
 function path(d,stroke=ink,fill='none',extra=''){items+='<path d="'+d+'" stroke="'+stroke+'" fill="'+fill+'" '+extra+'/>'}
 function dot(x,y,r=3,fill=ink,stroke=fill,w=1){items+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'}
 function note(x,y,s,t=ink,size=19){items+='<text x="'+x+'" y="'+y+'" fill="'+t+'" font-size="'+size+'" text-anchor="middle">'+s+'</text>'}
 function vertex(x,y,k,u,v){dot(x,y,2.6);note(x+u,y+v,k)}
 const dash='stroke-dasharray="5 4"',degree=Math.PI/180;
 function polar(r,a){return [r*Math.sin(a*degree),-r*Math.cos(a*degree)]}
 function loop(r,angles,stroke,fill='none',extra=''){path('M'+angles.map(a=>polar(r,a).join(',')).join('L')+'Z',stroke,fill,extra)}
 if(key==='405'&&n===1){
  box='-132 -253 466 493';
  path('M0 0H200V200H0Z',ink,'#f9f1dc');
  path('M0 0H72V200H0Z',gold,'#f0d9b4');
  path('M0 0L-96 -72L-24 -168L72 -96Z',gold,'#f0d9b4');
  path('M72 -96L168 -224L296 -128L200 0Z',ink,'#f9f1dc');
  path('M0 0L72 -96L200 0Z');path('M72 -96V200',gold,'none',dash);
  path('M-96 -72L0 0H200Z',rust,'#97413218');path('M0 0V200L72 -96Z',navy,'#224b7418');
  for(const v of [[0,0,'A',-16,14],[200,0,'B',15,15],[72,-96,'C',-3,-13],[0,200,'D',-12,20],[200,200,'E',13,20],[-96,-72,'F',-15,-4],[72,0,'H',15,22]])vertex(...v);
  cap='Доказательство Евклида. У треугольников FAB и CAD равны две стороны и угол между ними. Охрой выделены квадрат на AC и равновеликий ему прямоугольник.';
 }else if(key==='406'&&n===1){
  box='-38 -26 416 293';
  path('M100 0L0 230H340Z');path('M60 92H196',rust);path('M0 230L196 92H60L340 230',gold,'none',dash);
  path('M60 92H196L100 0Z',rust,'#f0d9b460');
  for(const v of [[100,0,'A',0,-9],[0,230,'B',-14,16],[340,230,'C',14,16],[60,92,'D',-16,4],[196,92,'E',18,3]])vertex(...v);
  cap='Прямая DE параллельна BC. Пунктирные отрезки нужны для сравнения двух треугольников с общим основанием DE.';
 }else if(key==='407'&&n===2){
  box='-192 -193 384 385';
  dot(0,0,150,'none',ink,1.5);
  loop(150,[0,72,144,216,288],gold,'#eddfc02f');
  path('M-150 0H150M0 -150V150',navy,'none',dash);
  const p=-150*(Math.sqrt(5)-1)/2;
  path('M0 -150L75 0L'+p+' 0Z',rust);
  path('M0 -150A167.705098 167.705098 0 0 0 '+p+' 0',gold,'none',dash);
  for(const v of [[-150,0,'L',-16,6],[150,0,'R',16,6],[0,-150,'T',0,-12],[0,0,'O',-10,23],[75,0,'M',1,23],[p,0,'P',-5,23]])vertex(...v);
  cap='Разметка пятиугольника. Пунктирная дуга с центром M переносит длину MT на диаметр. Хорда между соседними вершинами равна TP.';
 }else if(key==='408'&&n===3){
  box='-42 -219 359 266';
  path('M0 0H264M132 0V-198',navy,'none',dash);
  path('M0 0A214.5 214.5 0 0 1 132 -198A214.5 214.5 0 0 1 264 0',ink,'none','stroke-width="3"');
  path('M214.5 0L132 -198L49.5 0',gold);
  path('M0 0L132 -198',rust,'none',dash);
  for(const v of [[0,0,'A',0,23],[264,0,'B',0,23],[132,-198,'C',15,-2],[132,0,'M',0,23],[214.5,0,'O',0,23],[49.5,0,'O′',0,23]])vertex(...v);
  cap='У арки пролётом 12 и высотой 9 центр O левой дуги находится справа. Радиусы к вершине показаны охрой.';
 }else if(key[0]==='4'&&last&&[1,3,4,7,8,11,12].includes(+key.slice(1))){
  const step=+key.slice(1),arched=step===8||step===12;
  box=arched?'-211 -239 422 430':'-187 -184 374 371';
  if(arched)path('M-165 165V0A229.1667 229.1667 0 0 1 0 -220A229.1667 229.1667 0 0 1 165 0V165Z',ink,'#f5eddd','stroke-width="3"');
  dot(0,0,132,'#fffcf4',ink,2);
  if(step>=3)dot(0,0,79.2,'none',faint,1.2);
  for(let a=0;a<360;a+=60){
   let [x,y]=polar(132,a),[u,v]=polar(79.2,a),[lx,ly]=polar(150,a);
   path('M0 0L'+[x,y],faint,'none',dash);
   if(step>=3){
    let c=step<4?gold:(a%120?navy:rust);
    dot(u,v,39.6,step<4?'none':(c+'18'),c,1.8);
    if(step<=4||step===11)vertex(u,v,'abcdef'[a/60],10,-6);
   }
   if(step<=4){dot(x,y);note(lx,ly+6,'ABCDEF'[a/60])}
   if(step>=4)path('M'+polar(124,a+30)+'L'+polar(136,a+30),gold);
  }
  if(step>=7){dot(0,0,39.6,'#fffaf0',gold,1.8);loop(39.6,[0,144,288,72,216],gold,'#efe3c8')}
  else {dot(0,0);note(-13,-6,'O')}
  if(step===11)path('M-158 0H158M0 -158V158',navy,'none',dash);
  cap=step===1?'Контрольный обвод с шестью засечками. Начните в A и пройдите по обе стороны до D.':step===3?'Точки a–f расположены на одной окружности. Каждое гнездо касается двух соседних.':step===4?'Двенадцать направлений разметки, шесть гнёзд и три повторения пары цветов.':step===7?'Совместите верхний луч звезды с направлением к первому красному стеклу.':step===11?'Вид со стороны наблюдателя. Начало координат совпадает с центром звезды.':'Контрольный эскиз розы под стрельчатой аркой. Размеры даны по осевым линиям.';
 }
 if(!cap)return '';
 return '<figure class="construction"><svg role="img" aria-label="'+E(cap)+'" viewBox="'+box+'" xmlns="http://www.w3.org/2000/svg" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+items+'</svg><figcaption>'+E(cap)+'</figcaption></figure>'
}

function within(id,txt){
 return '<button class="jump" data-act="within" data-id="'+E(id)+'">'+E(txt)+icon('down',14)+'</button>'
}
function contentsBox(c,key){
 if(!c.coursework)return '';
 const [topic,parts]=c.coursework;
 const items=[['opening','Отправная точка'],['plate',c.main.length?'Работа с иллюстрацией':'Разбор по шагам'],...c.more.map(([h],n)=>['deep'+n,h]),...c.groups.map(([h],n)=>['fig'+n,h]),...parts.map(([h],n)=>['section'+n,h]),...(labNames[key]?[['lab',labNames[key]]]:[]),['practice','Самостоятельная работа'],...c.tasks.map((v,k)=>['task'+k,v.title]),['notes','Мои заметки'],['test','Тест по главе']];
 return '<details class="chapterlist" id="toc"><summary>'+icon('list',17)+'План главы<span>Чтение · '+c.readtime+' мин</span>'+icon('down',16)+'</summary><nav aria-label="План главы">'+items.map(([id,name])=>within(id,name)).join('')+'</nav></details>'
}
function expandedCourse(c,i,j){
 if(!c.coursework)return '';
 const [topic,parts]=c.coursework;
 const vocabulary='<div id="vocabulary" class="vocab"><span>Понятия занятия</span>'+c.studyTerms.map(id=>'<button class="term" type="button" data-act="term" data-id="'+id+'">'+E(TERMS[id][0])+'</button>').join('')+'</div>';
 let body=parts.map(([h,rows],n)=>{
  let used=new Set(),link=s=>linkTerms(s,used,i);
  let fig=i===5&&n===c.project?listeningBox(j):lineFigure(String(i)+String(j+1).padStart(2,'0'),n,n===parts.length-1);
  const audio=i===5&&n===c.project?fig:'';if(audio)fig='';
  let lines=rows.map(([kind,...values])=>{
   const [a,b]=values;
   if(kind==='exercise'){let drawing=fig;fig='';return drawing+'<div class="selftest"><p>'+link(a)+'</p><details><summary>Проверить рассуждение '+icon('down',16)+'</summary><p>'+linkTerms(b,new Set(),i)+'</p></details></div>'}
   if(kind==='quote')return '<blockquote class="extract">'+a.split('↵').map(k=>link(k)).join('<br>')+'</blockquote>';
   if(kind==='table')return '<div class="teachgrid" role="region" tabindex="0" aria-label="'+E(h)+'"><table>'+values.map((r,k)=>'<tr>'+r.map(s=>(k===0?'<th scope="col">':'<td>')+link(s)+(k===0?'</th>':'</td>')).join('')+'</tr>').join('')+'</table></div>';
   if(kind==='links'){
    const x=+a[0],y=+a.slice(1)-1,locked=y>S.done[x],z=LESSONS[x][y];
    return '<aside class="parallel"><p>'+link(b)+'</p><a href="#lesson/'+x+'/'+y+'" '+(locked?'data-act="locked" data-which="'+x+'"':'')+'>'+icon(locked?'lock':'arrow',17)+'<span>'+title[x]+' · '+roman[y]+'. '+E(z.title)+'</span></a></aside>'
   }
   return '<p>'+link(a)+'</p>';
  }).join('');
  return '<section id="section'+n+'" class="closeread prose unitsection"><h3>'+E(h)+'</h3>'+audio+lines+fig+'</section>'
 }).join('');
 return '<div class="newcourse"><div class="newsection"><div class="eyebrow ornament">Углублённое занятие</div><h2>'+E(topic)+'</h2>'+vocabulary+'</div>'+body+'<div class="backtoc">'+within('toc','К плану')+'</div></div>'
}

function lesson(i,j){
 if(j>S.done[i]){toast('Сначала пройдите тест главы '+(S.done[i]+1)+' по предмету «'+title[i]+'».');history.replaceState(null,'','#subject/'+i);return subject(i)}
 let c=LESSONS[i][j],key=i+'/'+j,seen=new Set(),ln=t=>linkTerms(t,seen,i);
 S.last=key;save();
 const review=c.prior.length?'<div id="review" class="revisit"><span>Вспомнить</span>'+c.prior.map(k=>'<button class="term" type="button" data-act="term" data-id="'+k+'">'+E(TERMS[k][0])+'</button>').join('')+'</div>':'';
 let txt=c.text.map((t,k)=>'<p'+(k===0?' class="first"':'')+'>'+ln(t)+'</p>').join('');
 txt+='<section class="closeread"><h2>'+E(c.focus.title)+'</h2>'+c.focus.text.map(t=>'<p>'+ln(t)+'</p>').join('')+'</section>';
 let head='<div class="wrap inner reading">'+crumb([[title[i],'subject/'+i],['Глава '+(j+1)]])+'<div class="reading-grid"><aside class="rail"><a class="railhead" href="#subject/'+i+'">'+title[i]+icon('right')+'</a><div class="row small">'+S.done[i]+' из '+nums[i]+' глав '+bar(S.done[i],nums[i])+'</div>'+outline(i,j)+'</aside><article class="lesson" style="--size:'+S.sizes+'"><div class="lesson-meta"><span class="eyebrow">Глава '+roman[j]+' <i>из '+roman[nums[i]-1]+'</i></span><div class="row fontbar">'+btnIcon('list','outline','Все главы','data-i="'+i+'"','mob-list')+'<button type="button" data-act="size" aria-label="Размер текста" title="Размер текста">Аа</button>'+markBtn('lesson/'+key,true)+'</div></div><h1>'+E(c.title)+'</h1>'+review;
 let example='<div class="example"><h4>Разбор примера</h4><p>'+ln(c.example)+'</p></div>';
 const deeper=c.more.map(([heading,pars,question,answer],k)=>{
  const known=new Set(),explain=text=>linkTerms(text,known,i);
  const body=pars.map(t=>'<p>'+explain(t)+'</p>').join('');
  const check=question?'<div class="selftest"><p>'+explain(question)+'</p><details><summary>Проверить рассуждение '+icon('down',16)+'</summary><p>'+linkTerms(answer,new Set(),i)+'</p></details></div>':'';
  return '<section class="closeread prose extended" id="deep'+k+'"><h2>'+E(heading)+'</h2>'+body+check+'</section>'
 }).join('');
 let practice='<div id="lab"></div><section class="practice" id="practice"><h3>Попробуйте сами</h3><p class="prose">'+linkTerms(c.practice[0],new Set(),i)+'</p><details><summary>Сверить решение '+icon('down',16)+'</summary><p class="prose">'+linkTerms(c.practice[1],new Set(),i)+'</p></details></section>';
 let notes='<details class="notebox" id="notes"><summary>'+icon('pen',18)+'<span>Мои заметки</span>'+icon('down',18)+'</summary><textarea maxlength="30000" data-note="'+key+'" placeholder="Запишите ход решения или вопрос для повторения…" aria-label="Заметки к главе">'+E(S.notes[key]||'')+'</textarea><small role="status"></small></details>';
 return head+contentsBox(c,key)+'<div id="opening" class="prose lessontext">'+txt+example+'</div>'+plate(c,i)+deeper+illustrations(c,i)+expandedCourse(c,i,j)+practice+c.tasks.map((t,k)=>seminar(t,i,k)).join('')+notes+'<section id="test" data-key="'+key+'"></section><div class="ack"><button class="textlink" data-act="credit">'+icon('info',16)+'О материалах главы</button></div></article></div></div>';
}
function seminar(t,i,k){
 return '<details class="seminar" id="task'+k+'"><summary>'+icon('pen',19)+'<span><small>'+(k?'Естествознание':'Задача на рассуждение')+'</small>'+E(t.title)+'</span>'+icon('down',17)+'</summary><div class="seminarbody"><p class="prose">'+linkTerms(t.question,new Set(),i)+'</p><details class="semanswer"><summary>Показать решение '+icon('down',16)+'</summary><p class="prose">'+linkTerms(t.answer,new Set(),i)+'</p></details></div></details>'
}
const img=n=>PLATES.ru[n]?'figures/ru/'+PLATES.ru[n][0]:'figures/'+n+'.jpg';
function illustration(n,small=false){
 const edition=PLATES.ru[n],hd=!small&&PLATES.hd[n],correction=PLATES.tone[n];
 const src=hd?'figures/hd/'+n+'.png':img(n);
 const [w,h]=hd||DIMS[n];
 const filter=correction?'brightness('+correction[0]+') contrast('+correction[1]+')':'none';
 return {src,w,h,filter,label:EXTRA[n]?.[0]||edition?.[3]||''}
}
function media(n,label,cl='platebtn'){
 const {src,w,h,filter,label:desc}=illustration(n,cl==='thumb'),alt=desc||label;
 return '<button type="button" data-act="image" id="image'+n+'" data-img="'+n+'" class="'+cl+'" aria-label="'+E('Увеличить рисунок. '+alt)+'"><img src="'+src+'" style="filter:'+filter+'" alt="'+E(alt)+'" width="'+w+'" height="'+h+'" loading="lazy" decoding="async">'+(cl==='platebtn'?'<span>'+icon('expand',16)+'</span>':'')+'</button>'
}
function plate(c,i){
 const pics=c.main,wide=pics.length===0||pics.every(n=>DIMS[n][0]/DIMS[n][1]>1.35);
 const board=c.board?'<div class="caseboard"><table>'+c.board.map((rr,r)=>'<tr>'+rr.map(t=>'<td>'+linkTerms(t.trim(),new Set(),i)+'</td>').join('')+'</tr>').join('')+'</table></div>':'';
 return '<figure id="plate" class="plate '+(wide?'widepic':'')+'">'+(pics.length?'<div class="mainimgs">'+pics.map((n,k)=>media(n,c.title+' · '+(k+1))).join('')+'</div>':'')+'<figcaption><div class="eyebrow">'+(pics.length?'Работа с иллюстрацией':'Разбор по шагам')+'</div>'+board+'<p>'+linkTerms(c.caption,new Set(),i)+'</p></figcaption><details class="plate-answer"><summary>Показать разбор '+icon('down',16)+'</summary><div class="prose">'+c.interpret.split('\n').map(t=>'<p>'+linkTerms(t,new Set(),i)+'</p>').join('')+'</div></details></figure>';
}
function illustrations(c,i){
 return c.groups.map(([name,body,pics],k)=>{
 let roll=pics.map((n,j)=>media(n,name+' · '+(j+1),'thumb')).join('');
 return '<section class="observations" id="fig'+k+'"><div class="obs-heading"><h3>'+E(name)+'</h3></div><p class="prose">'+linkTerms(body,new Set(),i)+'</p><div class="drawings" data-count="'+Math.min(4,pics.length)+'">'+roll+'</div>'+(pics.length>4?'<button type="button" class="textlink reveal" data-act="reveal" aria-expanded="false">'+icon('grid',16)+'<span>Все рисунки · '+pics.length+'</span></button>':'')+'</section>'
 }).join('')
}
const stanfordByLesson={"0/0":[["speech-acts","Речевые акты"]],"0/2":[["indexicals","Слова, зависящие от обстоятельств речи"]],"0/6":[["ambiguity","Двусмысленность"]],"0/9":[["hermeneutics","Герменевтика"]],"0/11":[["types-tokens","Тип и отдельный экземпляр"]],"1/1":[["definitions","Виды определений"]],"1/2":[["implicature","Что подразумевает говорящий"]],"1/3":[["logical-consequence","Логическое следование"]],"1/4":[["logic-conditionals","Логика условных высказываний"]],"1/6":[["scientific-underdetermination","Когда наблюдений недостаточно для выбора теории"]],"1/7":[["logic-modal","Модальная логика"]],"1/8":[["frege","Фреге о смысле и значении"]],"1/9":[["goedel-incompleteness","Теоремы Гёделя о неполноте"]],"1/10":[["ockham","Оккам об общем и единичном"]],"1/11":[["hume","Юм о привычке и причинности"]],"2/0":[["aristotle-rhetoric","Риторика Аристотеля"]],"2/1":[["testimony-episprob","Знание со слов другого человека"]],"2/3":[["aristotle-rhetoric","Риторика Аристотеля"]],"2/4":[["reasoning-analogy","Рассуждение по аналогии"]],"2/6":[["fallacies","Ошибки в споре"]],"2/8":[["double-effect","Намерение и побочный результат"]],"2/9":[["medieval-literary","Формы средневекового философского текста"]],"2/11":[["causation-probabilistic","Вероятность и причинная связь"]],"3/0":[["frege-theorem","Фреге о числе и счёте"]],"3/1":[["mathematics-explanation","Что объясняет математическое доказательство"]],"3/6":[["infinity","Бесконечность"]],"3/7":[["category-theory","Теория категорий"]],"3/8":[["category-theory","Теория категорий"]],"3/9":[["probability-interpret","Как понимают вероятность"]],"3/10":[["continuity","Предел и непрерывность"]],"3/11":[["measurement-science","Измерение в науке"]],"4/0":[["geometry-finitism","Построение как последовательность действий"]],"4/3":[["epistemology-geometry","Основания геометрии"]],"4/9":[["epistemology-geometry","Основания геометрии"]],"4/10":[["symmetry-breaking","Симметрия и её нарушение"]],"5/0":[["sounds","Что мы называем звуком"]],"5/1":[["models-science","Научные модели"]],"5/3":[["perception-auditory","Слуховое восприятие"]],"5/8":[["music","Философия музыки"]],"5/10":[["perception-auditory","Слуховое восприятие"]],"6/0":[["science-theory-observation","Наблюдение и теория"]],"6/6":[["copernicus","Николай Коперник и движение планет"]],"6/7":[["kepler","Иоганн Кеплер и орбита Марса"]],"6/8":[["measurement-science","Измерение в науке"]],"6/9":[["cosmology","Философия космологии"]],"6/11":[["measurement-science","Измерение в науке"]],"1/5":[["sorites-paradox","Парадокс кучи"]],"2/7":[["memory","Память"]],"4/2":[["diagrams","Чертёж и рассуждение"]],"4/8":[["plato-timaeus","Платон и правильные многогранники"]],"5/2":[["philolaus","Филолай о числе и созвучии"]],"6/5":[["aristotle-causality","Аристотель о причинах"]]};
 function credit(i,j){
  const commentary=(stanfordByLesson[i+'/'+j]||[]).map(([slug,label])=>extLink('https://plato.stanford.edu/entries/'+slug+'/', 'Стэнфордская философская энциклопедия · '+label+' (англ.)')).join('');
  const further=commentary+extLink(wiki+encyclo[i],'Britannica, 1911 · '+encyclo[i])+(i===6&&j===4?extLink(wiki+'Calendar','Britannica, 1911 · Календарь')+extLink('https://eclipse.gsfc.nasa.gov/SEsaros/SEsaros.html','NASA · Затмения и сарос'):'')+(i===6&&[2,5].includes(j)?extLink('https://science.nasa.gov/eclipses/safety/','NASA · Как безопасно наблюдать Солнце'):'')+(i===6&&j===9?extLink('https://science.nasa.gov/universe/galaxies/types/','NASA · Типы галактик')+extLink('https://science.nasa.gov/universe/stars/','NASA · Жизнь звёзд'):'')+(i===6&&nasa[j]?extLink('https://science.nasa.gov/'+nasa[j][1],'NASA · '+nasa[j][0]):'');
  show('О материалах главы','<p class="prose">Объяснения, примеры и задания подготовлены для самостоятельного чтения. Схемы и гравюры разобраны прямо в уроке, а важные для понимания надписи переведены на русский язык. В формулах, образцах письма и старинных надписях сохранены необходимые обозначения.</p><div class="further">'+further+'</div>');
 }
let fullZoom=1,fullPos=0,frames=[];
function fullImage(spec){
 const [,i,j]=route(),c=LESSONS[+i][+j];frames=[];
 const add=(names,caption,note,prompt)=>names.forEach(n=>frames.push([n,caption,note,prompt]));
 add(c.main,c.title,c.caption,'Вопрос к рисунку');c.groups.forEach(([heading,body,names])=>add(names,heading,body,'На что обратить внимание'));
 fullPos=frames.findIndex(([n])=>n===spec);if(fullPos<0)return;fullZoom=1;
 show('Иллюстрация','<div class="picnav">'+btnIcon('left','fullprev','Предыдущий рисунок')+'<span class="small" id="counter"></span>'+btnIcon('right','fullnext','Следующий рисунок')+'<i></i>'+btnIcon('minus','fullminus','Уменьшить')+'<span class="small" id="scale">100%</span>'+btnIcon('plus','fullplus','Увеличить')+'</div><div class="picbody"><img alt="" data-act="fulltoggle" id="fullpic"></div><div id="picnote"></div>','lightbox');adjustImg(0,0);
}
function adjustImg(step,delta){
 const win=$('dialog.lightbox[open]'),el=win?.querySelector('#fullpic');
 if(!el||!frames.length||step&&(fullPos+step<0||fullPos+step>=frames.length))return;
 fullPos=Math.min(frames.length-1,Math.max(0,fullPos+step));
 const [n,caption,context,guide]=frames[fullPos],{src,w,h,filter,label}=illustration(n),desc=EXTRA[n];
 if(step||!el.hasAttribute('src')){
  fullZoom=1;el.parentElement.scrollTo(0,0);el.src=src;el.style.filter=filter;el.alt=label||caption;el.width=w;el.height=h;
  win.querySelector('h2').textContent=el.alt;
  $('#counter').textContent=(fullPos+1)+' / '+frames.length;
  const more=desc?.length>1,notes=more?desc.slice(1):[context],heading=more?'Пояснение к рисунку':guide;
  $('#picnote').innerHTML='<details><summary>'+E(heading)+' '+icon('down',16)+'</summary>'+notes.map(p=>'<p>'+linkTerms(p,new Set(),+route()[1])+'</p>').join('')+'</details>';
  const detail=$('#picnote details');if(detail)detail.ontoggle=()=>adjustImg(0,0)
 }
 fullZoom=Math.max(1,Math.min(4,fullZoom+delta));$('#scale').textContent=Math.round(fullZoom*100)+'%';
 const port=el.parentElement,fit=Math.min((port.clientWidth-24)/w,(port.clientHeight-12)/h,PLATES.ru[n]||PLATES.hd[n]?Infinity:Math.max(1.45,355/Math.max(w,h)));
 el.style.width=Math.max(1,w*fit*fullZoom)+'px';el.style.maxWidth='none';el.style.height='auto';el.style.cursor=fullZoom>1?'zoom-out':'zoom-in';
 for(let [a,b] of [['fullprev',fullPos===0],['fullnext',fullPos===frames.length-1],['fullplus',fullZoom>=4],['fullminus',fullZoom<=1]])win.querySelector('[data-act="'+a+'"]').disabled=b;
}
window.addEventListener('resize',()=>{if($('dialog.lightbox[open]'))adjustImg(0,0)});

function shuffle(arr){let a=[...arr];for(let k=a.length-1;k>0;k--){let n=Math.floor(Math.random()*(k+1));[a[n],a[k]]=[a[k],a[n]]}return a}
function quiz(i,j,retake=false){
 let el=$('#test'),c=LESSONS[i][j];
 if(j<S.done[i]&&!retake){el.innerHTML=passed(i,j);return}
 const attempt=S.attempts[i+'/'+j]||0;
 const order=c.questions.length===6?[[0,1,4],[0,2,5],[1,2,4],[1,3,5],[2,3,4],[0,3,5]]:[[0,1,2],[0,2,3],[1,2,3],[0,1,3]];
 const questions=order[attempt%order.length].map(k=>c.questions[k]);
 el.innerHTML='<div class="eyebrow ornament">Проверка знаний</div><h2>Тест по главе</h2><p class="small">Для зачёта нужны три верных ответа. При новой попытке набор вопросов меняется.</p><form id="quiz">'+questions.map((q,n)=>'<fieldset><legend><span>'+(n+1)+'.</span> '+E(q[0])+'</legend>'+shuffle([1,2,3]).map(v=>'<label class="choice"><input type="radio" name="q'+n+'" value="'+v+'" required><span>'+E(q[v])+'</span></label>').join('')+'<div class="reply" aria-live="polite"></div></fieldset>').join('')+'<div class="actions"><button type="submit" class="primary">Проверить ответы '+icon('arrow')+'</button></div></form>';
 $('#quiz').onsubmit=e=>{
  e.preventDefault();if(e.currentTarget.dataset.reviewed)return;e.currentTarget.dataset.reviewed='true';let correct=0,fd=new FormData(e.currentTarget);
  $$('#quiz fieldset').forEach((f,n)=>{
   let ok=fd.get('q'+n)==='1';if(ok)correct++;
   f.classList.add(ok?'ok':'err');f.disabled=true;
   f.querySelector('.reply').innerHTML='<strong>'+(ok?'Верно. ':'Стоит повторить. ')+'</strong>'+E(questions[n][4]);
  });
  let key=i+'/'+j;S.attempts[key]=Math.min(Number.MAX_SAFE_INTEGER-1,(S.attempts[key]||0)+1);
  if(correct===3){
   S.done[i]=Math.max(j+1,S.done[i]);header();
   $$('#quiz .actions')[0].innerHTML=passed(i,j);
   refreshRail();refreshAccess();
  }else $('#quiz .actions').innerHTML='<div class="retry"><h3>Верно '+correct+' из 3</h3><p>Прочитайте пояснения и повторите тест.'+(S.done[i]<=j?' Следующая глава пока закрыта.':'')+'</p><button class="primary" data-act="again" type="button">Ещё раз '+icon('redo',18)+'</button></div>';
  save();const next=$('#quiz .actions .primary');if(next)next.focus({preventScroll:true});$('#quiz .actions').scrollIntoView({behavior:'smooth',block:'center'});
 };
}
function passed(i,j){
 let next=j+1<nums[i]?i+'/'+(j+1):resume(),end=nDone()===total&&j+1===nums[i];
 return '<div class="success"><div class="eyebrow">'+icon('check',18)+' 3 из 3 · Зачтено</div><h3>'+(end?'Все семь искусств пройдены':j+1===nums[i]?title[i]+' пройдена':'Глава пройдена')+'</h3><div class="row">'+(end?'<button class="primary" data-act="progress">Мои результаты</button>':'<a class="primary" href="#lesson/'+next+'">'+(j+1===nums[i]?'Продолжить курс':'Следующая глава')+icon('arrow',18)+'</a>')+'<button data-act="again" type="button" class="textlink">Повторить тест</button></div></div>'
}
