'use strict';
function about(){
 show('О курсе','<div class="prose"><p>Как понять прочитанное? Как проверить чужую мысль и как высказать свою перед слушателями? Этому учили в средневековой школе три искусства слова. У четырёх искусств числа тоже есть общий вопрос. Что роднит счёт, очертания фигур, созвучие струн и движение светил?</p><h3>С чего начать</h3><p>Если вы знакомитесь с семью искусствами впервые, начните с грамматики, логики и риторики. За ними следуют арифметика, геометрия, музыка и астрономия. Впрочем, начать можно с любого предмета. Внутри него главы открываются по порядку.</p><p>Прочтите объяснение. Встретилось незнакомое слово, подчёркнутое пунктиром? Нажмите на него, и откроется словарная статья. Рассмотрите рисунки и дайте себе время решить задачу. Теперь можно заглянуть в разбор. Вернуться к нему или к заданию поможет план в начале главы. Из списка «Понятия занятия» можно перейти в словарь, а в строке «Вспомнить» вы найдёте знакомые по прежним занятиям понятия. Чтобы продолжить свою работу над проектом, откройте «Практикум» и выберите «Проекты».</p><h3>Как получить зачёт</h3><p>В каждой главе шесть вопросов. За одну попытку вы ответите на три из них, включая вопрос по углублённому занятию. Для зачёта нужны три верных ответа. После ошибки прочитайте пояснение и повторите тест. Число попыток не ограничено.</p><h3>О материалах</h3><p>Курс приспособлен для самостоятельного чтения. Примеры подобраны для русского читателя, а подписи на учебных схемах даны по-русски. На старинных гравюрах можно встретить надписи на языке подлинника. За пределы старой школьной программы нас поведут современная логика, математика и естествознание.</p></div><div class="row"><a class="primary" href="#lesson/'+resume()+'">К занятиям '+icon('arrow',17)+'</a>'+extLink(wiki+'Trivium','Britannica, 1911 · Trivium')+'</div>');
}


