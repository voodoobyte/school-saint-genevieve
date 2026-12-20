'use strict';

// Все звуковые примеры пользуются одним контекстом. Новая проба отменяет и отложенные ноты.
let ac, voices=[], soundRun=0, activeSound=null;
function stopLab(){
 soundRun++;
 const previous=voices;
 voices=[];
 if(activeSound){
  activeSound.button.setAttribute('aria-pressed','false');
  activeSound.notice.textContent='Воспроизведение остановлено';
  activeSound=null;
 }
 for(const v of previous){try{v.stop()}catch{} v.disconnect()}
}
async function playExample(button,notice,play){
 stopLab();
 const run=soundRun;
 try{
  const Context=window.AudioContext||window.webkitAudioContext;
  if(!ac||ac.state==='closed')ac=new Context();
  if(ac.state!=='running')await ac.resume();
  if(run!==soundRun||!button.isConnected)return;
  const track=(source,tail)=>{
   voices.push(source);
   source.onended=()=>{
    source.disconnect();if(tail)tail.disconnect();
    if(run!==soundRun)return;
    voices=voices.filter(v=>v!==source);
    if(!voices.length){
     activeSound=null;button.setAttribute('aria-pressed','false');
     notice.textContent='Можно повторить любой образец';
    }
   };
  };
  activeSound={button,notice};
  button.setAttribute('aria-pressed','true');
  notice.textContent=play(track);
 }catch{
  if(run!==soundRun)return;
  stopLab();notice.textContent='Не удалось включить звук. Условия опыта можно прочитать в тексте.';
 }
}
window.addEventListener('pagehide',stopLab);
const labFormats=new Map();
function dec(x,digits=2){
 if(!labFormats.has(digits))labFormats.set(digits,new Intl.NumberFormat('ru-RU',{maximumFractionDigits:digits}));
 return labFormats.get(digits).format(x);
}
function mountLab(i,j,root=$('#lab')){
 const kind=i+'/'+j;
 if(!root||!labNames[kind])return;
 const one=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)],num=id=>+one('#'+id).value;
 function init(heading,p,controls){
  root.className='lab';
  root.innerHTML='<div class="eyebrow">Практикум</div><h3>'+heading+'</h3><p>'+p+'</p>'+controls+
   '<div class="lab-result" aria-live="polite" aria-atomic="true"><div class="demo"></div><output id="report" aria-live="off"></output></div>';
 }
 const range=(id,name,min,max,value,step=1)=>'<label class="slide"><span>'+name+' <b aria-hidden="true" id="'+id+'Val"></b></span><input id="'+id+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"></label>';
 const select=(id,label,options,selected=0)=>'<select id="'+id+'" aria-label="'+label+'">'+options.map(([v,t],k)=>'<option value="'+v+'"'+(k===selected?' selected':'')+'>'+t+'</option>').join('')+'</select>';
 const svg=(content,alt)=>'<svg viewBox="0 0 500 230" class="plot" role="img" aria-label="'+E(alt)+'" stroke="currentColor" stroke-width="1.7" fill="none">'+content+'</svg>';
 const text=(x,y,t)=>'<text x="'+x+'" y="'+y+'" paint-order="stroke" stroke="#f6f1e6" stroke-width="4" text-anchor="middle" font-size="18" fill="currentColor">'+t+'</text>';
 const sample=t=>'<p class="sample">'+t+'</p>';
 const output=(a,b)=>{
  one('.demo').innerHTML=a;
  one('#report').textContent=b.replace(/(\d) (?=мс|см|Гц|сут\.|мин|%|[мсч](?![а-яё]))/gu,'$1\u00a0');
 };
 function bind(cb){
  const draw=()=>{
   if(i===5&&root.isConnected)stopLab();
   for(const n of all('input[type=range]'))one('#'+n.id+'Val').textContent=dec(+n.value,4);
   cb();
  };
  root.oninput=draw;
  // При выборе с клавиатуры некоторые браузеры посылают только change.
  root.onchange=e=>{if(e.target.matches('select,[type=checkbox]'))draw()};
  draw();return draw;
 }
 const audio=(buttons,stop='end')=>'<div class="row audioctrl">'+buttons.map(([id,t])=>'<button type="button" class="subtle" aria-pressed="false" id="'+id+'">'+icon('play',16)+t+'</button>').join('')+'<button type="button" class="textlink" id="'+stop+'">Стоп</button></div><div class="lab-sound" role="status"></div>';
 function sound(id,score){
  const btn=one('#'+id);
  btn.onclick=()=>playExample(btn,one('.lab-sound'),track=>{
   const events=score(),start=ac.currentTime+.025;
   for(const [hz,t=0,duration=.95,level=.075] of events){
    const o=ac.createOscillator(),gain=ac.createGain(),at=start+t,end=at+duration;
    o.type='sine';o.frequency.value=hz;
    gain.gain.setValueAtTime(0,at);
    gain.gain.linearRampToValueAtTime(level,at+.015);
    gain.gain.setValueAtTime(level,end-.04);
    gain.gain.linearRampToValueAtTime(0,end);
    o.connect(gain);gain.connect(ac.destination);track(o,gain);
    o.start(at);o.stop(end);
   }
   return 'Звучит «'+btn.textContent.trim()+'»';
  });
  one('#end, #stopTone').onclick=stopLab;
 }
 if(i===0||i===2){
  const [heading,p,choices]=({
   '0/0':['Выберите контекст','Прочтите три фразы со словом «ключ». Какие слова помогают узнать, о каком ключе идёт речь?',[
    ['Дверь','Сторож вставил ключ в замок.','«Вставил» и «в замок» указывают на предмет, которым отпирают дверь.'],
    ['Родник','Из-под скалы бил холодный ключ.','«Бил из-под скалы» подсказывает, что речь об источнике воды.'],
    ['Задача','Наблюдение дало ключ к задаче.','Теперь ключом назван способ решения. Как ключ открывает дверь, так удачное наблюдение открывает путь к ответу.']]],
   '0/2':['Имя и предмет','В зал всякий раз входит один и тот же человек. Что узнаёт о нём слушатель из каждого сообщения?',[
    ['Имя','Мартен вошёл в зал.','Названо имя. Если мы знаем лишь одного Мартена, то, вероятно, поймём, кто вошёл. О его занятии имя умалчивает.'],
    ['Занятие','Звонарь вошёл в зал.','Теперь мы знаем его занятие. Но если в городе несколько звонарей, по одному этому слову мы не узнаем, кто из них вошёл.'],
    ['Указание','Этот человек вошёл в зал.','Нам помог бы жест или предшествующий рассказ. Взятая отдельно, эта запись не позволяет узнать, на кого указали.']]],
   '0/9':['Сохраните условие','Устав разрешает вход всем ученикам после полудня, кроме дней уборки. Какой пересказ сохраняет правило целиком?',[
    ['Первый','Ученики входят после полудня.','Вместо разрешения описано то, что ученики делают. Исчезло и исключение для дней уборки.'],
    ['Второй','После полудня, кроме дней уборки, всем ученикам можно войти.','Верно. Сохранены и круг лиц, и время, и исключение. Слова «можно войти» передают разрешение.'],
    ['Третий','К полудню все ученики обязаны войти.','Разрешение превратилось в обязанность, а начало разрешённого времени — в крайний срок. О днях уборки забыли.']]],
   '2/0':['Один факт, три обращения','Утром смотритель заметил трещину у восточной опоры нижнего моста. Какой просьбой вы сопроводите эту весть?',[
    ['Городской совет','Прошу выделить деньги на осмотр моста до начала ярмарки.','Совету предстоит решить вопрос о расходах. Приложите смету и объясните, почему важен срок.'],
    ['Пешеходы','До окончания осмотра пользуйтесь верхним мостом. К нему ведёт дорога вдоль берега.','Пешеходу нужен понятный маршрут. Укажите на месте, где свернуть.'],
    ['Мастер','Измерьте ширину трещины у восточной опоры и отметьте на чертеже место замера.','Мастеру нужны место и способ измерения. Тогда при следующем осмотре можно будет сравнить результаты.']]],
   '2/1':['Как поддержать просьбу','Совет обсуждает ремонт моста. Выберите одно из трёх обращений. Чего ему недостаёт, чтобы убедить совет?',[
    ['Доверие','Я пятнадцать лет осматриваю опоры этого моста.','Пятнадцать лет опыта — веская причина выслушать свидетеля. А что он обнаружил на этот раз? Нужны результаты нынешнего осмотра.'],
    ['Довод','Ширина трещины за три месяца выросла с двух до пяти миллиметров.','Цифры у нас есть. Измеряли ли трещину оба раза в одном и том же месте, одним и тем же способом?'],
    ['Чувство','Вспомните, как дети переходят реку по дороге в школу.','Теперь слушатели живо представляют себе последствия решения. Насколько велика опасность, ещё предстоит установить.']]]
  })[kind];
  const draw=k=>output(sample(choices[k][1]),choices[k][2]);
  if(i===2&&!j){
   init(heading,p,select('aud','Адресат',choices.map(([name],k)=>[k,name])));
   bind(()=>draw(num('aud')));
  }else{
   const attr=j||i?'data-demo':'data-sense';
   init(heading,p,'<div class="switch">'+choices.map(([name],k)=>'<button type="button" '+attr+'="'+k+'">'+name+'</button>').join('')+'</div>');
   const buttons=all('.switch button');
   buttons.forEach((btn,k)=>btn.onclick=()=>{
    buttons.forEach((v,n)=>{v.classList.toggle('selected',n===k);v.setAttribute('aria-pressed',String(n===k))});
    draw(k);
   });
   buttons[0].click();
  }
  return;
 }
 if(kind==='1/2'){
  init('Проверьте четыре суждения','В этом опыте каждая печать либо красная, либо синяя. Выньте из ящика все печати, а затем положите одну красную. Какие ответы переменятся?',
   range('red','Красные',0,6,2)+range('blue','Синие',0,6,1)+
   '<label class="lab-check"><input id="requireSeal" type="checkbox">Рассматривать только непустой ящик</label>');
  bind(()=>{
   const r=num('red'),b=num('blue'),n=r+b,required=one('#requireSeal').checked;
   if(!n&&required){
    output('<p class="case-note"><strong>Ящик пуст.</strong> Условие опыта не выполнено. Положите в ящик хотя бы одну печать.</p>',
     'Чтобы разобрать пустой ящик в современной логике, снимите отметку выше.');
    return;
   }
   const intro=n?'<div class="dots" aria-hidden="true">'+'<i class="seal-red">К</i>'.repeat(r)+'<i class="seal-blue">С</i>'.repeat(b)+'</div>':
    '<p class="case-note"><strong>Ящик пуст.</strong> В современной логике «все печати красные» означает «нет ни одной печати другого цвета». В пустом ящике нет ни синих, ни красных печатей. Поэтому оба общих суждения истинны.</p>';
   const red=r?'Красных печатей в ящике — '+r+'.':'Красных печатей нет.',blue=b?'Синих печатей в ящике — '+b+'.':'Синих печатей нет.';
   const rows=[
    ['A','Все печати в ящике красные',b===0,b?'Достаточно одной синей печати, чтобы опровергнуть A.':blue],
    ['E','В ящике нет красных печатей',r===0,r?'Достаточно одной красной печати, чтобы опровергнуть E.':red],
    ['I','Есть хотя бы одна красная печать',r>0,red],
    ['O','Хотя бы одна печать не красная',b>0,blue]
   ];
   output(intro+rows.map(([letter,phrase,truth,why])=>'<div class="logicline"><span><em>'+letter+'</em> '+phrase+'<small>'+why+'</small></span><b>'+(truth?'Истина':'Ложь')+'</b></div>').join(''),
    !n?'Чтобы подтвердить хотя бы одно из частных суждений, нужно предъявить печать. В пустом ящике оба они ложны.':
    r&&b?'В ящике есть печати обоих цветов. Красная опровергает E, синяя — A. Оба частных суждения истинны.':
    r?'Ящик не пуст, и все печати красные. Здесь от «все» можно перейти к «есть хотя бы одна».':
    'В ящике только синие печати. Любая из них служит примером печати, которая не красная.');
  });return;
 }
 if(kind==='1/4'){
  init('Испытайте условие','«Если сегодня день открытых чтений, то ворота открыты до вечернего звона». Поставьте отметку у каждого истинного сообщения. Снятая отметка означает ложь.',
   '<label class="lab-check"><input type="checkbox" id="cond" checked>P — сегодня день чтений</label><label class="lab-check"><input type="checkbox" id="cons">Q — ворота открыты до вечернего звона</label>');
  bind(()=>{
   const p=one('#cond').checked,q=one('#cons').checked;
   output(sample('P → Q &nbsp; '+(!p||q?'Истина':'Ложь')),p?
    q?'Чтения идут, ворота открыты до звона. Условие и следствие истинны.':'Сегодня день чтений, но ворота закрыли раньше. Это единственное сочетание, опровергающее правило.':
    (q?'Чтений нет, ворота всё же открыты.':'Чтений нет, ворота закрыли раньше.')+' Правило ничего не требует в дни без чтений. При ложном P материальная импликация истинна при любом Q.');
  });return;
 }
 if(kind==='3/1'){
  init('Сложите квадрат','Увеличьте сторону на одну точку. Из скольких точек состоят новый ряд и новый столбец, если считать их общий угол лишь раз?',range('side','Точек на стороне',1,13,5));
  bind(()=>{
   const n=num('side'),cell=198/n;
   let dots='';
   for(let x=0;x<n;x++)for(let y=0;y<n;y++){
    const fresh=x===n-1||y===n-1;
    dots+='<circle cx="'+(151+(x+.5)*cell)+'" cy="'+(16+(y+.5)*cell)+'" r="'+Math.min(13,cell*.34)+'" fill="'+(fresh?'#bc8e3a':'#233952')+'" stroke="'+(fresh?'#805a23':'none')+'"/>';
   }
   output(svg(dots,'Квадрат '+n+' на '+n+'. В новом слое '+count(2*n-1,'точка','точки','точек')+'.'),
    (n-1)+'² + '+(2*n-1)+' = '+n+'² = '+n*n+'. '+(n===1?'Начинаем с одной точки.':'Внизу добавлено '+n+', справа над углом ещё '+(n-1)+'.'));
  });return;
 }
 if(kind==='3/3'){
  init('Деление с остатком','Задайте длины двух шнуров. Какова наибольшая длина равных отрезков, на которые удастся разделить оба шнура без остатка?',range('a1','Первый шнур, см',1,120,84)+range('a2','Второй шнур, см',1,120,30));
  bind(()=>{
   const a=num('a1'),b=num('a2'),lines=[];
   let x=Math.max(a,b),y=Math.min(a,b);
   while(y){
    lines.push(x+' = '+Math.floor(x/y)+' × '+y+' + '+x%y);
    [x,y]=[y,x%y];
   }
   output(sample(lines.join('<br>')),'НОД = '+x+'. Последний делитель даёт длину отрезка — '+x+' см. Из первого шнура получится '+count(a/x,'отрезок','отрезка','отрезков')+', из второго — '+b/x+'. Всего '+count(a/x+b/x,'отрезок','отрезка','отрезков')+'.');
  });return;
 }
 if(kind==='4/0'||kind==='4/1'){
  const mid=j===1;
  init(mid?'Как найти середину отрезка':'Пересечение окружностей',
   mid?'Отрезок AB имеет длину 10 см. Меняйте общее раскрытие циркуля. Когда через обе точки пересечения можно провести серединный перпендикуляр?':'Радиус каждой окружности равен 4 см. Меняйте расстояние AB между центрами. Когда треугольник ABC станет равносторонним?',
   mid?range('rad','Радиус, см',3,7,6,.25):range('dist','Расстояние AB, см',1,10,4,.5));
  bind(()=>{
   const d=mid?10:num('dist'),r=mid?num('rad'):4,m=15,a=250-d*m/2,b=250+d*m/2;
   let body='<path d="M'+a+' 115H'+b+'"/>'+[a,b].map((x,k)=>'<circle cx="'+x+'" cy="115" r="'+r*m+'" stroke="#916c32"/><circle cx="'+x+'" cy="115" r="3" fill="currentColor"/>'+text(x+(k?10:-10),140,k?'B':'A')).join('');
   let msg,alt;
   if(d<2*r){
    const h=Math.sqrt(r*r-d*d/4),up=115-h*m,down=115+h*m;
    body+='<path d="M'+a+' 115L250 '+up+' '+b+' 115L250 '+down+'Z" stroke-dasharray="'+(mid?'5 5':'none')+'"/>'+
     '<path d="M250 '+up+'V'+down+'" stroke-width="2.5" stroke="#954938"/>'+
     [up,down].map(y=>'<circle cx="250" cy="'+y+'" r="3" fill="currentColor"/>').join('')+text(250,up-9,'C')+text(250,down+22,'D');
    if(mid)body+='<path d="M250 104h11v11"/><circle cx="250" cy="115" r="3" fill="currentColor"/>'+text(272,136,'M');
    alt='Окружности пересекаются в точках C и D.';
    msg=(mid?'C и D равноудалены от A и B. Поэтому прямая CD перпендикулярна AB и делит его пополам в точке M. AM = MB = 5 см.':
     d===r?'AC = BC = AB = 4 см. Треугольники ABC и ABD равносторонние.':'Две точки пересечения. AC = BC = 4 см, а AB = '+dec(d)+' см. Треугольник ABC равнобедренный.')+' Длина хорды CD ≈ '+dec(2*h)+' см.';
   }else if(d===2*r){
    body+='<circle cx="250" cy="115" r="4" fill="#954938"/>'+text(265,103,'M');
    alt='Окружности касаются в точке M.';
    msg='Единственная общая точка M — середина AB. AM = MB = '+dec(r)+' см. Одной точки недостаточно, чтобы задать прямую. '+(mid?'Увеличьте радиус.':'Сблизьте центры.');
   }else{
    alt='У окружностей нет общих точек.';
    msg='Расстояние AB больше суммы радиусов. Окружности не пересекаются. '+(mid?'Для двух общих точек нужен радиус больше 5 см.':'Уменьшите расстояние до значения меньше 8 см.');
   }
   output(svg(body,alt),msg);
  });return;
 }
 if(kind==='4/7'){
  init('Постройте стрельчатую арку','A и B — опоры, C — вершина. Центры дуг лежат на прямой AB и отмечены золотом. Измените пролёт AB и отношение радиуса R к пролёту. Масштаб показан слева.',
   range('widthA','Пролёт AB, м',2,12,6,.5)+range('ratioA','Отношение R / AB',.5,1.5,1,.0125)+
   '<div class="switch"><button id="archRound">Полукруг</button><button id="archEqual">Радиус равен пролёту</button><button id="archHigh">Пролёт 12 м, высота 9 м</button></div>');
  const draw=bind(()=>{
   const d=num('widthA'),k=num('ratioA'),w=96+4.7*d,scale=w/d,r=w*k,h=d*Math.sqrt(k-.25),top=202-h*scale,x=250-w/2,y=250+w/2;
   const centers=k===.5?[250]:[x+r,y-r];
   const shape='<path stroke="#ae905b" stroke-dasharray="4 4" d="M55 202H445M250 202V'+top+'M'+(x+r)+' 202L250 '+top+' '+(y-r)+' 202"/>'+
    '<path stroke-width="3.5" d="M'+x+' 202 A'+r+' '+r+' 0 0 1 250 '+top+' A'+r+' '+r+' 0 0 1 '+y+' 202"/>'+
    centers.map(v=>'<circle cx="'+v+'" cy="202" r="3.5" fill="#a07933" stroke="none"/>').join('')+
    text(x-3,224,'A')+text(y+3,224,'B')+text(250,top-6,'C')+
    '<path d="M'+(60-scale/2)+' 45v10m0 -5h'+scale+'m0 -5v10"/>'+text(60,36,'1 м');
   output(svg(shape,'Арка с пролётом '+dec(d)+' м и высотой '+dec(h,3)+' м.'),
    'Радиус — '+dec(d*k,5)+' м. Высота — '+dec(h,3)+' м. '+(k===.5?'Центры совпали в середине пролёта. Арка стала полуциркульной.':k===1?'Центры совпали с опорами. Треугольник ABC равносторонний.':k>1?'Центры дуг вышли за пределы отрезка AB.':'Оба центра находятся между опорами.'));
  });
  one('#archRound').onclick=()=>{one('#ratioA').value=.5;draw()};
  one('#archEqual').onclick=()=>{one('#ratioA').value=1;draw()};
  one('#archHigh').onclick=()=>{one('#widthA').value=12;one('#ratioA').value=.8125;draw()};
  return;
 }
 if(kind==='5/0'||kind==='5/3'){
  const timbre=j===3;
  init(timbre?'Соберите тембр':'Волна и частота',
   timbre?'Основной тон остаётся равным 220 Гц. Ползунок задаёт амплитуду второй гармоники в процентах от основной. Амплитуда третьей вдвое меньше, чем у второй.':'Между крайними штрихами проходит 0,01 с. Сколько полных колебаний вы насчитаете? Останется ли часть периода?',
   (timbre?range('harm','Вторая гармоника, %',0,100,50,5):range('basic','Частота, Гц',100,600,200,10))+audio([['hear','Послушать']]));
  let partials;
  bind(()=>{
   const hz=timbre?220:num('basic'),k=timbre?num('harm')/100:0;
   partials=[[hz,1],[hz*2,k],[hz*3,k/2]].filter(([,amp])=>amp>0);
   const pts=Array.from({length:801},(_,n)=>{
    const t=.01*n/800,v=partials.reduce((sum,[f,a])=>sum+a*Math.sin(2*Math.PI*f*t),0);
    return (14+n*472/800).toFixed(2)+','+(105-(timbre?37:78)*v).toFixed(2);
   }).join(' ');
   const chart='<path d="M14 105H486M14 96v18M486 96v18" stroke="#aa8a50"/><polyline points="'+pts+'"/>'+text(25,215,'0')+text(453,215,'0,01 с');
   output(svg(chart,'Форма колебания за одну сотую секунды. Основная частота '+hz+' Гц.'),timbre?
    k?'Амплитуды относительно основной — 220 Гц · 100 %, 440 Гц · '+dec(100*k)+' %, 660 Гц · '+dec(50*k)+' %.':'Звучит только основной тон 220 Гц. Обе добавочные гармоники выключены.':
    'Число периодов за 0,01 с — '+dec(hz/100)+'. Длительность одного периода — '+dec(1000/hz,3)+' мс.');
  });
  sound('hear',()=>partials.map(([f,a])=>[f,0,2,.06*a]));return;
 }
 if(i===5&&[1,2,4].includes(j)){
  const mono=j===1,steps=j===2;
  const options=mono?[
   [1,'Унисон · вся струна'],[9/8,'Целый тон · 8/9'],[5/4,'Большая терция · 4/5'],[4/3,'Кварта · 3/4'],[3/2,'Квинта · 2/3'],[2**(7/12),'Квинта · равномерный строй'],[2,'Октава · 1/2']
  ]:steps?[[4/3,'Сначала кварта'],[3/2,'Сначала квинта']]:
   [[3/2,'Чистая квинта · 3/2'],[4/3,'Чистая кварта · 4/3'],[5/4,'Большая терция · 5/4'],[81/64,'Пифагорейская терция · 81/64']];
  const controls=range('basehz',mono?'Частота открытой струны, Гц':'Нижний звук, Гц',110,440,steps?165:mono?220:256,1)+select('interval',mono?'Звучащая часть струны':steps?'Первый шаг':'Интервал для сравнения',options,mono?6:0);
  init(mono?'Послушайте монохорд':steps?'Два пути через октаву':'Сравните две настройки',
   mono?'Сначала звучит вся струна, затем выбранная часть. Натяжение и масса единицы длины постоянны. Во сколько раз возрастёт частота, если укоротить струну вдвое?':
   steps?'Поднимитесь от нижнего звука к его октаве. Сделайте первый шаг на кварту, затем повторите опыт, начав с квинты. Сравните промежуточные звуки.':
   'Сравните два верхних звука при одном нижнем. Первый получен по выбранному отношению, второй — в равномерной темперации с двенадцатью полутонами в октаве.',
   controls+audio([['playpair',steps?'Три ступени':'По очереди'],['playboth',steps?'Сравнить середины':mono?'Вместе':'Вместе']],'stopTone'));
  let pair,both;
  bind(()=>{
   const a=num('basehz'),k=num('interval'),b=a*k;
   if(mono){
    pair=both=[a,b];
    output('<div class="string" aria-hidden="true"><i style="width:'+100/k+'%"></i></div>',
     dec(a)+' Гц → '+dec(b,3)+' Гц. Звучит '+dec(100/k,3)+' % струны. '+(k===1?'Длина и частота остались прежними.':k===2?'Половина длины даёт удвоенную частоту.':'Чем короче звучащая часть, тем выше звук.'));
   }else if(steps){
    pair=[a,b,2*a];both=[a*4/3,a*3/2];
    output(sample(pair.map(x=>dec(x,3)).join(' → ')+' Гц'),
     (k===4/3?'Кварта, затем квинта.':'Квинта, затем кварта.')+' В обоих случаях 4/3 × 3/2 = 2. Промежуточные звуки — '+dec(both[0],3)+' и '+dec(both[1],3)+' Гц. Отношение 9/8 даёт целый тон.');
   }else{
    const n=[7,5,4,4][one('#interval').selectedIndex],equal=a*2**(n/12),diff=1200*Math.log2(b/equal);
    pair=both=[b,equal];
    output(sample(dec(b,3)+' Гц и '+dec(equal,3)+' Гц'),
     'Первый звук '+(diff>0?'выше':'ниже')+' второго на '+dec(Math.abs(diff),3)+' цента. Если они звучат вместе, частота биений равна разности частот по модулю — около '+dec(Math.abs(b-equal),3)+' Гц.');
   }
  });
  sound('playpair',()=>pair.map((f,n)=>[f,n,.94]));
  sound('playboth',()=>both.map((f,n)=>[f,steps?n:0,steps ? .94 : mono ? 2 : 4,.055]));return;
 }
 if(i===5&&[5,6,8].includes(j)){
  const [heading,question,choices]=({
   5:['Сравните два тетрахорда','Крайние ноты совпадают. Где находится полутон в каждом варианте?',[
    ['Тон, тон, полутон','до – ре – ми – фа',[0,2,4,5],'Полутон в конце, между ми и фа.'],
    ['Тон, полутон, тон','до – ре – ми-бемоль – фа',[0,2,3,5],'Полутон в середине, между ре и ми-бемолем.']]],
   6:['Сравните два напева','Оба учебных напева заканчиваются на ре. Какая нота звучит дважды подряд? Как низко спускается напев?',[
    ['Первый напев','ре – фа – ля – ля – соль – фа – ми – ре',[2,5,9,9,7,5,4,2],'Дважды подряд звучит ля. Нижняя нота — ре, она же финалис.'],
    ['Второй напев','ля малой октавы – до – ре – фа – фа – ми – до – ре',[-3,0,2,5,5,4,0,2],'Повторяется фа. Начальное ля ниже заключительного ре на кварту.']]],
   8:['Строение трезвучия','Послушайте три звука по очереди и вместе. Какие звуки изменились по сравнению с мажорным трезвучием от до?',[
    ['Мажор','до – ми – соль',[0,4,7],'Большая терция и малая. Это образец для сравнения.'],
    ['Минор','до – ми-бемоль – соль',[0,3,7],'Понижен средний звук. Малая терция и большая.'],
    ['Увеличенное','до – ми – соль-диез',[0,4,8],'Повышен верхний звук. Две большие терции.'],
    ['Уменьшённое','до – ми-бемоль – соль-бемоль',[0,3,6],'Понижены и средний, и верхний звуки. Две малые терции.']]]
  })[j];
  init(heading,question+' Здесь для сравнения используется равномерная темперация.',
   select('phrase','Вариант для прослушивания',choices.map(([name],n)=>[n,name]))+audio(j===8?[['hear','По очереди'],['together','Вместе']]:[['hear','Послушать']]));
  let seq;
  bind(()=>{
   const [,phrase,a,why]=choices[num('phrase')];seq=a;
   const diffs=a.slice(1).map((v,n)=>v-a[n]);
   output(sample(phrase),why+' Шаги в полутонах — '+diffs.map(v=>v<0?'−'+(-v):v).join(', ')+'.'+(j===6?' Минус означает движение вниз, ноль — повтор.':''));
  });
  const freq=x=>440*2**((x-9)/12);
  sound('hear',()=>seq.map((x,k)=>[freq(x),k*.48,.45]));
  if(j===8)sound('together',()=>seq.map(x=>[freq(x),0,1.8,.04]));return;
 }
 if(kind==='5/7'){
  init('Услышьте акцент','Шесть равных импульсов одной высоты. Меняется только расположение более громких ударов. Сравните две группировки при одном темпе.',
   range('bpm','Импульсов в минуту',60,180,120,5)+audio([['beats3','Две группы по три'],['beats2','Три группы по две']],'stopTone'));
  let group=3;
  const mark=()=>{
   const dt=60/num('bpm');
   output('<div class="beat-row" aria-hidden="true">'+Array.from({length:6},(_,k)=>(k&&k%group===0?'<i></i>':'')+'<span class="'+(k%group?'':'stress')+'">'+(k+1)+'</span>').join('')+'</div>',
    (group===3?'Акценты на 1-м и 4-м ударах.':'Акценты на 1-м, 3-м и 5-м ударах.')+' Шаг — '+dec(dt,3)+' с. Весь круг — '+dec(6*dt,3)+' с.');
  };
  bind(mark);
  for(const size of [2,3])sound('beats'+size,()=>{
   group=size;mark();
   return Array.from({length:6},(_,k)=>[440,k*60/num('bpm'),.17,k%size ? .037 : .1]);
  });
  return;
 }
 if(kind==='5/9'){
  init('Нарисуйте звук','Начните с унисона. При равных частотах сдвиньте второе колебание на 90°. Затем задайте частоты 3 и 2 Гц. На рисунке показана одна секунда движения без затухания.',
   range('xhz','По горизонтали, Гц',1,8,1)+range('yhz','По вертикали, Гц',1,8,1)+range('phi','Начальная фаза по вертикали, °',0,180,0,5));
  bind(()=>{
   const a=num('xhz'),b=num('yhz'),deg=num('phi'),phase=deg*Math.PI/180;
   let u=a,v=b;while(v)[u,v]=[v,u%v];
   const pts=Array.from({length:1001},(_,k)=>{
    const t=Math.PI*2*k/1000;
    return (250+104*Math.sin(a*t)).toFixed(2)+','+(115-104*Math.sin(b*t+phase)).toFixed(2);
   }).join(' ');
   const name=a===b?(deg===90?'Окружность. ':deg===0||deg===180?'Отрезок прямой. ':'Эллипс. '):'';
   output(svg('<path d="M120 115H380M250 0V230" stroke="#ccb889"/><polyline points="'+pts+'"/>','Фигура Лиссажу. Частоты '+a+' и '+b+' Гц. Сдвиг '+deg+'°.'),
    name+'Отношение частот '+(a/u)+' к '+(b/u)+'. Обе фазы впервые вернутся к исходным через '+(u===1?'1':'1/'+u)+' с.');
  });return;
 }
 if(kind==='6/0'||kind==='6/1'){
  const pole=j===1;
  init(pole?'Высота полюса мира':'Высота и зенитное расстояние',
   pole?'Отправимся от экватора на север. Золотая точка указывает на северный полюс мира. Полярная звезда находится поблизости от него.':
   'Меняйте высоту светила над горизонтом. Как меняется угол между направлением на светило и направлением в зенит?',
   range('elev',pole?'Северная широта, °':'Высота, °',0,90,pole?50:35));
  bind(()=>{
   const deg=num('elev'),x=deg*Math.PI/180,u=250+155*Math.cos(x),v=190-155*Math.sin(x);
   const msg=(pole?'Высота северного полюса мира равна широте места — ':'Высота светила — ')+deg+'°. Зенитное расстояние — '+(90-deg)+'°. '+
    (deg===0?'Точка на горизонте.':deg===90?'Точка в зените.':deg+'° + '+(90-deg)+'° = 90°.');
   output(svg('<path d="M40 190H460M95 190a155 155 0 0 1 310 0M250 190V35" stroke="#ae905b"/>'+
    '<path d="M250 190 L'+u+' '+v+'" stroke-width="2.5"/><circle cx="250" cy="190" r="3" fill="currentColor"/>'+
    '<circle cx="'+u+'" cy="'+v+'" r="6" fill="#cc9945"/>'+text(250,21,'Зенит')+text(250,218,'Горизонт'),msg),msg);
  });return;
 }
 if(kind==='6/2'){
  init('Солнце над горизонтом','Метровый гномон стоит вертикально на горизонтальной площадке. Сравните его тень в местный солнечный полдень. Положительные углы отсчитываем к северу, отрицательные — к югу. Солнце считаем точкой, преломление света не учитываем.',
   range('lat','Широта, °',-80,80,50)+range('decl','Склонение Солнца, °',-23.4,23.4,0,.2));
  bind(()=>{
   // Считаем в десятых долях градуса, чтобы точно распознавать горизонт и зенит.
   const delta=Math.round(10*num('lat'))-Math.round(10*num('decl')),h=(900-Math.abs(delta))/10;
   const rad=h*Math.PI/180,dir=delta<0?-1:1,sh=h===90?0:h>0?1/Math.tan(rad):null;
   const x=250,y=185,g=84,limit=212;
   let body='<path d="M20 185H480" stroke="#ab9462"/>'+text(49,213,'Юг')+text(445,213,'Север')+text(250,213,'Гномон');
   let msg='Высота Солнца составляет '+dec(h).replace('-','−')+'°. ';
   if(h<0)msg+='Даже в полдень Солнце ниже горизонта. Прямой солнечной тени нет.';
   else if(h===0){
    body+='<path d="M25 101H475" stroke="#a37428" stroke-dasharray="6 5"/>';
    msg+='Солнце на горизонте. Лучи параллельны площадке, конечной длины тени нет.';
   }else{
    const length=Math.min(sh*g,limit),end=x+dir*length,sx=x-dir*75*Math.cos(rad),sy=y-g-75*Math.sin(rad);
    if(sh>0)body+='<path d="M250 185H'+end+'" stroke-width="5" stroke="#526285"/>';
    body+='<path d="M'+sx+' '+sy+' L250 101 '+end+' '+(length===limit?y-g+length/sh:y)+'" stroke="#a37428" stroke-width="2"/><circle cx="'+sx+'" cy="'+sy+'" r="10" stroke="#b38130" fill="#e3c17c"/>';
    if(length===limit)body+='<path stroke="#526285" stroke-width="3" d="M'+(end-dir*9)+' 177L'+end+' 185 '+(end-dir*9)+' 193"/>';
    msg+=h===90?'Солнце в зените. Длина тени равна 0 м, направления у неё нет.':
     'Тень направлена на '+(dir>0?'север':'юг')+'. Длина тени — '+dec(sh,4)+' м.'+(length===limit?' На рисунке показана только часть длинной тени.':'');
   }
   body+='<path d="M250 185V101" stroke-width="5"/>';
   output(svg(body,'Сечение вдоль меридиана. '+msg),msg);
  });return;
 }
 if(kind==='6/3'){
  init('Сколько длится день','Положительная широта — северная, отрицательная — южная. Считаем время, когда центр Солнца выше горизонта. В этой модели нет сумерек и преломления света. Склонение в течение суток постоянно.',
   range('latitude','Широта, °',-80,80,55)+select('season','Время года',[[23.44,'Июньское солнцестояние'],[0,'Равноденствие'],[-23.44,'Декабрьское солнцестояние']]));
  bind(()=>{
   const rad=Math.PI/180,x=-Math.tan(num('latitude')*rad)*Math.tan(num('season')*rad);
   const minutes=Math.round(1440*Math.acos(Math.max(-1,Math.min(1,x)))/Math.PI);
   const time=m=>Math.floor(m/60)+' ч '+m%60+' мин';
   output('<div class="day-bar" aria-hidden="true"><div style="width:'+minutes/14.4+'%"></div></div>',
    (minutes===1440?'Полярный день. ':minutes===0?'Полярная ночь. ':'')+'Солнце выше горизонта — '+time(minutes)+', ниже — '+time(1440-minutes)+'.');
  });return;
 }
 if(kind==='6/4'){
  init('Год и календарь','Сравните среднюю длину календарного года с принятым в задаче тропическим годом в 365,2422 суток. Умножьте разность на число лет.',
   range('years','Число лет',1,400,100)+select('cycle','Правило високосных лет',[[365,'Без високосных лет'],[365.25,'Юлианское правило'],[365.2425,'Григорианское правило']]));
  bind(()=>{
   const mean=num('cycle'),years=num('years'),days=(Math.round(10000*mean)-3652422)*years/10000;
   const secs=Math.abs(days)*86400;
   const duration=secs<60?dec(secs,2)+' с':secs<3600?dec(secs/60,3)+' мин':dec(secs/3600,4)+' ч';
   output(sample((days>0?'+':'−')+dec(Math.abs(days),4)+' сут.'),
    'Средняя длина года — '+dec(mean,4)+' сут. За '+count(years,'год','года','лет')+' календарный промежуток по среднему значению '+(days>0?'длиннее':'короче')+' тропического на '+duration+'. В календаре високосные дни добавляют целиком, поэтому для подсчёта по датам нужен начальный год.');
  });return;
 }
 if(kind==='6/5'){
  const period=29.5,phases=['Новолуние','Первая четверть','Полнолуние','Последняя четверть'];
  init('Проследите лунный месяц','В этой схеме фазы сменяются равномерно за 29,5 суток. Растущая Луна освещена справа, убывающая — слева. В небе наклон серпа и время наступления фаз меняются.',
   range('moonage','Суток от новолуния',0,period,period/4,.025)+'<div class="switch">'+phases.map((t,n)=>'<button data-phase="'+n+'">'+t+'</button>').join('')+'</div>');
  const draw=bind(()=>{
   const day=num('moonage'),part=day/period,quarter=part*4,wax=part<.5;
   const c=Math.cos(part*2*Math.PI),lit=50*(1-c),exact=Number.isInteger(quarter);
   const name=exact?phases[quarter%4]:part<.25?'Растущий серп':part<.5?'Растущая Луна':part<.75?'Убывающая Луна':'Убывающий серп';
   const percent=exact?String([0,50,100,50,0][quarter]):lit<.01?'менее 0,01':lit>99.99?'более 99,99':dec(lit);
   let disk='<circle cx="250" cy="115" r="100" fill="#172b49" stroke="none"/>';
   if(part===.5)disk+='<circle cx="250" cy="115" r="100" fill="#e9ce8c" stroke="none"/>';
   else if(part>0&&part<1){
    const inner=exact?'L250 15':'A'+Math.abs(c*100)+' 100 0 0 '+(wax===(c<0)?1:0)+' 250 15';
    disk+='<path fill="#e9ce8c" stroke="none" d="M250 15A100 100 0 0 '+(wax?1:0)+' 250 215 '+inner+'Z"/>';
   }
   all('[data-phase]').forEach((btn,n)=>{
    const active=quarter%4===n;
    btn.classList.toggle('selected',active);btn.setAttribute('aria-pressed',String(active));
   });
   output(svg(disk,name+'. Светлая часть видимого диска — '+percent+' %.'),name+'. Освещено '+percent+' % видимого диска.'+(quarter===1||quarter===3?' Название фазы указывает на долю пройденного месяца. Светлой видна половина диска.':''));
  });
  all('[data-phase]').forEach((btn,n)=>btn.onclick=()=>{one('#moonage').value=period*n/4;draw()});
 }
}
