import {createLab} from './scene.js';

const el = id => document.getElementById(id);
const station = el('station');
const records = el('records');
const trials = [
  {name:'تربة مختبر 12 · CL', quiz:[4,1,0], center:12, optimum:12.2, max:1.98, mold:2450, gravity:2.70, start:4},
  {name:'تربة الموقع 27 · CL', quiz:[42,31,16], center:14, optimum:13.7, max:1.90, mold:2600, gravity:2.72, start:5}
];
const order = [0,-2,2,-4,4];
const extraGradations = [[33,12,3],[60,45,35]];
const formatWeight = value => (Math.round(value*50)/50).toFixed(2);
const volume = 944;
const zones = ['الوسط','الأمام','اليمين','الخلف','اليسار'];
const methodNames = ['A','B','C','خارج المجال'];
let lab;
let mode = '';
let trial = trials[0];
let phase = 'idle';
let layer = 0;
let blows = [0,0,0,0,0];
let zone = 0;
let hitCount = 0;
let completed = [];
let mistakes = 0;
let note = '';
let installed = false;
let methodStep = 0;

try {
  lab = createLab(el('scene'), selectAndStrike);
} catch {
  el('scene').textContent = 'العرض الثلاثي الأبعاد يحتاج WebGL. تقدر تكمل الجولة من أزرار المحطة.';
  el('viewLabel').textContent = 'أزرار الجولة متاحة';
  el('orbit').disabled = el('overhead').disabled = true;
}
el('orbit').onclick = () => lab?.orbit();
el('overhead').onclick = () => lab?.top();
el('training').onclick = () => start('training');
el('challenge').onclick = () => start('challenge');

function start(which) {
  if (mode && phase !== 'report' && !window.confirm('تبدأ جولة جديدة؟ هتبدأ نقاط الدمك من الأول.')) return;
  mode = which;
  trial = trials[mode === 'training' ? 0 : 1];
  completed = [];
  mistakes = hitCount = layer = zone = methodStep = 0;
  blows = [0,0,0,0,0];
  installed = false;
  go('method');
  el('game').scrollIntoView();
}

