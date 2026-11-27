const DATA = {
mcq: [
{q:"ما القيمة التي سيتم تخزينها في المتغير x بعد تنفيذ الكود؟",code:"let x = 5;\nx = 10;",options:["5","10","15","0"],answer:1},
{q:"ما ناتج تنفيذ الكود التالي؟",code:"let a = 4;\nlet b = 3;\nconsole.log(a + b);",options:["7","12","43","1"],answer:0},
{q:"ماذا يحدث إذا كانت قيمة age تساوي 18؟",code:'let age = 18;\n\nif (age >= 18) {\n    console.log("Yes");\n} else {\n    console.log("No");\n}',options:["يطبع Yes","يطبع No","لا يطبع شيئًا","يحدث خطأ دائمًا"],answer:0},
{q:"كم مرة سيتم تنفيذ أمر الطباعة؟",code:"for (let i = 0; i < 3; i++) {\n    console.log(i);\n}",options:["مرة واحدة","مرتين","3 مرات","4 مرات"],answer:2},
{q:"ما نتيجة التعبير 10 > 5؟",code:"10 > 5",options:["false","true","10","5"],answer:1},
{q:"ما الناتج؟",code:"let x = 2;\nlet y = 5;\n\nx = x + y;\ny = x - 1;\n\nconsole.log(y);",options:["4","6","7","5"],answer:1},
{q:"ما الذي سيتم طباعته؟",code:'let x = 8;\n\nif (x > 5 && x < 10) {\n    console.log("A");\n} else {\n    console.log("B");\n}',options:["A","B","A و B","لا شيء"],answer:0},
{q:"ما ناتج الكود؟",code:"let sum = 0;\n\nfor (let i = 1; i <= 4; i++) {\n    sum = sum + i;\n}\n\nconsole.log(sum);",options:["4","6","10","16"],answer:2},
{q:"ما ناتج الكود التالي؟",code:"console.log(15 / 3);",options:["3","4","5","6"],answer:2},
{q:"ما الناتج؟",code:'let x = 7;\n\nif (x > 5) {\n    if (x < 10) {\n        console.log("A");\n    }\n} else {\n    console.log("B");\n}',options:["A","B","A و B","خطأ برمجي"],answer:0},
{q:"ما القيمة النهائية لـ x؟",code:"let x = 3;\n\nx++;\nx++;\nx--;\n\nconsole.log(x);",options:["2","3","4","5"],answer:2},
{q:"ما الناتج؟",code:"let x = 1;\n\nwhile (x < 4) {\n    x++;\n}\n\nconsole.log(x);",options:["3","4","5","1"],answer:1},
{q:"ما نتيجة التعبير 5 == '5' في JavaScript؟",code:'5 == "5"',options:["true","false","5","خطأ نحوي"],answer:0},
{q:"ما الناتج؟",code:"let x = 10;\nlet y = 2;\n\nx = x / y;\nx = x + 3;\n\nconsole.log(x);",options:["5","8","7","13"],answer:1},
{q:"ما الأرقام التي سيتم طباعتها؟",code:"for (let i = 1; i <= 5; i++) {\n    if (i % 2 == 0) {\n        console.log(i);\n    }\n}",options:["1 و3 و5","2 و4","1 و2 و3 و4 و5","0 و2 و4"],answer:1},
{q:"ما الناتج النهائي؟",code:"let a = 1;\n\nfor (let i = 1; i <= 3; i++) {\n    a = a + i;\n}\n\nconsole.log(a);",options:["4","5","6","7"],answer:3},
{q:"كم مرة سيتم تنفيذ أمر الطباعة؟",code:"for (let i = 1; i <= 3; i++) {\n    for (let j = 1; j <= 2; j++) {\n        console.log(i + j);\n    }\n}",options:["3 مرات","5 مرات","6 مرات","9 مرات"],answer:2},
{q:"ما الناتج؟",code:'let x = 12;\n\nif (x % 3 == 0 && x % 2 == 0) {\n    console.log("A");\n} else if (x % 3 == 0) {\n    console.log("B");\n} else {\n    console.log("C");\n}',options:["A","B","C","A و B"],answer:0},
{q:"ما الناتج النهائي؟",code:"let x = 3;\nlet y = 2;\n\nif (x + y > 4) {\n    x = x + 2;\n}\n\nconsole.log(x);",options:["3","4","5","6"],answer:2},
{q:"ما ناتج الكود التالي؟",code:"let x = 2;\n\nif (x < 5) {\n    x = x + 2;\n}\n\nconsole.log(x);",options:["2","3","5","4"],answer:3}
],

tf: [
{q:"يمكن استخدام المتغير لتخزين قيمة وتغييرها أثناء تنفيذ البرنامج.",answer:true},
{q:"التعبير 10 < 3 نتيجته true.",answer:false},
{q:"الحلقة for يمكن استخدامها لتنفيذ مجموعة أوامر عدة مرات.",answer:true},
{q:"عند تنفيذ x++ فإن قيمة x تنقص بمقدار واحد.",answer:false},
{q:"الشرط if يُستخدم لاتخاذ قرار بناءً على تحقق شرط معين.",answer:true},
{q:"التعبير A && B يكون صحيحًا إذا كان أحد الشرطين فقط صحيحًا.",answer:false},
{q:"في الحلقة التالية سيتم تنفيذ أمر الطباعة 5 مرات: for (let i = 0; i < 5; i++) { console.log(i); }",answer:true},
{q:"إذا كانت قيمة x تساوي 5، فإن الكود if (x == 5) سيطبع A.",answer:true},
{q:"إذا كانت قيمة x تساوي 3، فإن الكود التالي سيطبع 10 بعد تنفيذ الشروط.",answer:true},
{q:"يمكن أن تحتوي الحلقة التكرارية على شرط if بداخلها لتنفيذ أوامر في حالات معينة فقط.",answer:true}
]
};