function progress(){show('Мой прогресс',progressBody(),'progressdlg')}
function progressBody(){
 return '<div class="stathead">'+ring()+'<div><h3>'+nDone()+' из '+total+' глав</h3><span class="small">Завершено дисциплин — '+S.done.filter((v,i)=>v===nums[i]).length+' из 7</span></div></div><div class="statrows">'+title.map((t,i)=>'<a class="statrow" href="#subject/'+i+'"><strong>'+t+'</strong><small>'+S.done[i]+' / '+nums[i]+'</small>'+bar(S.done[i],nums[i])+'</a>').join('')+'</div><div class="row"><a class="primary" href="#lesson/'+resume()+'">'+(nDone()===total?'Повторить':'К занятиям')+icon('arrow',17)+'</a></div><div class="backups"><p class="small">'+(localOk?'Результаты сохранены на этом устройстве.':'В этом браузере недоступно автоматическое сохранение.')+' Чтобы перенести прогресс, заметки и закладки, сохраните их в файл.</p><div class="row"><button data-act="backup" class="subtle">'+icon('download',17)+'Сохранить в файл</button><button data-act="restore" class="textlink">Загрузить из файла</button></div></div>'
}
function exportData(){
 const url=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download=schoolName+' — мой прогресс.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),4000)
}
let pending=null;
for(const d of [$('#modal'),$('#higher')])d.addEventListener('close',()=>{
 if(pending&&!$('dialog[open] [data-act=acceptrestore]'))pending=null
});
$('#restoreFile').onchange=async e=>{
 pending=null;let f=e.target.files[0];e.target.value='';if(!f)return;
 try{pending=validate(JSON.parse(await f.text()));show('Восстановить прогресс?','<p>Текущие данные будут заменены сохранением из файла. В нём пройдено '+chapters(pending.done.reduce((a,b)=>a+b,0))+' и сохранено закладок — '+pending.marks.length+'.</p><div class="row"><button type="button" class="primary" data-act="acceptrestore">Восстановить</button><button data-act="close" class="subtle">Отмена</button></div>')}catch{pending=null;show('Не удалось открыть файл','<p>Выберите файл JSON, сохранённый в разделе «Мой прогресс».</p>')}
};
function closeMenu(){
 $('#nav')?.classList.remove('open');
 const btn=$('[data-act=menu]');if(btn){btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','Открыть меню');btn.title='Открыть меню'}
}
function jumpTo(dest){
 if(dest.tagName==='DETAILS')dest.open=true;
 const picture=dest.dataset.act==='image';
 if(picture&&!dest.getClientRects().length)dest.closest('.observations')?.querySelector('[data-act=reveal]')?.click();
 if(!picture)dest.setAttribute('tabindex','-1');
 dest.focus({preventScroll:true});dest.scrollIntoView({block:'start'});
 if(picture)fullImage(dest.dataset.img);
}
function refreshMarks(){
 for(const el of $$('[data-act=mark]')){
  const key=el.dataset.key,marked=S.marks.includes(key);
  if((el.getAttribute('aria-pressed')==='true')===marked)continue;
  const holder=document.createElement('div');holder.innerHTML=markBtn(key,el.classList.contains('icon-btn'));
  const fresh=holder.firstElementChild;
  for(const attr of fresh.attributes)el.setAttribute(attr.name,attr.value);
  el.replaceChildren(...fresh.childNodes);
 }
 if(route()[0]==='saved'){
  const rows=$$('.savedrow'),at=rows.indexOf(document.activeElement?.closest('.savedrow'));
  $('#content').innerHTML=saved();
  if(at!==-1)($$('.savedrow .mark')[at]||$$('.savedrow .mark').at(-1)||$('#content')).focus({preventScroll:true});
 }
}
function refreshAccess(){
 for(const a of $$('.parallel a, .related a, #hits a, .workitem, .savedrow a, .noterow')){
  const [,i,j]=a.hash.slice(1).split('/');
  if(!LESSONS[i]?.[j])continue;
  const locked=+j>S.done[i];
  if(locked){a.dataset.act='locked';a.dataset.which=i}
  else{delete a.dataset.act;delete a.dataset.which}
  const work=a.classList.contains('workitem');
  if(work)a.classList.toggle('blocked',locked);
  const svg=work?a.lastElementChild:a.querySelector('svg');
  if(svg?.tagName.toLowerCase()==='svg')svg.outerHTML=icon(locked?'lock':work||a.closest('.parallel')?'arrow':'right',work?18:17);
 }
}
function refreshRail(){
 const rail=$('.rail');if(!rail)return;
 const [,a,b]=route(),i=+a,j=+b;
 for(const el of $$('.rail .outline, dialog[open] .outline'))el.outerHTML=outline(i,j);
 rail.querySelector('.row').innerHTML=S.done[i]+' из '+nums[i]+' глав '+bar(S.done[i],nums[i]);
}
function refreshStudy(){
 const [r,a,b]=route(),i=+a,j=+b;
 if($('#test')&&j>S.done[i]){render();return}
 if($('#test')){
  const box=$('#notes textarea'),note=S.notes[box.dataset.note]||'';
  if(box.value!==note){
   const start=box.selectionStart,end=box.selectionEnd;
   box.value=note;box.setSelectionRange(start,end);
  }
  noteStatus();$('.lesson').style.setProperty('--size',S.sizes);
  if(!$('#quiz'))quiz(i,j);
  else if(j<S.done[i]&&$('#test .retry'))$('#quiz .actions').innerHTML=passed(i,j);
  else if(j>=S.done[i]&&$('#test .success'))quiz(i,j,true);
  refreshRail();
 }else if(r==='subject'&&LESSONS[i])$('#content').innerHTML=subject(i);
 else if(r==='home')$('#content').innerHTML=home();
 refreshMarks();refreshAccess();
 const progressButton=$('#header .myprog');
 progressButton.setAttribute('aria-label','Мой прогресс, пройдено '+nDone()+' из '+total);
 progressButton.querySelector('.ring').outerHTML=ring();
 if($('#modal[open].progressdlg'))$('#modal .dlgbody').innerHTML=progressBody();
}
function showLocked(k){
 if(S.done[k]>=nums[k])return;
 show('Глава пока закрыта','<p class="prose">Пройдите тест по главе «'+E(LESSONS[k][S.done[k]].title)+'». Все три ответа должны быть верными.</p><a class="primary" href="#lesson/'+k+'/'+S.done[k]+'">К открытой главе '+icon('arrow',18)+'</a>');
}

function render(scrollKeep=false){
 const [r,a,b,c]=route();let s=Number(a),j=Number(b),html='',label='';
 stopLab();closeAll();
 if(['lesson','subject'].includes(r)&&LESSONS[s]&&(r==='subject'||LESSONS[s][j])){
  html=r==='lesson'?lesson(s,j):subject(s);label=r==='lesson'&&j<=S.done[s]?LESSONS[s][j].title:title[s];
 }else if(r==='practice'){html=workshops(a,b);label='Практикум'}
 else if(r==='dictionary'){html=dictionary(a);label='Словарь'}
 else if(r==='saved'){html=saved();label='Закладки'}
 else{html=home()}
 header();foot();$('#content').innerHTML=html;
 document.title=label?label+' · '+schoolName:schoolName+' · Семь свободных искусств';document.body.dataset.view=route()[0];
 if($('#test')){quiz(s,j);mountLab(s,j);noteStatus()}
 if($('#workcat'))$('#workcat').onchange=e=>go('practice/'+e.target.value+'/'+(['lab','science','task','project'].includes(b)?b:'all'));
 if($('#termsearch')){
  $('#termsearch').oninput=e=>$('#terms').innerHTML=termList($('#termcat').value,e.target.value);
  $('#termcat').onchange=e=>{history.replaceState(null,'','#dictionary/'+e.target.value);$('#terms').innerHTML=termList(e.target.value,$('#termsearch').value)}
 }
 if(!scrollKeep){window.scrollTo(0,0);$('#content').focus({preventScroll:true})}
 if(r==='lesson'&&$('#test'))jumpSection(c);
}
function jumpSection(c){
 if(/^(?:task\d+|deep\d+|fig\d+|image[a-z0-9-]+|opening|review|vocabulary|section\d+|toc|plate|lab|practice|notes|test)$/.test(c)){
  const dest=document.getElementById(c);
  if(dest){jumpTo(dest);let jump=()=>{if(dest.isConnected&&document.activeElement===dest)dest.scrollIntoView({block:'start'})};requestAnimationFrame(jump);document.fonts.ready.then(jump)}
 }
}
document.addEventListener('input',e=>{let key=e.target.dataset.note;if(key){if(e.target.value.trim())S.notes[key]=e.target.value;else delete S.notes[key];save()}});
document.addEventListener('click',e=>{
 let target=e.target.closest('[data-act]'),link=e.target.closest('a[href]');
 if(!target?.matches('[data-act=menu]')&&!e.target.closest('#nav')&&$('#nav')?.classList.contains('open'))closeMenu();
 if(!target&&link){
  if(link.hash==='#content'){e.preventDefault();closeMenu();jumpTo($('#content'));return}
  if(link.hash){closeAll();if(link.hash===location.hash){e.preventDefault();closeMenu();const to=document.getElementById(route()[3]||'');if(to)jumpTo(to);else{$('#content').focus({preventScroll:true});window.scrollTo(0,0)}}}
  return;
 }
 if(!target)return;
 e.preventDefault();
 let {act,id,key,v}=target.dataset,[r,a,b]=route(),i=+a,j=+b;
 switch(act){
 case 'close':if(dlg().querySelector('[data-act=acceptrestore]'))pending=null;dlg().close();break;
 case 'audition':listenToPractice(j,+id,target);break;
 case 'quiet':stopLab();break;
 case 'within':{
  const to=document.getElementById(target.dataset.id);
  if(to)jumpTo(to);
  break
 }
 case 'menu':{
  const open=$('#nav').classList.toggle('open'),label=open?'Закрыть меню':'Открыть меню';
  target.setAttribute('aria-expanded',String(open));target.setAttribute('aria-label',label);target.title=label;break
 }
 case 'about':about();break;
 case 'credit':credit(i,j);break;
 case 'search':searchDialog();break;
 case 'reveal':{
  const parent=target.closest('.observations'),roll=parent.querySelector('.drawings');
  let opened=roll.classList.toggle('showall');target.setAttribute('aria-expanded',String(opened));target.querySelector('span').textContent=opened?'Свернуть рисунки':'Все рисунки · '+roll.children.length;
  if(!opened&&parent.getBoundingClientRect().top<0)parent.scrollIntoView({block:'start'});break;
 }


 case 'progress':progress();break;
 case 'backup':exportData();break;
 case 'restore':$('#restoreFile').click();break;
 case 'acceptrestore':if(pending){
  S=pending;pending=null;const ok=save(true);
  if(r==='lesson'&&(S.last!==a+'/'+b||j>S.done[i]))history.replaceState(null,'','#home');
  render();toast(ok?'Данные восстановлены':'Данные загружены только в эту вкладку. Сохранение в браузере недоступно.')
 }break;
 case 'term':term(+id);break;
 case 'letter':jumpTo(document.getElementById('letter'+target.dataset.l));break;
 case 'mark':{
  let on=!S.marks.includes(key);if(on)S.marks.unshift(key);else S.marks=S.marks.filter(x=>x!==key);
  const ok=save();refreshMarks();
  toast(ok?(on?'Сохранено в закладках':'Удалено из закладок'):'Изменения действуют только в этой вкладке. Сохраните их в файл.');break
 }
 case 'locked':showLocked(+target.dataset.which);break;
 case 'again':quiz(i,j,true);$('#test').setAttribute('tabindex','-1');$('#test').focus({preventScroll:true});$('#test').scrollIntoView({behavior:'smooth'});break;
 case 'outline':show(title[i],outline(i,j));break;
 case 'size':show('Размер текста','<div class="choicesizes">'+[.9,1,1.12,1.24].map((z,k)=>'<button class="subtle '+(S.sizes===z?'selected':'')+'" style="font-size:'+(15+k*2)+'px" data-act="setsize" data-v="'+z+'">'+['Мелкий','Обычный','Крупный','Очень крупный'][k]+'</button>').join('')+'</div>');break;
 case 'setsize':S.sizes=+v;save();$('.lesson').style.setProperty('--size',S.sizes);closeAll();break;
 case 'image':fullImage(target.dataset.img);break;
 case 'fullprev':case 'fullnext':adjustImg(act==='fullprev'?-1:1,0);break;
 case 'fullplus':case 'fullminus':case 'fulltoggle':adjustImg(0,act==='fulltoggle'?(fullZoom===1?1:1-fullZoom):act==='fullminus'?-.5:.5);break;
 }
});
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.code==='KeyK'){e.preventDefault();closeAll();searchDialog();return}
 if(e.key==='Escape'&&!$('#modal').open&&$('#nav').classList.contains('open')){closeMenu();$('[data-act=menu]').focus()}
 if(e.target.matches?.('input,textarea,select')||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
 let step=e.key==='ArrowRight'?1:-1;
 if($('#modal').open){if(dlg().classList.contains('lightbox')){e.preventDefault();adjustImg(step,0)}}
});
window.addEventListener('hashchange',()=>{
 const [view,course,chapter,where]=route();
 if(view==='lesson'&&$('#test')?.dataset.key===course+'/'+chapter&&+chapter<=S.done[+course]){
  closeAll();closeMenu();
  if(where)jumpSection(where);
  else {$('#content').focus({preventScroll:true});window.scrollTo(0,0)}
 }else render();
});
if('scrollRestoration' in history)history.scrollRestoration='manual';
render();