function go(next, message = '') {
  phase = next;
  note = message;
  render(true);
}
function wrong(message) {
  mistakes++;
  note = message;
  render(true);
}
function current() {
  const w = trial.center + (order[completed.length] ?? 0);
  const dry = trial.max - .009*(w-trial.optimum)**2;
  const gross = Math.round(trial.mold + dry*(1+w/100)*volume);
  return {w, gross, gamma:(gross-trial.mold)/volume/(1+w/100)*9.8066};
}
function numeric(value) {
  return Number(value.trim().replace(/[٠-٩۰-۹]/g,digit => String(digit.charCodeAt(0)&15)).replace(/[٫،,]/g,'.'));
}
function button(label, action, variant = 'primary') {
  return `<button class="btn ${variant}" data-action="${action}">${label}</button>`;
}
function question(label, hint = '') {
  return `<form id="answer"><label>${label}<input inputmode="decimal" autocomplete="off" required dir="ltr"></label>${hint && mode==='training' ? `<p><small>${hint}</small></p>` : ''}<button class="btn primary">تحقّق</button></form>`;
}
function source(ref) {return `<div class="eyebrow">${ref}</div>`;}
function gradation(){return [trial.quiz,...extraGradations][methodStep];}
function methodQuestion() {
  const values = gradation();
  return source(`اختيار الطريقة · تمرين ${methodStep+1} من 3 · البنود 1.2–1.4`) + '<h2>اختَر طريقة مناسبة</h2>' +
    '<p>مواصفة المادة ما حدّدتش طريقة. اختَر أول طريقة من A ثم B ثم C تحقق حدّ التدرّج في تمرين الاختيار ده.</p>' +
    `<p>المحتجز على <bdi>4.75</bdi> مم: <bdi>${values[0]}%</bdi>، وعلى <bdi>9.5</bdi> مم: <bdi>${values[1]}%</bdi>، وعلى <bdi>19</bdi> مم: <bdi>${values[2]}%</bdi>.</p>` +
    '<div class="actions">' + methodNames.map((label,index)=>button(label,'method'+index,'soft')).join('') + '</div>';
}
function instructions() {
  const {w,gross} = current();
  const massWet = 25 + 60*(1+w/100);
  const views = {
    idle: () => '<h2>المختبر جاهز</h2><p>ابدأ بالتدريب عشان تتعلم الخطوات بالتلميحات، أو جرّب التحدّي بعينة مختلفة وحسابات من غير تلميح.</p>',
    method: methodQuestion,
    prep: () => source('تحضير العينة · 10.2 والجدول 2') + '<h2>حضّر عينة جديدة</h2>' +
      `<p>المادة التشغيلية <bdi>${trial.name}</bdi>. المحتجز على منخل 4.75 مم هو 4%، فهننفّذ الطريقة A. رطوبة البداية ${trial.start}% والمطلوب ${w}%، وكتلة الجزء الجاف في الدفعة التدريبية 2500 غ.</p>` +
      question('كام غرام ماء تضيف؟','كتلة الجاف × فرق الرطوبة ÷ 100.'),
    cure: () => source('الجدول 2') + '<h2>سيب الرطوبة تتوزّع</h2><p>العينة CL بعد الخلط. اختَر أقل مدة انتظار قبل الدمك.</p><div class="actions">' +
      button('بلا انتظار','cure0','soft') + button('3 ساعات','cure3','soft') + button('16 ساعة','cure16','soft') + '</div>',
    assembly: () => source('تركيب القالب · 10.4.1–10.4.2') + '<h2>ثبّت القالب والطوق</h2>' +
      `<p>قالب الطريقة A قطره 101.6 مم. كتلة القالب الفارغ ${trial.mold} غ، وحجمه المعاير في السيناريو ${volume} سم³. ركّبه على قاعدة صلبة، وثبّت الطوق وحاذِ جدارَه.</p>` + button('ثبّت القالب','install'),
    fill: () => source('تجهيز الطبقة · 10.4.3') + `<h2>جهّز الطبقة ${layer+1} من 5</h2><p>وزّع التربة المفككة بالتساوي داخل القالب وادمكها دكًّا خفيفًا قبل الضربات.${layer===4?' خَلّي سطح الطبقة الخامسة بعد الدمك يتجاوز أعلى القالب قليلًا، وبحد أقصى نحو 6 مم.':''}</p>` + button('افرد التربة ودكّها خفيف','fill'),
    hammer: () => source('الدمك · 10.4.3–10.4.5') + `<h2>ادمك الطبقة ${layer+1}</h2><p class="readout" id="blowCount" aria-live="polite">${count()} / 25 ضربة</p><p>اختَر منطقة على سطح القالب واضرب. في المحاكاة وزّع خمس ضربات على كل منطقة تدريبية.</p>` +
      '<div class="toolbox">' + zones.map((name,i)=>`<button class="btn soft ${zone===i?'selected':''}" data-action="zone${i}" aria-pressed="${zone===i}">${name} · ${blows[i]}/5</button>`).join('') + '</div>' +
      '<div class="actions">'+button('اضرب','strike')+(hitCount>=25?button('أكمل الضربات بتوزيع منتظم','auto','soft'):'')+'</div>',
    rim: () => source('بين الطبقات · 10.4.3') + '<h2>نظّف حواف القالب</h2><p>أزل التربة غير المدموكة الملتصقة بالجدار فوق سطح الطبقة وتخلّص منها قبل إضافة الطبقة التالية.</p>' + button('نظّف وأضف طبقة','rim'),
    collar: () => source('الطبقة الخامسة · 10.4.3 و10.4.6') + '<h2>افحص ارتفاع السطح</h2><p>سطح العينة أعلى من حافة القالب بحوالي 3 مم، ضمن الحد التدريبي. فكّ الطوق بعناية من غير ما تفكك السطح.</p>' + button('فك الطوق','collar'),
    level: () => source('التسوية · 10.4.7') + '<h2>سوِّ العينة بمسطرة معدنية</h2><p>اكشط السطح بحذر لحد ما يبقى على مستوى حافة القالب. املأ أي فراغ سطحي صغير بتربة من عملية التسوية واضغطها برفق.</p>' + button('سوِّ السطح','level'),
    weigh: () => source('الوزن · 10.4.7') + '<h2>زن القالب والتربة</h2><p>في التدريب القالب اتوزن من غير القاعدة قبل الدمك، فخد القراءة بعد الدمك بنفس الترتيب.</p>' + button('سجّل قراءة الميزان','weigh'),
    moisture: () => source('تعيين الرطوبة · 10.4.9') + '<h2>احسب رطوبة العينة</h2>' + `<p>قراءة القالب مع التربة ${gross} غ. خُد جزءًا ممثلًا من الطبقات الخمس. وعاء الرطوبة 25.00 غ، مع الجزء الرطب ${massWet.toFixed(2)} غ، ومعه بعد التجفيف إلى كتلة ثابتة 85.00 غ.</p>` +
      question('المحتوى المائي لأقرب 0.1%','فرق الكتلتين الرطبة والجافة ÷ كتلة التربة الجافة وحدها × 100.') +
      `<a target="_blank" rel="noopener" href="../?c=25&wet=${massWet.toFixed(2)}&dry=85#lab">افتح القيم في حاسبة D2216</a>`,
    density: () => source('الحساب · 11.2') + '<h2>احسب الوزن الحجمي الجاف</h2>' + `<p>القالب مع التربة ${gross} غ، القالب الفارغ ${trial.mold} غ، الحجم ${volume} سم³، والرطوبة المقاسة ${w.toFixed(1)}%.</p>` +
      question('الوزن الحجمي الجاف لأقرب 0.02 كيلو نيوتن/م³','اطرح كتلة القالب، اقسم على الحجم، اقسم على (1 + w/100)، ثم اضرب في 9.8066.'),
    next: () => source('منحنى الدمك · 11.3') + '<h2>اتسجّلت نقطة جديدة</h2><p>حضّر جزءًا جديدًا للرطوبة التالية. تابع النقاط في السجل وشوف القمة بتتكوّن إزاي.</p>' + button('حضّر النقطة التالية','next'),
    peak: () => source('قراءة منحنى الدمك · 11.3') + '<h2>اقرأ القمة</h2><p>حدّد الرطوبة عند قمة المنحنى، والوزن الحجمي الجاف المقابل لها. بعدين سلّم التقرير.</p><form id="answer"><label>الرطوبة المثلى %<input inputmode="decimal" required dir="ltr"></label><label>الوزن الحجمي الجاف الأقصى كيلو نيوتن/م³<input inputmode="decimal" required dir="ltr"></label><button class="btn primary">سلّم التقرير</button></form>',
    report: () => source('تقرير الجولة · البند 12') + '<h2>اكتملت المهمة</h2>' +
      `<p>${mistakes===0?'أداء ممتاز من أول محاولة.':'صحّحت اختياراتك وكملت التجربة.'} عدد المحاولات الخاطئة: ${mistakes}.</p><p>العينة <bdi>${trial.name}</bdi>، الطريقة A، تحضير بالترطيب لخمس عينات منفصلة. الرطوبة المثلى <bdi>${trial.optimum.toFixed(1)}%</bdi> والوزن الحجمي الجاف الأقصى <bdi>${formatWeight(trial.max*9.8066)}</bdi> كيلو نيوتن/م³.</p>` +
      '<p>المدقّ يدوي، والثقل النوعي للحبيبات مقدّر للتدريب. المار من منخل 4.75 مم هو 96% والمحتجز 4%، فلا يلزم تصحيح D4718 في السيناريو.</p>'+button('اطبع التقرير','print','soft')
  };
  return views[phase]();
}
function count(){return blows.reduce((a,b)=>a+b,0);}
function updateScene(){
  let height = .15 + layer*.21;
  if (phase==='hammer') height += .25 - count()*.0016;
  if (phase==='rim') height += .21;
  if (['collar','level','weigh','moisture','density','next','peak','report'].includes(phase)) height = phase==='collar'?1.25:1.21;
  lab?.update({height,phase,blows,zone});
}
function render(focus=false){
  el('status').dataset.phase=phase;
  el('status').textContent= mode ? `${mode==='training'?'وضع التدريب':'وضع التحدّي'} · ${phase==='method'?'اختيار الطريقة':`${completed.length} من 5 نقاط مكتملة${installed && completed.length<5?' · القالب A جاهز':''}`}` : 'اختَر وضع اللعب';
  station.innerHTML=instructions() + (note?`<p class="callout" role="status">${note}</p>`:'');
  if (focus) {
    const heading=station.querySelector('h2');
    heading.tabIndex=-1;
    heading.focus({preventScroll:true});
  }
  updateScene();
  renderRecords();
}
function selectAndStrike(newZone){
  if (phase!=='hammer') return;
  zone=newZone;
  if (blows[zone]===5) {
    note='المنطقة دي أخدت نصيبها. اختَر منطقة ثانية عشان تحافظ على توزيع الدمك.';
    updateHammer();
    return;
  }
  blows[zone]++;
  hitCount++;
  lab?.strike();
  if (count()===25) go(layer===4?'collar':'rim','تم تسجيل 25 ضربة بتغطية كاملة للسطح.');
  else {
    note='';
    if (blows[zone]===5) zone=blows.findIndex(n=>n<5);
    updateHammer();
  }
}
function updateHammer(){
  el('blowCount').textContent=`${count()} / 25 ضربة`;
  station.querySelectorAll('[data-action^="zone"]').forEach((control,index)=>{
    control.textContent=`${zones[index]} · ${blows[index]}/5`;
    control.classList.toggle('selected',zone===index);
    control.setAttribute('aria-pressed',zone===index);
  });
  let feedback=station.querySelector('.callout');
  if (!feedback) {
    feedback=document.createElement('p');
    feedback.className='callout';
    feedback.setAttribute('role','status');
    station.append(feedback);
  }
  feedback.hidden=!note;
  feedback.textContent=note;
  updateScene();
}
function checkMethod(index){
  const [a,b,c]=gradation();
  const correct=c>30?3:a<=25?0:b<=25?1:2;
  if (index!==correct) return wrong('راجع حدود المحتجز لكل منخل. لو المادة تنطبق عليها أكتر من طريقة، التمرين يطلب أول طريقة مستوفية بالترتيب المعروض.');
  const feedback=['A تستوفي حدّ منخل 4.75 مم.','B تستوفي حدّ 9.5 مم بينما A تتجاوز حدّها.','C تستوفي حدّ 19 مم بينما A وB تتجاوزان حدّيهما.','المحتجز على 19 مم أكبر من 30%، فالعينة خارج المجال.'][correct];
  methodStep++;
  if (methodStep < 3) return go('method', 'صحيح. '+feedback);
  go('prep','صحيح. '+feedback+' هنبدأ الدمك على العينة التشغيلية المناسبة للطريقة A.');
}
station.addEventListener('click',event=>{
  const action=event.target.closest('[data-action]')?.dataset.action;
  if (!action) return;
  if (action.startsWith('method')) return checkMethod(Number(action.at(-1)));
  if (action.startsWith('zone')) {zone=Number(action.at(-1));return updateHammer();}
  const actions={
    cure0:()=>wrong('عدم اشتراط وقت انتظار يخص GW وGP وSW وSP. العينة الحالية CL.'),
    cure3:()=>wrong('ثلاث ساعات حد أدنى لـGM وSM. العينة الحالية CL.'),
    cure16:()=>go('assembly','تمت محاكاة مرور 16 ساعة بعد الترطيب.'),
    install:()=>{installed=true;go('fill');},
    fill:()=>{blows=[0,0,0,0,0];zone=0;go('hammer');},
    strike:()=>selectAndStrike(zone),
    auto:()=>{blows=[5,5,5,5,5];lab?.strike();go(layer===4?'collar':'rim','تم تسريع الضربات المتبقية مع توزيعها على السطح.');},
    rim:()=>{layer++;go('fill');},
    collar:()=>go('level'),
    level:()=>go('weigh'),
    weigh:()=>go('moisture'),
    next:()=>{layer=zone=0;blows=[0,0,0,0,0];installed=false;go('prep');},
    print:()=>window.print()
  };
  actions[action]?.();
});
station.addEventListener('submit',event=>{
  event.preventDefault();
  const values=[...event.target.querySelectorAll('input')].map(input=>numeric(input.value));
  const [value,weight]=values;
  if (!values.every(Number.isFinite) || values.some((v,i)=>!event.target.querySelectorAll('input')[i].value.trim())) return wrong('أدخل رقمًا صالحًا.');
  const point=current();
  if (phase==='prep') {
    if (Math.abs(value-25*(point.w-trial.start))>.1) return wrong('راجع فرق الرطوبة المطلوبة عن رطوبة البداية، واستخدم كتلة التربة الجافة.');
    return go('cure');
  }
  if (phase==='moisture') {
    if (Math.abs(value-point.w)>.049) return wrong('احسب الماء من فرق الوزنين، ثم اطرح الوعاء من الكتلة الجافة قبل القسمة.');
    return go('density');
  }
  if (phase==='density') {
    if (Math.abs(value-point.gamma)>.025) return wrong('ابدأ بطرح القالب، وحوّل الرطوبة من نسبة مئوية إلى كسر عشري قبل حساب الوزن الحجمي الجاف.');
    completed.push(point);
    return go(completed.length===5?'peak':'next');
  }
  if (phase==='peak') {
    if (Math.abs(value-trial.optimum)>.31 || Math.abs(weight-trial.max*9.8066)>.09) return wrong('قرّب القراءة من قمة المنحنى البنفسجي باستخدام تدريج المحورين.');
    go('report');
  }
});
function renderRecords(){
  records.hidden=!completed.length;
  if (records.hidden) return;
  const sorted=[...completed].sort((a,b)=>a.w-b.w);
  records.innerHTML='<h2>سجل نقاط الدمك</h2><div class="table-scroll"><table><thead><tr><th>الرطوبة %</th><th>القالب مع الرطب (غ)</th><th>الوزن الحجمي الجاف (كيلو نيوتن/م³)</th></tr></thead><tbody>'+
    sorted.map(({w,gross,gamma})=>`<tr><td>${w.toFixed(1)}</td><td>${gross}</td><td>${formatWeight(gamma)}</td></tr>`).join('')+
    '</tbody></table></div>'+drawChart(sorted);
}
function drawChart(points){
  const left=trial.center-5;
  const right=trial.center+5;
  const min=15, max=23;
  const x=w=>65+(w-left)/(right-left)*525;
  const y=g=>255-(g-min)/(max-min)*219;
  const curve=w=>9.8066*(trial.max-.009*(w-trial.optimum)**2);
  const saturated=w=>9.8066*trial.gravity/(1+w/100*trial.gravity);
  function path(fn,start,end){
    return Array.from({length:61},(_,i)=>{
      const w=start+(end-start)*i/60;
      return `${i?'L':'M'}${x(w).toFixed(2)} ${y(fn(w)).toFixed(2)}`;
    }).join(' ');
  }
  return `<svg class="chart" viewBox="0 0 625 305" role="img" aria-label="منحنى الدمك ونقاط القياس ومنحنى التشبّع الكامل"><g font-size="11" font-family="Arial" direction="ltr" fill="#3f265a">
    ${Array.from({length:11},(_,i)=>`<line x1="${x(left+i)}" x2="${x(left+i)}" y1="36" y2="255" stroke="#e5dcf1"/><text x="${x(left+i)}" y="272" text-anchor="middle">${left+i}</text>`).join('')}
    ${Array.from({length:max-min+1},(_,i)=>`<line x1="65" x2="590" y1="${y(min+i)}" y2="${y(min+i)}" stroke="#e5dcf1"/><text x="55" y="${y(min+i)+4}" text-anchor="end">${min+i}</text>`).join('')}
    <text x="65" y="22">kN/m³</text><text x="327" y="293" text-anchor="middle">w (%)</text>
    <path d="M65 36V255H590" fill="none" stroke="#57406e"/>
    <path d="${path(saturated,left,right)}" fill="none" stroke="#187879" stroke-width="2.2" stroke-dasharray="6 4"/>
    ${points.length===5?`<path d="${path(curve,points[0].w,points.at(-1).w)}" fill="none" stroke="#6738ac" stroke-width="3"/>`:''}
    ${points.map(({w,gamma})=>`<circle cx="${x(w)}" cy="${y(gamma)}" r="5" fill="#6738ac"><title>${w}% · ${formatWeight(gamma)} kN/m³</title></circle>`).join('')}
    ${phase==='report'?`<circle cx="${x(trial.optimum)}" cy="${y(trial.max*9.8066)}" r="6" fill="#e5b851" stroke="#392057"/>`:''}
    </g></svg><p><small>البنفسجي لنقاط الدمك والمنحنى التدريبي، والمتقطع لمنحنى التشبّع 100% عند <bdi>Gₛ = ${trial.gravity.toFixed(2)}</bdi>.</small></p>`;
}
render();