const KEY = 'AIS_UNIT1_LESSON3_MOBILE_V1';

const $ = id => document.getElementById(id);

const start = $('start');
const exam = $('exam');
const result = $('result');
const submit = $('submit');
const startBtn = $('startBtn');
const submitBtn = $('submitBtn');
const retry = $('retry');
const attempt = $('attempt');
const pt = $('pt');
const pp = $('pp');
const pb = $('pb');
const hint = $('hint');
const score = $('score');
const ms = $('ms');
const ts = $('ts');
const pct = $('pct');
const student = $('student');

function load(){
  try{
    return JSON.parse(localStorage.getItem(KEY)) ||
      {open:0,attempt:0,history:[],students:{}};
  }catch(e){
    return {open:0,attempt:0,history:[],students:{}};
  }
}

let S = load();
S.open = (S.open || 0) + 1;
S.students = S.students || {};
S.history = S.history || [];
S.attempt = S.attempt || 0;

function save(){
  try{
    localStorage.setItem(KEY,JSON.stringify(S));
  }catch(e){}
}

save();

$('notice').innerHTML =
  S.open === 1
  ? '🎉 دي أول مرة تفتح الامتحان على المتصفح ده.'
  : `✨ دي المرة رقم ${S.open} اللي اتفتح فيها الامتحان على المتصفح ده.`;

let cur = 0;
let submitted = false;
let stu = {name:'طالب',group:''};

const letters = ['أ','ب','جـ','د'];

function esc(s){
  return String(s).replace(/[&<>"']/g,c=>({
    '&':'&amp;',
    '<':'&lt;',
    '>':'&gt;',
    '"':'&quot;',
    "'":'&#39;'
  }[c]));
}

function render(){
  const a = $('mc');
  const b = $('tf');

  a.innerHTML = '';
  b.innerHTML = '';

  DATA.mcq.forEach((x,i)=>{
    let d = document.createElement('div');
    d.className = 'q';
    d.dataset.type = 'm';
    d.dataset.i = i;

    d.innerHTML = `
      <div class="qh">
        <div class="num">${i+1}</div>
        <div>
          ${esc(x.q)}
          ${x.code ? `<pre class="codebox"><code>${esc(x.code)}</code></pre>` : ''}
        </div>
      </div>
      <div class="opts">
        ${x.options.map((o,j)=>`
          <label class="opt">
            <input type="radio" name="m${i}" value="${j}">
            <span><b>${letters[j]}-</b> ${esc(o)}</span>
          </label>
        `).join('')}
      </div>
      <div class="feed"></div>
    `;

    a.appendChild(d);
  });

  DATA.tf.forEach((x,i)=>{
    let d = document.createElement('div');
    d.className = 'q';
    d.dataset.type = 't';
    d.dataset.i = i;

    d.innerHTML = `
      <div class="qh">
        <div class="num">${i+21}</div>
        <div>${esc(x.q)}</div>
      </div>
      <div class="tfopts">
        <label class="opt">
          <input type="radio" name="t${i}" value="true">
          <span>صح ✔️</span>
        </label>
        <label class="opt">
          <input type="radio" name="t${i}" value="false">
          <span>خطأ ✖️</span>
        </label>
      </div>
      <div class="feed"></div>
    `;

    b.appendChild(d);
  });

  document.querySelectorAll('input[type=radio]').forEach(x=>{
    x.addEventListener('change',progress);
  });
}

