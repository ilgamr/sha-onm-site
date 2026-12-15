(function(){
'use strict';
const $=id=>document.getElementById(id),app=$('app'),msg={
 en:['Start shift','Practice a stage','Personal best','Move','Jump','Hold','Hook','Release','Follow the arrows. Jump just before the edge.','Collect gold nuts. Look for the moving platforms.','Hold E near the edge to swing. Release in the blue zone.','Hold the hook button near the edge. Release in the blue zone.','Checkpoint','Fall  +2 s','Perfect swing','Shift paused','Continue','How to play','Retry','Main menu','Stage clear','Shift complete','New record','Falls','Time','Next','Back','Get to the finish gate as fast as possible. Each fall adds two seconds. Collect all the nuts for a clean sweep.','Move with WASD or arrows. Press Space to jump. R returns you to the checkpoint. P or Esc pauses.','Use the left stick to move and the yellow button to jump.','Run','No falls','Sound','Pause','Full screen','Best run','Use the hook','Release now!','Shift','Play again','Resume from checkpoint','Move right • jump the short gaps'],
 ru:['Начать смену','Тренировка на этапе','Личный рекорд','Движение','Прыжок','Зажать','Крюк','Отпустить','Беги по стрелкам и прыгай с края крыши.','Собирай гайки и прыгай на движущиеся платформы.','Зажми E у края. Отпусти в голубой зоне шкалы.','Зажми «Крюк» у края. Отпусти в голубой зоне шкалы.','Контрольная точка','Падение  +2 с','Точный прыжок','Пауза','Продолжить','Как играть','Заново','В меню','Этап пройден','Смена завершена','Новый рекорд','Падения','Время','Далее','Назад','Доберись до финишной арки как можно быстрее. За каждое падение добавляются две секунды. Попробуй собрать все золотые гайки.','Движение — WASD или стрелки. Прыжок — пробел. R вернёт к контрольной точке. P или Esc — пауза.','Двигайся левым джойстиком. Для прыжка нажми жёлтую кнопку.','Беги','Без падений','Звук','Пауза','На весь экран','Лучшая смена','Зажми крюк','Отпусти!','Смена','Сыграть ещё','Вернуться к контрольной точке','Вправо • короткий разрыв — прыжок'],
 zh:['开始夜班','单关练习','个人最佳','移动','跳跃','按住','抓钩','松开','沿箭头奔跑，在边缘起跳。','收集金色螺母，跳上移动平台。','在边缘按住 E，在蓝色区域松开。','在边缘按住抓钩，在蓝色区域松开。','检查点','坠落  +2 秒','完美摆荡','已暂停','继续','玩法说明','重新开始','主菜单','关卡完成','夜班完成','新纪录','坠落','时间','下一关','返回','尽快到达终点。每次坠落加时两秒。试着收集所有金色螺母。','用 WASD 或方向键移动，空格跳跃，R 返回检查点，P 或 Esc 暂停。','用左摇杆移动，点击黄色按钮跳跃。','奔跑','零坠落','声音','暂停','全屏','最短用时','按住抓钩','松开！','夜班','再玩一次','返回检查点','向右移动，跳过小间隙'],
 ar:['ابدأ الوردية','تدرّب على مرحلة','أفضل وقت','تحرك','اقفز','اضغط مطولاً','الخطاف','اترك','اتبع الأسهم واقفز من الحافة.','اجمع الصواميل الذهبية واقفز على المنصات المتحركة.','اضغط مطولاً على E عند الحافة واتركه في المنطقة الزرقاء.','اضغط مطولاً على الخطاف عند الحافة واتركه في المنطقة الزرقاء.','نقطة حفظ','سقوط  +٢ ث','قفزة مثالية','إيقاف مؤقت','متابعة','طريقة اللعب','إعادة المحاولة','القائمة','اكتملت المرحلة','اكتملت الوردية','رقم قياسي','السقوط','الوقت','التالي','رجوع','اعبر بوابة النهاية بأسرع وقت. كل سقوط يضيف ثانيتين. حاول جمع كل الصواميل الذهبية.','تحرك بالأسهم أو WASD واقفز بالمسافة. اضغط R للعودة إلى نقطة الحفظ وP أو Esc للتوقف.','استخدم عصا التحكم اليسرى للتحرك والزر الأصفر للقفز.','اركض','بلا سقوط','الصوت','توقف','ملء الشاشة','أفضل وردية','استخدم الخطاف','اترك الآن!','الوردية','العب مجدداً','العودة إلى نقطة الحفظ','تحرك يميناً واقفز فوق الفجوات الصغيرة']
};
const copy={
 intro:['Race over the container roofs of Shanghai, swing from cranes or take the harbour launch out on the water.','Беги по крышам контейнеров, раскачивайся на тросах кранов или исследуй порт Шанхая на катере.','跨越上海港的集装箱，抓住吊钩飞荡，或驾驶快艇探索港口。','اركض فوق حاويات شنغهاي وتأرجح بالحبال أو استكشف الميناء بالقارب.'],
 explore:['Explore the port','В порт','探索港口','استكشف الميناء'],
 port:['Port 07','Причал 07','07 号码头','رصيف 07'],
 fork:['Drive the forklift','Сесть в погрузчик','驾驶叉车','قد الرافعة'],
 berth:['Board the launch','Сесть в катер','驾驶快艇','اركب القارب'],
 down:['Go down','Спуститься','下楼','النزول'],
 lift:['Take the lift','Подняться на лифте','乘升降机','اركب المصعد'],
 switch:['Switch the lights','Переключить освещение','开关照明','بدّل الإضاءة'],
 exit:['Get out','Выйти','下车','انزل'],
 moor:['Moor at the pier','Вернуться к причалу','返回码头','عد إلى الرصيف'],
 camera:['Camera','Камера','相机','الكاميرا'],
 interact:['Interact','Действие','互动','تفاعل'],
 back:['Back to course','На трассу','返回赛道','عد إلى السباق'],
 dock:['Time paused · Explore the port','Время на паузе · Осмотр порта','计时暂停 · 探索港口','توقف الوقت · استكشف الميناء'],
 lightsOn:['Pier lights on','Прожекторы включены','码头已亮灯','الأضواء مضاءة'],
 lightsOff:['Pier lights off','Прожекторы выключены','灯光已关闭','الأضواء مطفأة'],
 pickup:['Pallet on board','Груз на вилах','已装货','تم التحميل'],
 delivery:['Shipment loaded','Груз отправлен','装船成功','شُحنت البضاعة'],
 manifest:['All three pallets loaded!','Все три палеты погружены!','三批货全部装船！','اكتمل شحن المنصات الثلاث!'],
 regatta:['All buoys reached!','Все буи найдены!','已通过全部浮标！','وصلت إلى كل العوامات!'],
 taskWalk:['Find the forklift or boat. Drag to look around.','Найди погрузчик или катер. Веди по экрану, чтобы осмотреться.','寻找叉车或快艇，拖动屏幕环顾四周。','ابحث عن الرافعة أو القارب. اسحب للنظر حولك.'],
 taskFork:['Drive up to a gold pallet.','Подъедь к золотой отметке у палеты.','驶向金色货盘。','اقترب من منصة ذهبية.'],
 taskCrane:['Drive into the loading zone under the crane.','Вези груз в зону LOAD под краном.','驶入吊车下的装货区。','اتجه إلى منطقة التحميل تحت الرافعة.'],
 taskBoat:['Sail past the five glowing buoys.','Пройди мимо пяти светящихся буёв.','靠近五个发光浮标。','مر بجانب العوامات الخمس المضيئة.'],
 boatDone:['All buoys reached. Explore the water.','Маршрут пройден. Можно покататься по гавани.','航线已完成，自由航行。','اكتملت الجولة. استكشف المياه.'],
 forkDone:['The ship is loaded. Try the launch.','Судно загружено. Прокатись на катере.','已装船，试试快艇吧。','اكتمل الشحن. جرب القارب.'],
 cargo:['Pallets','Палеты','货盘','منصات'],
 buoys:['Buoys','Буи','浮标','عوامات'],
 horn:['Horn','Гудок','鸣笛','بوق'],
 guide:['After a fall the timer pauses. Explore the pier with WASD or arrows. E operates vehicles and switches. Drag to look around. C changes the camera. R returns to your checkpoint.','После падения таймер остановится. Гуляй по причалу с WASD или стрелками. E — техника и свет, C — камера, R — возврат к арке. Веди мышью по экрану, чтобы осмотреться.','坠落后计时暂停。用方向键或 WASD 移动，E 互动，C 切换镜头，R 返回检查点。拖动可转动视角。','يتوقف الوقت بعد السقوط. تحرك بالأسهم واسحب للنظر حولك. E للتفاعل وC للكاميرا وR للعودة.'],
 touchGuide:['After a fall the timer pauses. Move close to a vehicle or switch and tap the action that appears. Drag the view to turn. Use the top right button to return.','После падения таймер остановится. Подойди к технике или выключателю и нажми появившуюся кнопку. Веди пальцем по экрану, чтобы осмотреться. Кнопка возврата справа вверху.','坠落后计时暂停。靠近车辆或开关并点按交互按钮。拖动可转动视角，右上角可返回。','يتوقف الوقت بعد السقوط. اقترب من المركبة أو المفتاح واضغط زر التفاعل. اسحب لتغيير الاتجاه وعد عبر الزر العلوي.'],
 art:['Cover','Обложка','封面','الغلاف']
};
const label=k=>copy[k][['en','ru','zh','ar'].indexOf(lang)];
let district,interact=false,hoverMap=0,live=false,drag=null;
const names=['Container Run','Dock Maze','Sky Hook'];
const read=k=>{try{return localStorage.getItem('onm.run.'+k)}catch{return null}};
function save(k,v){try{localStorage.setItem('onm.run.'+k,v)}catch{}}
const fmt=t=>{
  const cent=Math.floor(t*100),two=x=>String(x).padStart(2,'0');
  return two(Math.floor(cent/6000))+':'+two(Math.floor(cent/100)%60)+'.'+two(cent%100)
};
let lang=Object.hasOwn(msg,read('lang'))?read('lang'):'en',t=n=>msg[lang][n];
let mode='home',world,sim,total,nuts,quota,falls,practice=-1,then=0,acc=0,toastTime=0;
let splits=[],stageWait=0,action=null,jump=false,hold=false,enabled=read('audio')==='yes',audio;
const keys=new Set(),touch={x:0,z:0,id:null};
let isTouch=matchMedia('(pointer: coarse)').matches,low=false;
const motion=matchMedia('(prefers-reduced-motion: reduce)').matches;
app.classList.toggle('touch',isTouch);
const buttonNames={start:0,help:17,full:34,pause:33,sound:32,jump:4,hook:6};
const text=(id,v)=>{if($(id).textContent!==v)$(id).textContent=v};
function language(){
  text('intro',label('intro'));$('explore').firstElementChild.textContent=label('explore');
  $('lens').setAttribute('aria-label',label('camera'));
  $('showModel').lastElementChild.textContent=live?label('art'):'3D';
  $('lang').value=lang;document.documentElement.lang=lang;
  for(const el of document.querySelectorAll('[data-msg]'))el.textContent=t(({practice:1,play:0,restart:18,menu:19,jump:4,hook:6})[el.dataset.msg]);
  for(const [id,key] of Object.entries(buttonNames)){
    $(id).title=t(key);$(id).setAttribute('aria-label',t(key));
  }
  const best=Number(read('best-all'));
  text('best',best?t(35)+'  ·  '+fmt(best):'');
  for(const b of document.querySelectorAll('[data-go]')){
    const rec=Number(read('best-'+b.dataset.go));b.title=rec?t(2)+' '+fmt(rec):names[b.dataset.go];
  }
}
function audioOn(){
  if(!enabled)return;
  try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume().catch(()=>{})}catch{}
}
function play(hz,hz2,len,level=.05,offset=0,type='sine'){
  if(!audio||!enabled)return;
  const v=audio.createOscillator(),g=audio.createGain(),start=audio.currentTime+offset;
  v.type=type;v.frequency.setValueAtTime(hz,start);v.frequency.exponentialRampToValueAtTime(hz2,start+len);
  g.gain.setValueAtTime(.0001,start);g.gain.linearRampToValueAtTime(level,start+.008);g.gain.exponentialRampToValueAtTime(.0001,start+len);
  v.connect(g);g.connect(audio.destination);v.start(start);v.stop(start+len+.01);
}
function toast(v){toastTime=1.05;text('toast',v)}
function onEvent(type){
  world.event(type);
  if(type==='dock'){
    resetKeys();hoverMap=0;
    if(!sim.free){toast(label('dock'));toastTime=2.45}
  }
  if(type==='spawn'){resetKeys();text('toast','');toastTime=0}
  if(['pickup','lightsOn','lightsOff','delivery','manifest','regatta'].includes(type)){
    toast(label(type));toastTime=1.95;play(595,815,.23);
    if(type==='manifest'||type==='regatta')play(880,1400,.51,.041,.18);
  }
  if(type==='berth'||type==='moor'||type==='fork'||type==='exit'||type==='lift')play(205,480,.19,.052,0,'triangle');
  if(type==='beep'){play(505,500,.19,.078);play(505,500,.17,.061,.22)}
  if(type==='fogHorn'){play(147,134,.84,.092,0,'triangle');play(220,201,.8,.044,.01)}
  if(type==='buoy'){play(710,1050,.21);toast(label('buoys')+'  '+sim.dock.beacons+' / 5')}
  if(type==='jump')play(212,550,.2,.065);
  if(type==='fall'){toast(t(13));play(280,59,.51,.08)}
  if(type==='gate'){toast(t(12));play(690,970,.24);play(944,1420,.3,.04,.09)}
  if(type==='nut'){play(990,1060,.12,.04);play(1360,1568,.2,.036,.076)}
  if(type==='latch')play(320,1260,.28,.04,0,'triangle');
  if(type==='perfect'){toast(t(14));play(630,1100,.28)}
  if(type==='land')play(130,43,.13,.063,0,'triangle');
  if(type==='finish'){
    [523,659,784,1046].forEach((f,i)=>play(f,f,.38,.042,.105*i));
    stageWait=1;
  }
}
function resetKeys(){
  keys.clear();jump=hold=interact=false;drag=null;touch.x=touch.z=0;touch.id=null;
  $('stick').lastElementChild.style.transform='';$('jump').classList.remove('hot');
}
function setMode(m){
  mode=m;app.dataset.mode=m;nav(false);app.dataset.dirty='1';resetKeys();acc=0;
  $('veil').hidden=m==='home'||m==='play';
  document.querySelector('.tools').inert=!$('veil').hidden;
  $('home').inert=m!=='home';
  if(world)world.resize();
  if(document.activeElement instanceof HTMLElement)document.activeElement.blur();
  if(!$('veil').hidden){$('sheet').scrollTop=0;$('proceed').focus({preventScroll:true})}
}
function load(stage){
  sim=ShiftSim.create(stage,onEvent,district);world.level(sim);app.dataset.stage=stage;
  $('progress').replaceChildren();
  for(let k=0;k<=sim.finish.i;k++){
    const mark=document.createElement('i');mark.classList.toggle('check',sim.pads[k].checkpoint||k===sim.finish.i);
    $('progress').append(mark);
  }
  raceKeys(stage);
  text('toast','');toastTime=stageWait=0;$('blackout').style.opacity=0;
}
function raceKeys(stage){
  $('keys').dataset.dock='';
  text('stage','0'+(stage+1)+'   /   '+names[stage]);
  text('jump',t(4));
  $('keys').innerHTML='<kbd>'+(stage===2?'← →':'W A S D')+'</kbd>'+t(3)+'<kbd>SPACE</kbd>'+t(4)+(stage===2?'<kbd>E</kbd>'+t(5)+' · '+t(6):'');
}
function home(){total=nuts=quota=falls=0;practice=-1;district=ShiftSim.terminal();load(0);language();setMode('home');if(live)world.frame(.4,true)}
function begin(i=-1){
  audioOn();district=ShiftSim.terminal();practice=i;splits=[];total=nuts=quota=falls=0;
  play(430,800,.18);load(Math.max(0,i));setMode('play');if(i===-2)sim.enterPort(true);hud()
}
function dialog(which,tag,title,info,primary,callback){
  text('restart',t(18));$('restart').onclick=()=>begin(practice);
  text('overline',tag);text('headline',title);text('info',info);text('proceed',primary);
  $('menu').hidden=which==='help';$('restart').hidden=which!=='pause';
  $('classic').hidden=which!=='help';
  $('medals').hidden=which!=='finish';
  $('splits').hidden=which!=='finish'||practice>=0;
  if(which==='finish'){
    Array.from($('medals').children).forEach((el,i)=>el.classList.toggle('lit',i===0||(i===1?!falls||nuts===quota:!falls&&nuts===quota)));
    $('splits').replaceChildren(...splits.map((time,i)=>{
      const row=document.createElement('div'),v=document.createElement('b');
      row.textContent='0'+(i+1)+'  /  '+names[i];v.textContent=fmt(time);row.append(v);return row;
    }));
  }
  action=callback;setMode(which)
}
function pause(){
  if(mode!=='play'||sim.ended)return;
  if(sim.port){
    dialog('pause',label('port'),t(15),label(isTouch?'touchGuide':'guide')+'\n\n'+$('mission').textContent,t(16),()=>setMode('play'));
    if(!sim.free){text('restart',label('back'));$('restart').onclick=()=>{setMode('play');returnToCourse()}}
    return
  }
  dialog('pause',names[sim.stage],t(15),t(24)+'   '+fmt(total+sim.time)+'     /     '+t(23)+'   '+(falls+sim.falls)+'\n\n'+t(sim.stage===2?(isTouch?11:10):8+sim.stage),t(16),()=>setMode('play'));
}
function how(){
  dialog('help','Night Shift',t(17),[t(27),t(isTouch?29:28),names[2]+' · '+t(isTouch?11:10),label(isTouch?'touchGuide':'guide')].join('\n\n'),t(26),()=>setMode('home'))
}
function record(key,v){
  const old=Number(read('best-'+key));
  if(!old||v<old){save('best-'+key,v);return true}return false;
}
function finish(){
  splits.push(sim.time);total+=sim.time;nuts+=sim.collected;quota+=sim.goal;falls+=sim.falls;
  let personal=record(sim.stage,sim.time);
  if(practice<0&&sim.stage<2){
    const next=sim.stage+1;load(next);setMode('play');toast(t(20)+'  ·  '+fmt(splits.at(-1)));hud();return;
  }
  if(practice===-1)personal=record('all',total);
  const summary=t(24)+'   '+fmt(total)+'\n⬡   '+nuts+' / '+quota+'      •      '+(falls?t(23)+'   '+falls:t(31))+
    '\n'+t(2)+'   '+fmt(Number(read('best-'+(practice<0?'all':practice)))||total);
  dialog('finish',personal?t(22):'Night Shift',practice<0?t(21):t(20),summary,t(39),()=>begin(practice))
}
function mapDraw(d,p){
  const map=$('map'),g=map.getContext('2d');
  if(!g)return;
  const sailing=d.mode==='boat';
  const k=sailing?4.48:5.78,x=a=>map.width/2+k*a,z=a=>(sailing?192:121)+k*(sailing?a+14:a);
  function rect(a,b,w,h,fill){g.fillStyle=fill;g.fillRect(x(a)-w*k*.5,z(b)-h*k*.5,w*k,h*k)}
  function dot(pos,fill,r=7){g.fillStyle=fill;g.beginPath();g.arc(x(pos.x),z(pos.z),r,0,Math.PI*2);g.fill()}
  function letter(pos,str,color){
    dot(pos,color,13);g.fillStyle='#102931';g.textAlign='center';g.textBaseline='middle';g.font='bold 19px Arial';g.fillText(str,x(pos.x),z(pos.z)+1)
  }
  g.clearRect(0,0,map.width,map.height);g.fillStyle='#133d4c';g.fillRect(0,0,map.width,map.height);
  rect(0,0,52,34,'#426066');
  for(const b of d.blocks)rect(b.x,b.z,b.w,b.d,'#233e46');
  const r=d.places;
  if(!sailing){
    for(const c of d.crates)if(!c.done&&d.crates[d.carried]!==c)rect(c.x,c.z,2.9,2.9,'#f3b34b');
    letter(r.fork,'F','#ffc158');letter(r.switch,'☀','#fae4ac');letter(r.lift,'↑','#c6ffff');letter(r.crane,'↓',d.carried===null?'#ebebe0':'#ffd15a');
  }else for(const b of d.buoys)dot(b,b.done?'#65a9a8':'#ffcb53',7.2);
  letter(r.berth,'⚓','#b7f7ff');
  g.save();g.translate(x(p.x),z(p.z));g.rotate(d.turn);
  g.beginPath();g.moveTo(0,0);g.lineTo(-24,-31);g.lineTo(24,-31);g.closePath();g.fillStyle='#ffffff4d';g.fill();g.restore();
  dot(p,'#0d232c',11);dot(p,'#ffffff',7.5)
}
function dockHud(){
  const d=sim.dock,boat=d.mode==='boat',ride=d.mode!=='walk';
  text('stage',label('port'));
  text('mission',label('cargo')+'  '+d.delivered+'/3   ·   '+label('buoys')+'  '+d.beacons+'/5');
  text('objective',label(boat?(d.beacons===5?'boatDone':'taskBoat'):ride?(d.delivered===3?'forkDone':d.carried===null?'taskFork':'taskCrane'):'taskWalk'));
  text('backUp',(isTouch?'':'R  ·  ')+(sim.free?t(19):label('back')));
  text('use',d.near?(isTouch?'':'E  ·  ')+label(d.near):'');
  $('use').hidden=!d.near;
  text('jump',ride?label('horn'):t(4));
  $('jump').classList.remove('hot');
  $('keys').classList.remove('ready');
  const sig=lang+'-'+d.mode;
  if($('keys').dataset.dock!==sig){
    $('keys').dataset.dock=sig;
    $('keys').innerHTML='<kbd>W A S D</kbd>'+t(3)+'<kbd>E</kbd>'+label('interact')+'<kbd>SPACE</kbd>'+(ride?label('horn'):t(4))+'<kbd>C</kbd>'+label('camera')
  }
  text('hint','');$('swing').hidden=true;
  if(d.time>=hoverMap||d.time<hoverMap-.11){mapDraw(d,sim.p);hoverMap=d.time+.053}
}
function returnToCourse(){
  if(!sim.port||mode!=='play')return;
  if(sim.free){home();return}
  sim.resume();resetKeys();hud()
}
function lens(){
  if(!sim.port)return;
  const d=sim.dock;
  d.zoom=d.zoom===1?.625:d.zoom<1?1.53:1;
}
function interactNow(){
  if(!sim.port||mode!=='play')return;
  interact=true;
}
function nav(open){
  $('mobile').hidden=!open;$('toggle').setAttribute('aria-expanded',String(open));
}
function bindOrbit(){
  const view=$('view');
  view.onpointerdown=e=>{
    if(mode!=='play'||!sim.port||drag)return;
    drag={id:e.pointerId,x:e.clientX,angle:sim.dock.turn};
    view.setPointerCapture(e.pointerId)
  };
  view.onpointermove=e=>{
    if(!drag||drag.id!==e.pointerId||!sim.port||mode!=='play')return;
    sim.dock.turn=drag.angle-(e.clientX-drag.x)*.008;
  };
  view.onlostpointercapture=e=>{if(drag&&e.pointerId===drag.id)drag=null};
  view.onwheel=e=>{
    if(mode==='play'&&sim.port){
      e.preventDefault();sim.dock.zoom=ShiftSim.clamp(sim.dock.zoom+e.deltaY*.001,.56,1.64)
    }
  }
}
function hud(){
  const p=sim.p;
  if(app.dataset.port!==String(sim.port))app.dataset.port=String(sim.port);
  $('blackout').style.opacity=sim.respawn?Math.sin((sim.respawn/.54)*Math.PI)*.97:0;
  if(sim.port){dockHud();return}
  if($('keys').dataset.dock)raceKeys(sim.stage);
  text('clock',fmt(total+sim.time));
  text('nuts',sim.collected+' / '+sim.goal);
  let j=0;for(const m of $('progress').children)m.classList.toggle('done',j++<=sim.progress);
  const intro=sim.stage===2?t(isTouch?11:10):t(8+sim.stage);
  let tip=!sim.started||sim.time<2.45?intro:'';
  if(sim.stage===2){
    if(p.swing)tip=p.swing.a>.17&&p.swing.a<.76?t(37):'';
    else if(sim.anchor)tip=isTouch?t(36):t(5)+' E';
    else if(sim.started&&p.ground>=0&&[1,4].includes(p.ground))tip=t(41);
    $('hook').classList.toggle('hot',!!sim.anchor||!!p.swing);
  }
  if(sim.respawn||sim.ended)tip='';
  const a=sim.pads[p.ground];
  const edge=a&&a!==sim.finish&&!sim.anchor&&!sim.respawn&&
    Math.max((p.x-a.x)*Math.sign(p.vx)/(a.w/2),(p.z-a.z)*Math.sign(p.vz)/(a.d/2))>.5;
  $('jump').classList.toggle('hot',!!edge);$('keys').classList.toggle('ready',!!edge);
  text('hint',tip);$('swing').hidden=!p.swing;
  if(p.swing)$('swing').lastElementChild.style.left=100*ShiftSim.clamp((p.swing.a+1.18)/2.1,0,1)+'%';

}
function input(){
  const down=(...c)=>c.some(k=>keys.has(k))?1:0;
  const result={x:touch.x+down('ArrowRight','KeyD')-down('ArrowLeft','KeyA'),
    z:touch.z+down('ArrowDown','KeyS')-down('ArrowUp','KeyW'),hook:hold||down('KeyE'),jump,use:interact};
  jump=interact=false;return result;
}
let measure=0,frames=0;
function loop(ms){
  const dt=Math.min(.09,Math.max(0,(ms-then)/1000));then=ms;
  const running=mode==='play',menu=mode==='home'||mode==='help';
  if(running){
    if(!sim.ended){
      acc+=dt;
      while(acc>=ShiftSim.step){sim.update(input());acc-=ShiftSim.step}
    }else{stageWait-=dt;if(stageWait<=0)finish()}
    if(toastTime>0){toastTime-=dt;if(toastTime<=0)text('toast','')}
    hud();
  }
  if(!document.hidden){
    if((!menu||live)&&(running||(menu&&!motion)||app.dataset.dirty)){
      world.frame(dt,menu,!running&&(!menu||motion));delete app.dataset.dirty;
    }
    if(running&&!low&&dt>0){
      frames++;measure+=dt;
      if(measure>3){if(frames/measure<34){world.setQuality(.72);low=true}frames=measure=0}
    }
  }
  requestAnimationFrame(loop)
}
function on(id,fn){$(id).onclick=fn}
on('sound',()=>{enabled=!enabled;audioOn();save('audio',enabled?'yes':'no');$('sound').setAttribute('aria-pressed',enabled);play(750,990,.2)});
$('sound').setAttribute('aria-pressed',enabled);
$('lang').onchange=()=>{lang=$('lang').value;save('lang',lang);language();$('lang').blur()};
on('help',how);on('menu',home);on('pause',pause);on('proceed',()=>action());on('restart',()=>begin(practice));
on('start',()=>begin());on('explore',()=>begin(-2));
on('backUp',returnToCourse);on('use',interactNow);on('lens',lens);
on('toggle',()=>nav($('mobile').hidden));
on('showModel',()=>{
  live=!live;sim.p.previewYaw=0;app.dataset.live=String(live);$('showModel').setAttribute('aria-pressed',String(live));
  $('showModel').lastElementChild.textContent=live?label('art'):'3D';
  if(live){world.resize();world.frame(.4,true)}
});
bindOrbit();
let spin=null;
$('studio').onpointerdown=e=>{
  if(!live||mode!=='home'||e.target.closest('button'))return;
  spin={id:e.pointerId,x:e.clientX,angle:sim.p.previewYaw||0};
  $('studio').setPointerCapture(e.pointerId);
};
$('studio').onpointermove=e=>{
  if(!spin||e.pointerId!==spin.id||!live||mode!=='home')return;
  sim.p.previewYaw=spin.angle+(e.clientX-spin.x)*.012;
  if(motion)world.frame(.25,true)
};
$('studio').onlostpointercapture=()=>spin=null;
document.addEventListener('pointerdown',e=>{if(!$('mobile').hidden&&!e.target.closest('.site-header'))nav(false)});
for(const b of document.querySelectorAll('[data-go]'))b.onclick=()=>begin(Number(b.dataset.go));
$('full').hidden=!document.fullscreenEnabled;
on('full',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await app.requestFullscreen()}catch{$('full').hidden=true}});
window.addEventListener('keydown',e=>{
  if(e.target.tagName==='SELECT')return;
  if(e.metaKey||e.altKey||e.ctrlKey)return;
  const k=e.code;
  if(k==='Escape'&&!$('mobile').hidden){nav(false);$('toggle').focus();return}
  if(k==='Escape'||k==='KeyP'){
    if(!e.repeat){if(mode==='play')pause();else if(mode==='pause'||mode==='help')action()}
    return;
  }
  if(mode!=='play'){
    if(mode==='home'&&!e.repeat&&(k==='Enter'||k==='Space')&&e.target===document.body){e.preventDefault();begin()}
    return
  }
  if(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowLeft','ArrowDown','ArrowRight','Space','KeyE','KeyR','KeyC'].includes(k)){
    e.preventDefault();keys.add(k);
    if(!e.repeat&&k==='Space')jump=true;
    if(!e.repeat&&k==='KeyE'&&sim.port)interactNow();
    if(!e.repeat&&k==='KeyC'&&sim.port)lens();
    if(!e.repeat&&k==='KeyR'){
      if(sim.port)returnToCourse();
      else if(sim.respawn&&sim.pending)sim.resume();
      else if(sim.started)sim.drop(false)
    }
  }
});
window.addEventListener('keyup',e=>keys.delete(e.code));
window.addEventListener('blur',()=>{resetKeys();pause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();then=performance.now()});
document.addEventListener('pointerdown',e=>{
  if(e.pointerType==='touch'&&!isTouch){isTouch=true;app.classList.add('touch')}
},true);
function stick(e){
  if(touch.id!==e.pointerId)return;
  const b=$('stick').getBoundingClientRect();
  let x=(e.clientX-b.left)/b.width-.5,z=(e.clientY-b.top)/b.height-.5;
  const d=Math.hypot(x,z);
  if(d<.068){x=z=0}else{x/=d;z/=d}
  if(Math.abs(x)<.24){x=0;z=Math.sign(z)}
  if(Math.abs(z)<.24){z=0;x=Math.sign(x)}
  touch.x=x;touch.z=z;
  $('stick').lastElementChild.style.transform='translate('+65*x+'%,'+65*z+'%)';
}
$('stick').onpointerdown=e=>{if(touch.id!==null)return;touch.id=e.pointerId;$('stick').setPointerCapture(e.pointerId);stick(e)};
$('stick').onpointermove=stick;
$('stick').onlostpointercapture=e=>{if(e.pointerId===touch.id){touch.id=null;touch.x=touch.z=0;$('stick').lastElementChild.style.transform=''}};
$('hook').onpointerdown=e=>{hold=true;$('hook').setPointerCapture(e.pointerId)};
$('hook').onlostpointercapture=()=>hold=false;
$('jump').onpointerdown=e=>{jump=true;e.preventDefault()};
app.oncontextmenu=e=>e.preventDefault();
window.addEventListener('resize',()=>{if(world){world.resize();app.dataset.dirty='1'}});
$('view').addEventListener('webglcontextlost',e=>{e.preventDefault();pause()});
$('view').addEventListener('webglcontextrestored',()=>{app.dataset.dirty='1'});

try{
  world=new Harbor($('view'));home();requestAnimationFrame(loop)
}catch(err){$('error').hidden=false;console.error(err)}
})();