function answered(){
  let n = 0;
  document.querySelectorAll('.q').forEach(q=>{
    if(q.querySelector('input:checked'))n++;
  });
  return n;
}

function progress(){
  let n = answered();
  let p = Math.round(n/30*100);

  pt.textContent = `${n} من 30`;
  pp.textContent = `${p}%`;
  pb.style.width = p + '%';

  hint.textContent =
    n === 30
    ? '🎉 تم حل جميع الأسئلة — يمكنك التسليم.'
    : `📝 متبقي ${30-n} سؤال بدون إجابة.`;
}

function begin(){
  stu = {
    name:$('name').value.trim() || 'طالب',
    group:$('group').value.trim()
  };

  let k = (stu.name+'|'+stu.group).toLowerCase();

  S.students[k] = (S.students[k]||0)+1;
  cur = S.students[k];
  S.attempt++;
  save();

  submitted = false;

  start.classList.add('hidden');
  exam.classList.remove('hidden');
  attempt.textContent = `المحاولة ${cur}`;

  result.style.display = 'none';
  submit.style.display = 'block';

  render();
  progress();

  window.scrollTo({top:0,behavior:'smooth'});
}

function grade(){
  let n = answered();

  if(n<30 && !confirm(`متبقي ${30-n} سؤال. هل تريد التسليم؟`))
    return;

  if(submitted)return;
  submitted = true;

  let m = 0,t = 0;

  document.querySelectorAll('.q[data-type=m]').forEach(q=>{
    let i = +q.dataset.i;
    let x = DATA.mcq[i];
    let c = q.querySelector('input:checked');
    let v = c ? +c.value : null;
    let ops = [...q.querySelectorAll('.opt')];

    ops[x.answer].classList.add('good');

    if(v === x.answer){
      m++;
      q.classList.add('correct');
      q.querySelector('.feed').textContent = '✔️ إجابة صحيحة.';
    }else{
      q.classList.add('wrong');
      if(v!==null)ops[v].classList.add('bad');
      q.querySelector('.feed').textContent =
        `الإجابة الصحيحة: ${letters[x.answer]} — ${x.options[x.answer]}`;
    }

    q.querySelectorAll('input').forEach(z=>z.disabled=true);
  });

  document.querySelectorAll('.q[data-type=t]').forEach(q=>{
    let i = +q.dataset.i;
    let x = DATA.tf[i];
    let c = q.querySelector('input:checked');
    let v = c ? c.value === 'true' : null;
    let ops = [...q.querySelectorAll('.opt')];
    let ci = x.answer ? 0 : 1;

    ops[ci].classList.add('good');

    if(v === x.answer){
      t++;
      q.classList.add('correct');
      q.querySelector('.feed').textContent = '✔️ إجابة صحيحة.';
    }else{
      q.classList.add('wrong');
      if(v!==null)ops[v?0:1].classList.add('bad');
      q.querySelector('.feed').textContent =
        `الإجابة الصحيحة: ${x.answer?'صح':'خطأ'}`;
    }

    q.querySelectorAll('input').forEach(z=>z.disabled=true);
  });

  let total = m+t;
  let p = Math.round(total/30*100);

  score.textContent = `${total} / 30`;
  ms.textContent = `${m} / 20`;
  ts.textContent = `${t} / 10`;
  pct.textContent = p+'%';

  student.textContent =
    `${stu.name}${stu.group?' — الفصل '+stu.group:''} — المحاولة رقم ${cur}`;

  result.style.display = 'block';
  submit.style.display = 'none';

  S.history.push({
    attempt:cur,
    open:S.open,
    name:stu.name,
    group:stu.group,
    score:total,
    date:new Date().toISOString()
  });

  save();

  result.scrollIntoView({behavior:'smooth'});
}

function again(){
  if(!confirm('هتبدأ محاولة جديدة. متأكد؟'))return;

  let k = (stu.name+'|'+stu.group).toLowerCase();
  S.students[k] = (S.students[k]||cur)+1;
  cur = S.students[k];
  S.attempt++;
  save();

  submitted = false;
  attempt.textContent = `المحاولة ${cur}`;

  result.style.display = 'none';
  submit.style.display = 'block';

  render();
  progress();

  window.scrollTo({top:0,behavior:'smooth'});
}

startBtn.onclick = begin;
submitBtn.onclick = grade;
retry.onclick = again;