const TODAY = new Date(2026,6,27);
const d = (y,m,day)=>new Date(y,m-1,day);
const fmt = dt => dt.toLocaleDateString('ru-RU',{day:'2-digit',month:'2-digit',year:'numeric'});
const dayDiff = (a,b)=>Math.round((new Date(a.getFullYear(),a.getMonth(),a.getDate())
                                 - new Date(b.getFullYear(),b.getMonth(),b.getDate()))/864e5);
const plural=(n,f)=>{const m=n%10,h=n%100;return f[(m===1&&h!==11)?0:(m>=2&&m<=4&&(h<10||h>=20))?1:2]};

let seq = 100;
let tasks = [
  { id:1, title:'Забрать акт сверки у Ивановой (ФЛП)', prio:'urgent', due:d(2026,7,24),
    status:'open', author:'Лаца Е. Л.', desc:'Акт за июнь. Обещала оставить на ресепшене, но пока нет.',
    extensions:1, network:false, files:[],
    log:[
      {act:'created', who:'Лаца Е. Л.', at:'22.07.2026, 09:14'},
      {act:'extended', who:'Лаца Е. Л.', at:'23.07.2026, 18:02', from:'23.07.2026', to:'24.07.2026',
       c:'Не приехала, перенесли на завтра'},
      {act:'commented', who:'Гринько О. В.', at:'25.07.2026, 11:30', c:'Звонила, обещает на следующей неделе'}
    ]},
  { id:2, title:'Заказать картриджи для принтера', prio:'normal', due:d(2026,7,25),
    status:'open', author:'Гринько О. В.', desc:'Чёрный HP 106A, два штуки. Остался один запасной.',
    extensions:0, network:false, files:[], log:[{act:'created', who:'Гринько О. В.', at:'21.07.2026, 16:40'}]},
  { id:3, title:'Сдать инкассацию за неделю', prio:'urgent', due:d(2026,7,27),
    status:'open', author:'Лаца Е. Л.', desc:'Касса за 21–27 июля. Передать лично руководству.',
    extensions:0, network:false, files:[], log:[{act:'created', who:'Лаца Е. Л.', at:'27.07.2026, 08:50'}]},
  { id:4, title:'Позвонить семье Коваленко по оплате за август', prio:'important', due:d(2026,7,27),
    status:'in_progress', author:'Гринько О. В.',
    desc:'Отсрочка до 30 июля, заявление приложено. Уточнить, платят ли за двоих.',
    extensions:0, network:false, files:['zayavlenie-kovalenko.pdf'],
    log:[{act:'created', who:'Гринько О. В.', at:'24.07.2026, 12:05'},
         {act:'status', who:'Лаца Е. Л.', at:'27.07.2026, 10:12', from:'Открыта', to:'В работе'}]},
  { id:5, title:'Собрать медкнижки новых педагогов', prio:'important', due:d(2026,7,31),
    status:'in_progress', author:'Кириленко Е.', desc:'Трое новых с сентября. Сроки действия проверить.',
    extensions:0, network:false, files:[], log:[{act:'created', who:'Кириленко Е.', at:'20.07.2026, 15:22'}]},
  { id:6, title:'Обновить стенд с расписанием на новый год', prio:'normal', due:d(2026,8,25),
    status:'open', author:'Кириленко Е.', desc:'Макет пришлём до 15 августа. Печать за счёт филиала.',
    extensions:0, network:true, files:[], log:[{act:'created', who:'Кириленко Е.', at:'26.07.2026, 10:00'}]},
  { id:7, title:'Проверить кондиционер в 3 кабинете', prio:'normal', due:d(2026,8,3),
    status:'open', author:'Лаца Е. Л.', desc:'Педагоги жалуются на шум. Вызвать мастера, если не поможет чистка.',
    extensions:0, network:false, files:[], log:[{act:'created', who:'Лаца Е. Л.', at:'26.07.2026, 17:45'}]},
  { id:8, title:'Сверка безнала за 20 число', prio:'important', due:d(2026,7,27),
    status:'done', author:'Лаца Е. Л.', desc:'Выписка от руководства, период 11–20 июля.',
    extensions:0, network:false, files:[], result:'Сверено 34 платежа, два зависших передала руководству.',
    log:[{act:'created', who:'Лаца Е. Л.', at:'21.07.2026, 09:00'},
         {act:'closed', who:'Лаца Е. Л.', at:'27.07.2026, 11:48',
          c:'Сверено 34 платежа, два зависших передала руководству.'}]},
  { id:9, title:'Уточнить у Гончаренко — платят за двоих или только за старшего', prio:'important',
    due:d(2026,7,28), status:'open', author:'Лаца Е. Л.',
    desc:'Долг 5 650 ₴ за август. В прошлом году платили за обоих детей.',
    extensions:0, network:false, files:[],
    log:[{act:'created', who:'Лаца Е. Л.', at:'27.07.2026, 09:30'}]},
  { id:10, title:'Заказать тетради Solutions Pre-Int — осталось 3', prio:'important',
    due:d(2026,7,30), status:'open', author:'Гринько О. В.',
    desc:'В сентябре стартуют две новые группы, нужно минимум 20 штук.',
    extensions:0, network:false, files:[],
    log:[{act:'created', who:'Гринько О. В.', at:'27.07.2026, 13:58'}]},
  { id:11, title:'Обзвонить заявки на пробное с сайта за неделю', prio:'normal',
    due:d(2026,8,1), status:'in_progress', author:'Лаца Е. Л.',
    desc:'Выгрузить из формы, обзвонить, записать на тест уровня.',
    extensions:0, network:false, files:[],
    log:[{act:'created', who:'Лаца Е. Л.', at:'25.07.2026, 10:10'},
         {act:'commented', who:'Лаца Е. Л.', at:'26.07.2026, 15:40', c:'Обзвонила 6 из 11'}]},
  { id:12, title:'Проверить договоры педагогов на новый учебный год', prio:'normal',
    due:d(2026,8,20), status:'open', author:'Кириленко Е.',
    desc:'Список из личных дел, отметить недостающие подписи.',
    extensions:0, network:true, files:[],
    log:[{act:'created', who:'Кириленко Е.', at:'26.07.2026, 11:15'}]},
  { id:13, title:'Отменить бронь зала на субботу', prio:'normal', due:d(2026,7,23),
    status:'cancelled', author:'Гринько О. В.',
    desc:'Планировали открытый урок, перенесли на сентябрь.',
    extensions:0, network:false, files:[],
    log:[{act:'created', who:'Гринько О. В.', at:'20.07.2026, 14:00'},
         {act:'cancelled', who:'Лаца Е. Л.', at:'22.07.2026, 16:30',
          c:'Мероприятие перенесли на сентябрь'}]}
];

const PRIO = {urgent:'Срочная', important:'Важная', normal:'Обычная'};
const ST = {
  overdue:{l:'Просрочена',c:'st-overdue'}, today:{l:'Срок сегодня',c:'st-today'},
  in_progress:{l:'В работе',c:'st-progress'}, open:{l:'Открыта',c:'st-open'},
  done:{l:'Выполнена',c:'st-done'}, cancelled:{l:'Отменена',c:'st-cancelled'}
};
const ORDER = {overdue:0, today:1, in_progress:2, open:3, done:4, cancelled:5};
const PRIO_W = {urgent:0, important:1, normal:2};

function derive(t){
  if(t.status==='cancelled') return 'cancelled';
  if(t.status==='done') return 'done';
  const n = dayDiff(t.due, TODAY);
  if(n < 0) return 'overdue';
  if(n === 0) return 'today';
  return t.status==='in_progress' ? 'in_progress' : 'open';
}
function dueNote(t, s){
  const n = dayDiff(t.due, TODAY);
  if(s==='done'||s==='cancelled') return '';
  if(n < 0){const k=-n; return `${k} ${plural(k,['день','дня','дней'])} назад`;}
  if(n === 0) return 'сегодня';
  if(n === 1) return 'завтра';
  return `через ${n} ${plural(n,['день','дня','дней'])}`;
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function sorted(){
  return [...tasks].sort((a,b)=>{
    const sa=derive(a), sb=derive(b);
    if(ORDER[sa]!==ORDER[sb]) return ORDER[sa]-ORDER[sb];
    if(sa!=='done'&&sa!=='cancelled'&&+a.due!==+b.due) return a.due-b.due;
    return PRIO_W[a.prio]-PRIO_W[b.prio];
  });
}

function render(){
  const list = sorted().slice(0,8);
  const rows = document.getElementById('rows');
  if(!list.length){ rows.innerHTML = '<tr><td colspan="4" class="empty">Задач на сегодня нет</td></tr>'; return; }
  rows.innerHTML = list.map(t=>{
    const s = derive(t), st = ST[s];
    const closed = (s==='done'||s==='cancelled');
    const note = dueNote(t,s);
    return `<tr class="${s==='overdue'?'is-overdue':''} ${closed?'is-closed':''}">
      <td class="c-title">
        <div class="tline">
          <span class="prio prio-${t.prio}" title="${PRIO[t.prio]}"></span>
          <div class="ttext">
            <button class="tname" onclick="openCard(${t.id})">${esc(t.title)}</button>${t.network?'<span class="tag-net">сеть</span>':''}
            <div class="tmeta">${esc(t.author)}${t.extensions?`<span class="sep">·</span>продлений: <span class="num">${t.extensions}</span>`:''}</div>
          </div>
        </div>
      </td>
      <td class="opt c-state"><span class="st ${st.c}"><i></i>${st.l}</span></td>
      <td class="c-due c-when"><span class="num">${fmt(t.due)}</span>${note?`<span class="ago">${note}</span>`:''}</td>
      <td class="c-act">${closed ? '' : `<span class="acts">
        <button class="btn btn-sm btn-quiet" onclick="act('extend',${t.id})">Продлить</button>
        <button class="btn btn-sm btn-quiet" onclick="act('comment',${t.id})">Комментарий</button>
        <button class="btn btn-sm btn-quiet" onclick="act('close',${t.id})">Закрыть</button>
        <button class="btn btn-sm btn-quiet danger" onclick="act('cancel',${t.id})">Отменить</button>
      </span>`}</td>
    </tr>`;
  }).join('');
  const ttot=document.getElementById('t-total'); if(ttot) ttot.textContent=tasks.length;
  document.getElementById('c-over').textContent=tasks.filter(t=>derive(t)==='overdue').length;
  document.getElementById('c-today').textContent = tasks.filter(t=>derive(t)==='today').length;
}

/* ---------- карточка ---------- */
const LOG_L = {created:'создала задачу', commented:'оставила комментарий', extended:'продлила срок',
               status:'изменила состояние', closed:'закрыла задачу', cancelled:'отменила задачу',
               reopened:'переоткрыла задачу', attached:'приложила файл'};
let cardId = null;

function openCard(id){
  cardId = id;
  const t = tasks.find(x=>x.id===id), s = derive(t), st = ST[s];
  const closed = (s==='done'||s==='cancelled');
  document.querySelector('#ov-card .sheet').innerHTML = `
    <div class="sheet-head">
      <div class="sheet-top">
        <span class="prio prio-${t.prio}" style="margin-top:8px" title="${PRIO[t.prio]}"></span>
        <h3 id="card-title">${esc(t.title)}${t.network?'<span class="tag-net">сеть</span>':''}</h3>
        <button class="sheet-close" onclick="closeCard()" aria-label="Закрыть">×</button>
      </div>
      <div class="sheet-sub">
        <span class="st ${st.c}"><i></i>${st.l}</span>
        <span>Срок <b class="num">${fmt(t.due)}</b></span>
        <span>Приоритет <b>${PRIO[t.prio].toLowerCase()}</b></span>
        <span>Поставила <b>${esc(t.author)}</b></span>
        ${t.extensions?`<span>Продлений <b class="num">${t.extensions}</b></span>`:''}
      </div>
    </div>
    <div class="sheet-body">
      ${t.desc?`<div class="field-label">Описание</div><p class="desc">${esc(t.desc)}</p>`:''}
      ${t.files.length?`<div class="field-label">Вложения</div><div class="files">${
        t.files.map(f=>`<span class="file">${esc(f)}</span>`).join('')}</div>`:''}
      <div class="field-label">Журнал</div>
      <div class="log">${t.log.map(e=>`
        <div class="log-item ${e.act!=='commented'?'is-key':''}">
          <span class="log-mark"></span>
          <div class="log-b">
            <div class="log-h"><b>${esc(e.who)}</b> ${LOG_L[e.act]||e.act}</div>
            <div class="log-t num">${e.at}</div>
            ${e.from?`<div class="log-diff"><s>${e.from}</s> → ${e.to}</div>`:''}
            ${e.c?`<div class="log-c">${esc(e.c)}</div>`:''}
          </div>
        </div>`).join('')}</div>
      ${closed?'':`<div class="reply">
        <input id="quick" placeholder="Написать комментарий" onkeydown="if(event.key==='Enter')quickSend()">
        <button class="btn" onclick="quickSend()">Отправить</button>
      </div>`}
    </div>
    ${closed?`<div class="sheet-foot">
        <button class="btn" onclick="act('reopen',${t.id})">Переоткрыть</button>
        <div class="right"><button class="btn" onclick="closeCard()">Закрыть окно</button></div>
      </div>`:`<div class="sheet-foot">
        <button class="btn" onclick="act('extend',${t.id})">Продлить срок</button>
        <button class="btn btn-pri" onclick="act('close',${t.id})">Закрыть задачу</button>
        <div class="right"><button class="btn btn-danger" onclick="act('cancel',${t.id})">Отменить задачу</button></div>
      </div>`}`;
  document.getElementById('ov-card').classList.add('open');
}
function closeCard(){ document.getElementById('ov-card').classList.remove('open'); cardId=null; }
function quickSend(){
  const i = document.getElementById('quick');
  if(!i.value.trim()) return;
  logAdd(cardId,'commented',i.value.trim());
  openCard(cardId); render(); toast('Комментарий добавлен');
}

/* ---------- действия ---------- */
function logAdd(id, act, c, extra){
  const t = tasks.find(x=>x.id===id);
  t.log.push(Object.assign({act, who:'Лаца Е. Л.', at:nowStr(), c}, extra||{}));
}
function nowStr(){
  return fmt(TODAY)+', '+new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});
}

const PAY_MONEY = n => n.toLocaleString('ru-RU',{minimumFractionDigits:0,maximumFractionDigits:2})+' ₴';
const payIso = () => { const d = viewDate(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
const payFams = () => [...new Set([...debtors.map(d=>d.fam),'Бондаренко','Савченко','Кравченко','Олейник','Руденко'])].sort((a,b)=>a.localeCompare(b,'ru'));
let payPick = '', payAct = -1, payShown = [];
const payFamExact = v => payFams().find(f => f.toLowerCase() === v.trim().toLowerCase()) || '';
function payFamHint(){
  const d = debtors.find(x=>x.fam===payPick), h = document.getElementById('pay-fam-hint');
  h.innerHTML = d ? 'Долг за '+d.month+': <span class="num">'+money(d.sum)+'</span>' : '';
}
function payFamDraw(){
  const ul = document.getElementById('ac-list'), inp = document.getElementById('v1'), n = inp.value.trim().length;
  if(!n){ ul.hidden = true; inp.setAttribute('aria-expanded','false'); return; }
  ul.innerHTML = payShown.length
    ? payShown.map((f,i)=>'<li role="option" class="'+(i===payAct?'on':'')+'" aria-selected="'+(i===payAct)+'" onmousedown="event.preventDefault();payFamSet(\''+f+'\')"><b>'+f.slice(0,n)+'</b>'+f.slice(n)+'</li>').join('')
    : '<li class="ac-empty">Такой семьи нет</li>';
  ul.hidden = false; inp.setAttribute('aria-expanded','true');
}
function payFamInput(){
  const inp = document.getElementById('v1'), v = inp.value.trim().toLowerCase();
  payPick = payFamExact(inp.value); payAct = -1; payFamHint();
  payShown = v ? payFams().filter(f => f.toLowerCase().startsWith(v)).slice(0,6) : [];
  toggle('f1', false); payFamDraw();
}
function payFamSet(f){
  const inp = document.getElementById('v1'); inp.value = f; payPick = f; payShown = []; payAct = -1;
  document.getElementById('ac-list').hidden = true; inp.setAttribute('aria-expanded','false');
  payFamHint(); toggle('f1', false);
  const s = document.getElementById('v2'); if(s) s.focus();
}
function payFamKey(e){
  const ul = document.getElementById('ac-list');
  if(e.key==='ArrowDown' && payShown.length){ e.preventDefault(); payAct = (payAct+1) % payShown.length; payFamDraw(); }
  else if(e.key==='ArrowUp' && payShown.length){ e.preventDefault(); payAct = (payAct-1+payShown.length) % payShown.length; payFamDraw(); }
  else if(e.key==='Enter'){ e.preventDefault(); const k = payAct >= 0 ? payAct : (payShown.length===1 ? 0 : -1); if(k >= 0) payFamSet(payShown[k]); }
  else if(e.key==='Escape' && !ul.hidden){ e.stopPropagation(); ul.hidden = true; }
}
function payFamBlur(){
  const inp = document.getElementById('v1'); payPick = payFamExact(inp.value); if(payPick) inp.value = payPick;
  payFamHint(); document.getElementById('ac-list').hidden = true; inp.setAttribute('aria-expanded','false');
}
function payMethod(){
  const cash = document.getElementById('v3').value === 'Наличные';
  document.getElementById('pay-note').textContent = cash ? 'Наличные лягут в кассу вашего филиала'
    : 'Оплата картой в кассу филиала не попадает: деньги придут на расчётный счёт';
}
const FORMS = {
  payment:{
    title:'Приём платежа', ok:'Принять платёж', wide:true,
    left:`<button class="btn btn-quiet" type="button" onclick="toast('Балансы семей: экран соберём следующим шагом')">Балансы семей</button>
      <button class="btn btn-quiet" type="button" onclick="toast('Журнал платежей: экран соберём следующим шагом')">Журнал</button>`,
    body:()=>{
      payPick = ''; payAct = -1; payShown = [];
      const iso = payIso();
      return `<div class="info">Платёж кладёт деньги на счёт семьи — школа становится должна ей услугами. Списываются они потом, когда продаётся пакет или закрывается учебный месяц. Поэтому платить можно вперёд, а разбираться, за что именно, — в момент продажи.</div>
      <div class="f" id="f1"><label for="v1">Семья</label>
        <div class="ac"><input id="v1" type="text" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="ac-list" aria-autocomplete="list" placeholder="Начните вводить фамилию семьи" oninput="payFamInput()" onkeydown="payFamKey(event)" onblur="payFamBlur()"><ul class="ac-list" id="ac-list" role="listbox" hidden></ul></div>
        <div class="err-msg">Выберите семью из подсказок</div><div class="hint" id="pay-fam-hint"></div></div>
      <div class="grid3 pay-grid">
        <div class="f" id="f2"><label for="v2">Сумма, ₴</label>
          <input type="number" id="v2" min="0.01" step="0.01" inputmode="decimal" placeholder="0">
          <div class="err-msg">Введите сумму больше нуля</div></div>
        <div class="f"><label for="v3">Способ оплаты</label>
          <select id="v3" onchange="payMethod()"><option>Наличные</option><option>Карта</option></select></div>
      </div>
      <div class="info" id="pay-note">Наличные лягут в кассу вашего филиала</div>
      <div class="f" id="f4"><label for="v4">Дата платежа</label>
        <input type="date" id="v4" value="${iso}" max="${iso}"><div class="err-msg">Дата не может быть в будущем</div></div>
      <div class="f"><label for="v5">Комментарий</label><textarea id="v5" placeholder="Необязательно"></textarea></div>`;
    },
    run:()=>{
      const fam = payFamExact(document.getElementById('v1').value), sum = parseFloat(document.getElementById('v2').value) || 0,
            method = document.getElementById('v3').value, date = document.getElementById('v4').value, max = payIso();
      const badFam = !fam, badSum = !(sum > 0), badDate = !date || date > max;
      toggle('f1', badFam); toggle('f2', badSum); toggle('f4', badDate);
      if(badFam || badSum || badDate) return false;
      const cash = method === 'Наличные';
      if(cash){ shift.cashStudy += sum; renderCash(); renderKpis(); }
      return 'Платёж принят: '+PAY_MONEY(sum)+' · семья '+fam+(cash ? ' · в кассу' : '');
    }},
  extend:{
    title:'Продление срока',
    body:t=>`<div class="info">Текущий срок: <b class="num">${fmt(t.due)}</b>${
      t.extensions?` · продлевалась <b class="num">${t.extensions}</b> ${plural(t.extensions,['раз','раза','раз'])}`:''}</div>
      <div class="f" id="f1"><label for="v1">Новый срок</label>
        <input type="date" id="v1" min="${iso(addDays(TODAY,1))}" value="${iso(addDays(t.due,7))}">
        <div class="err-msg">Новый срок должен быть позже текущего</div></div>
      <div class="f" id="f2"><label for="v2">Причина продления</label>
        <textarea id="v2" placeholder="Почему срок сдвигается"></textarea>
        <div class="err-msg">Без причины продлить нельзя</div></div>`,
    ok:'Продлить',
    run:t=>{
      const nd = document.getElementById('v1').value, why = document.getElementById('v2').value.trim();
      let bad = false;
      const dt = nd ? new Date(nd+'T00:00:00') : null;
      toggle('f1', !dt || dayDiff(dt,t.due)<=0); if(!dt||dayDiff(dt,t.due)<=0) bad=true;
      toggle('f2', !why); if(!why) bad=true;
      if(bad) return false;
      logAdd(t.id,'extended',why,{from:fmt(t.due), to:fmt(dt)});
      t.due = dt; t.extensions++;
      return 'Срок продлён до '+fmt(dt);
    }},
  close:{
    title:'Закрытие задачи',
    body:()=>`<div class="f" id="f1"><label for="v1">Результат</label>
        <textarea id="v1" placeholder="Что сделано, чем закончилось"></textarea>
        <div class="err-msg">Задачу нельзя закрыть без результата</div>
        <div class="hint">Результат никем не проверяется — он остаётся в истории задачи.</div></div>`,
    ok:'Закрыть задачу',
    run:t=>{
      const v = document.getElementById('v1').value.trim();
      toggle('f1', !v); if(!v) return false;
      logAdd(t.id,'closed',v); t.status='done'; t.result=v;
      return 'Задача закрыта';
    }},
  cancel:{
    title:'Отмена задачи',
    body:()=>`<div class="info">Отменённая задача уходит из активного списка, но остаётся в истории филиала.</div>
      <div class="f" id="f1"><label for="v1">Причина отмены</label>
        <textarea id="v1" placeholder="Почему задача больше не нужна"></textarea>
        <div class="err-msg">Без причины отменить нельзя</div></div>`,
    ok:'Отменить задачу', danger:true,
    run:t=>{
      const v = document.getElementById('v1').value.trim();
      toggle('f1', !v); if(!v) return false;
      logAdd(t.id,'cancelled',v); t.status='cancelled';
      return 'Задача отменена';
    }},
  comment:{
    title:'Комментарий',
    body:()=>`<div class="f" id="f1"><label for="v1">Текст</label>
        <textarea id="v1" placeholder="Что важно знать следующей смене"></textarea>
        <div class="err-msg">Пустой комментарий не сохраняется</div></div>`,
    ok:'Добавить',
    run:t=>{
      const v = document.getElementById('v1').value.trim();
      toggle('f1', !v); if(!v) return false;
      logAdd(t.id,'commented',v);
      return 'Комментарий добавлен';
    }},
  reopen:{
    title:'Переоткрытие задачи',
    body:()=>`<div class="f" id="f1"><label for="v1">Причина</label>
        <textarea id="v1" placeholder="Почему задача открывается снова"></textarea>
        <div class="err-msg">Укажите причину</div></div>`,
    ok:'Переоткрыть',
    run:t=>{
      const v = document.getElementById('v1').value.trim();
      toggle('f1', !v); if(!v) return false;
      logAdd(t.id,'reopened',v); t.status='open'; delete t.result;
      return 'Задача переоткрыта';
    }},
  signup:{
    title:'Запись за смену', ok:'Сохранить',
    body:()=>`<div class="info">Сколько человек обратилось за смену. Правьте цифры, если нужно скорректировать.</div>
      <div class="grid3">
        <div class="f"><label for="v1">Пришли в офис</label>
          <input type="number" id="v1" min="0" value="${shift.signups.office}"></div>
        <div class="f"><label for="v2">Позвонили</label>
          <input type="number" id="v2" min="0" value="${shift.signups.phone}"></div>
        <div class="f"><label for="v3">Соцсети</label>
          <input type="number" id="v3" min="0" value="${shift.signups.social}"></div>
      </div>`,
    run:()=>{
      const g=id=>Math.max(0, parseInt(document.getElementById(id).value,10)||0);
      shift.signups={office:g('v1'), phone:g('v2'), social:g('v3')};
      renderKpis();
      return 'Цифры сохранены';
    }},
  closeShift:{
    title:'Закрыть смену', ok:'Закрыть смену',
    body:()=>`<div class="info">Смена за <b class="num">${dstr(viewDate())}</b>. После закрытия суммы и записи смены правятся только через руководителя.</div>
      <div class="grid3">
        <div class="f"><label>Должно быть в ящике</label>
          <div class="cs-read num">${money(shift.cashBalance)}</div></div>
        <div class="f" id="f-cs-fact"><label for="cs-fact">Пересчитано по факту, ₴</label>
          <input type="number" id="cs-fact" min="0" placeholder="0" oninput="closeCheck()">
          <div class="err-msg">Введите сумму из ящика</div></div>
        <div class="f"><label>Расхождение</label>
          <div class="cs-diff" id="cs-diff">—</div></div>
      </div>
      <div class="f" id="f-cs-why" style="display:none"><label for="cs-why">Объяснение расхождения</label>
        <textarea id="cs-why" placeholder="Не оформленный расход, ошибка сдачи, недостача"></textarea>
        <div class="err-msg">При расхождении объяснение обязательно</div></div>
      <div class="f"><label>Перед закрытием</label><div class="cs-list">${closeChecklist()}</div></div>`,
    run:()=>{
      const d = closeCheck();
      const ff = document.getElementById('f-cs-fact');
      if(d === null){ ff.classList.add('err'); return false; }
      ff.classList.remove('err');
      const fw = document.getElementById('f-cs-why');
      const why = document.getElementById('cs-why').value.trim();
      if(d && !why){ fw.classList.add('err'); return false; }
      fw.classList.remove('err');
      const fact = parseInt(document.getElementById('cs-fact').value, 10);
      shift.open = false; shift.closed = true; shift.closedAt = shift.now;
      shift.changeFund = fact; dirty = false; savedAt = shift.now;
      renderAll();
      return 'Смена закрыта · следующая начнётся с размена ' + money(fact);
    }},
  expense:{
    title:'Расход', ok:'Провести расход',
    body:()=>`<div class="info">Наличные, которые уходят из ящика сейчас. Попадёт в «Расход за день» и в отчёт смены.</div>
      <div class="grid3">
        <div class="f" id="f1"><label for="v1">Сумма, ₴</label>
          <input type="number" id="v1" min="1" max="${shift.cashBalance}" placeholder="0">
          <div class="err-msg">Сумма от 1 до остатка в кассе</div></div>
        <div class="f"><label for="v2">Статья</label>
          <select id="v2">
            <option>Хозяйственные расходы</option>
            <option>Канцелярия</option>
            <option>Реклама</option>
            <option>Ремонт и сервис</option>
            <option>Прочее</option>
          </select></div>
        <div class="f"><label for="v3">Кому выдали</label>
          <input id="v3" value="${shift.admin}"></div>
      </div>
      <div class="f" id="f4"><label for="v4">Комментарий</label>
        <textarea id="v4" placeholder="За что именно: чек, поставщик, назначение"></textarea>
        <div class="err-msg">Без комментария расход не проводится</div></div>`,
    run:()=>{
      const sum = parseInt(document.getElementById('v1').value,10) || 0;
      const why = document.getElementById('v4').value.trim();
      let bad=false;
      const badSum = sum < 1 || sum > shift.cashBalance;
      toggle('f1', badSum); if(badSum) bad=true;
      toggle('f4', !why); if(!why) bad=true;
      if(bad) return false;
      shift.expense += sum;
      renderCash(); renderKpis();
      return 'Расход проведён: ' + money(sum);
    }},
  collection:{
    title:'Инкассация', ok:'Оформить инкассацию',
    body:()=>`<div class="info">Наличные, которые забирают из филиала. Уменьшает остаток, но это не расход.
        Доступно в кассе: <b class="num">${money(shift.cashBalance)}</b></div>
      <div class="grid3">
        <div class="f" id="f1"><label for="v1">Сумма, ₴</label>
          <input type="number" id="v1" min="1" max="${shift.cashBalance}"
            value="${Math.max(0, shift.cashBalance - shift.changeFund)}">
          <div class="err-msg">Сумма от 1 до остатка в кассе</div>
          <div class="hint">Оставлен размен <span class="num">${money(shift.changeFund)}</span></div></div>
        <div class="f"><label for="v2">Кто забрал</label>
          <select id="v2">
            <option>Курьер банка</option>
            <option>Главный администратор</option>
            <option>Руководитель</option>
          </select></div>
        <div class="f"><label for="v3">Номер пакета</label>
          <input id="v3" placeholder="УА-0000000"></div>
      </div>
      <div class="f"><label for="v4">Комментарий</label>
        <textarea id="v4" placeholder="Необязательно"></textarea></div>`,
    run:()=>{
      const sum = parseInt(document.getElementById('v1').value,10) || 0;
      const badSum = sum < 1 || sum > shift.cashBalance;
      toggle('f1', badSum); if(badSum) return false;
      shift.collection += sum;
      renderCash(); renderKpis();
      return 'Инкассация оформлена: ' + money(sum);
    }},
  create:{
    title:'Новая задача',
    body:()=>`<div class="f" id="f1"><label for="v1">Что нужно сделать</label>
        <input id="v1" placeholder="Коротко и по делу">
        <div class="err-msg">Заголовок обязателен</div></div>
      <div class="f"><label for="v2">Описание</label>
        <textarea id="v2" placeholder="Подробности, если нужны"></textarea></div>
      <div class="f" id="f3"><label for="v3">Срок</label>
        <input type="date" id="v3" min="${iso(TODAY)}" value="${iso(addDays(TODAY,3))}">
        <div class="err-msg">Срок не может быть в прошлом</div></div>
      <div class="f"><label for="v4">Приоритет</label>
        <select id="v4">
          <option value="normal">Обычная</option>
          <option value="important">Важная</option>
          <option value="urgent">Срочная</option>
        </select></div>`,
    ok:'Создать задачу',
    run:()=>{
      const ti = document.getElementById('v1').value.trim();
      const ds = document.getElementById('v2').value.trim();
      const dd = document.getElementById('v3').value;
      const pr = document.getElementById('v4').value;
      let bad=false;
      toggle('f1', !ti); if(!ti) bad=true;
      const dt = dd ? new Date(dd+'T00:00:00') : null;
      toggle('f3', !dt || dayDiff(dt,TODAY)<0); if(!dt||dayDiff(dt,TODAY)<0) bad=true;
      if(bad) return false;
      tasks.push({id:++seq, title:ti, prio:pr, due:dt, status:'open', author:'Лаца Е. Л.',
        desc:ds, extensions:0, network:false, files:[],
        log:[{act:'created', who:'Лаца Е. Л.', at:nowStr()}]});
      return 'Задача создана';
    }}
};
const addDays=(dt,n)=>new Date(dt.getFullYear(),dt.getMonth(),dt.getDate()+n);
const iso = dt => dt.toISOString().slice(0,10);
const toggle=(id,bad)=>document.getElementById(id).classList.toggle('err',!!bad);

let actKind=null, actId=null;
function act(kind, id){ actKind=kind; actId=id; const f=FORMS[kind];
  const t = id ? tasks.find(x=>x.id===id) : null;
  document.querySelector('#ov-act .modal').innerHTML = `
    <div class="modal-head" id="act-title">${f.title}</div>
    <div class="modal-body">${f.body(t)}</div>
    <div class="modal-foot">
      ${f.left ? `<span class="foot-left">${f.left}</span>` : ''}
      <button class="btn" onclick="closeAct()">Отмена</button>
      <button class="btn ${f.danger?'btn-danger':'btn-pri'}" onclick="runAct()">${f.ok}</button>
    </div>`;
  document.querySelector('#ov-act .modal').style.maxWidth = f.wide ? '660px' : '';
  document.getElementById('ov-act').classList.add('open');
  setTimeout(()=>{const el=document.querySelector('#ov-act input,#ov-act textarea'); el&&el.focus();},30);
}
function closeAct(){ document.getElementById('ov-act').classList.remove('open'); }
function bump(src){ shift.signups[src]++; renderKpis(); }
function openNew(){ act('create', null); }
function runAct(){
  const t = actId ? tasks.find(x=>x.id===actId) : null;
  const res = FORMS[actKind].run(t);
  if(res===false) return;
  closeAct(); render();
  if(cardId){ const still = tasks.find(x=>x.id===cardId); still ? openCard(cardId) : closeCard(); }
  toast(res);
}
function toast(msg){
  const el = document.getElementById('toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove('show'), 2400);
}
document.addEventListener('keydown', e=>{
  if(e.key!=='Escape') return;
  if(document.getElementById('ov-act').classList.contains('open')) closeAct();
  else if(document.getElementById('ov-card').classList.contains('open')) closeCard();
});

/* ==================== РОЛИ ==================== */
let role = 'admin';
const ROLES = {
  admin:{name:'Лаца Е. Л.', ini:'ЛЕ', net:false,
         note:'свой филиал · без блоков руководства'},
  chief:{name:'Кириленко Е.', ini:'КЕ', net:true,
         note:'вся сеть · без закупочных цен'},
  super:{name:'Михаил В.', ini:'МВ', net:true,
         note:'вся сеть · полный доступ'}
};
const BRANCHES = ['Ак. Глушка, 15','Заболотного, 67/2','Давида Ойстраха, 1','Фонтанская дорога, 53'];
let branch = 0;

function setRole(r){
  role = r;
  document.querySelectorAll('.demobar .rb').forEach(b=>
    b.setAttribute('aria-pressed', String(b.dataset.role===r)));
  document.body.classList.remove('r-super','r-chief','r-admin');
  document.body.classList.add('r-'+({super:'super',chief:'chief',admin:'admin'})[r]);
  document.getElementById('who').textContent = ROLES[r].ini;
  document.getElementById('role-note').textContent = ROLES[r].note;
  renderAll();
}
function pickBranch(i){ branch = +i; renderAll(); }

/* ==================== ДАННЫЕ ==================== */
const shift = {open:true, at:'08:45', now:'14:20', admin:'Лаца Е. Л.', mins:335,
  cashAccepted:38400, cashBalance:39900, changeFund:1500,
  prevBalance:1500, cashBooks:3900, cashStudy:34500, expense:0, collection:0,
  signups:{office:4, phone:7, social:3}, staffOnShift:7, deltaPct:null};
/* Касса считается из операций: вводить её вручную нельзя. */
function cashDay(){ return shift.cashBooks + shift.cashStudy; }
function cashRecalc(){
  shift.cashAccepted = cashDay();
  shift.cashBalance = shift.prevBalance + cashDay() - shift.expense - shift.collection;
}
cashRecalc();

let notes = [
  {t:'Иванова обещала занести акт сверки до пятницы — ждём на ресепшене, положить в папку ФЛП', who:'Гринько О. В.', at:'09:40'},
  {t:'Кулер потёк, мастер придёт завтра к 10:00 — пустить в 3 кабинет', who:'Лаца Е. Л.', at:'11:20'},
  {t:'Мама Шевчука просила перезвонить после 18:00, не раньше — она на работе', who:'Гринько О. В.', at:'12:05'},
  {t:'Осталось 3 тетради Solutions Pre-Int, заканчиваются — предупредить следующую смену', who:'Лаца Е. Л.', at:'13:55'}
];

const staff = [
  {n:'Лаца Е. Л.',    sched:'09:00', came:'08:55', late:0,  absent:false},
  {n:'Гринько О. В.', sched:'09:00', came:'09:15', late:15, absent:false},
  {n:'Сидоренко А.',  sched:'10:00', came:'09:52', late:0,  absent:false},
  {n:'Романюк Т. В.', sched:'11:00', came:'11:08', late:8,  absent:false},
  {n:'Мельник І. П.', sched:'12:00', came:'11:58', late:0,  absent:false},
  {n:'Ткаченко Ю.',   sched:'15:00', came:null,    late:0,  absent:false},
  {n:'Бондар К. С.',  sched:'09:00', came:null,    late:0,  absent:true}
];

const debtors = [
  {fam:'Коваленко', groups:['FSV-7'], month:'август', sum:2300, state:'deferral_expired',
   def:{until:'25.07.2026', by:'Гринько О. В.', doc:true}},
  {fam:'Ткачук', groups:['ENG-5'], month:'август', sum:2650, state:'deferral_expired',
   def:{until:'26.07.2026', by:'Лаца Е. Л.', doc:true}},
  {fam:'Гончаренко', groups:['DEU-1','ZNO-2'], month:'август', sum:5650, state:'debt', def:null},
  {fam:'Мороз', groups:['ENG-3','ENG-1'], month:'август', sum:4600, state:'debt', def:null},
  {fam:'Шевчук', groups:['FSV-1'], month:'август', sum:2300, state:'debt', def:null},
  {fam:'Петренко', groups:['DEU-2'], month:'август', sum:2800, state:'deferred',
   def:{until:'30.07.2026', by:'Лаца Е. Л.', doc:true}},
  {fam:'Литвин', groups:['ZNO-1'], month:'август', sum:3000, state:'deferred',
   def:{until:'02.08.2026', by:'Лаца Е. Л.', doc:false}}
];

const quality = {late:11, look:3, complaints:2};
const docs = [
  {who:'Ткаченко Ю.',   doc:'Медкнижка',   when:'просрочена с 03.07.2026', hot:true},
  {who:'Сидоренко А.',  doc:'Диплом',      when:'нет файла', hot:true},
  {who:'Романюк Т. В.', doc:'Договор ГПХ', when:'нет файла', hot:true},
  {who:'Мельник І. П.', doc:'Медкнижка',   when:'истекает 12.08.2026', hot:false},
  {who:'Бондар К. С.',  doc:'Сертификат',  when:'истекает 30.08.2026', hot:false}
];

/* ==================== ОТРИСОВКА ==================== */
const money = n => n.toLocaleString('ru-RU').replace(/\u00A0/g,' ').replace(/ /g,'\u00A0');
const DSTATE = {
  debt:{l:'Долг', c:'st-overdue'},
  deferred:{l:'Отсрочка', c:'st-today'},
  deferral_expired:{l:'Отсрочка истекла', c:'st-overdue'}
};

function renderBranch(){
  const el = document.getElementById('branch-pick');
  const time = '<span class="num">пт, 27 июля, 14:20</span>';
  if(ROLES[role].net){
    el.innerHTML = `<select class="pick" onchange="pickBranch(this.value)">
      ${BRANCHES.map((b,i)=>`<option value="${i}" ${i===branch?'selected':''}>${b}</option>`).join('')}
      </select> · ${time}`;
  } else {
    el.innerHTML = `Филиал <b>${BRANCHES[0]}</b> · ${time}`;
  }
}

const hm = s => {const[a,b]=s.split(':').map(Number);return a*60+b;};
/* ===== касса за смену: только наличные, суммы считаются из операций ===== */
let amtSeq = 0;
const amtTimers = {};
function amt(key, text){
  const id = key + '-' + (++amtSeq);
  return `<span class="amt hid" data-amt="${key}" data-val="${text}" id="${id}" tabindex="0"
    role="button" aria-label="Показать сумму">•• •••,••</span>`;
}
function amtSet(key, open){
  document.querySelectorAll(`[data-amt="${key}"]`).forEach(el=>{
    el.textContent = open ? el.dataset.val : '••\u00a0•••,••';
    el.classList.toggle('hid', !open);
  });
  document.querySelectorAll(`[data-amt-hint="${key}"]`).forEach(el=>{
    el.textContent = open ? 'скроется через 10 сек' : 'наведите или нажмите';
  });
}
function amtShow(key){
  clearTimeout(amtTimers[key]);
  amtSet(key, true);
  amtTimers[key] = setTimeout(()=>amtSet(key, false), 10000);
}
document.addEventListener('mouseover', e=>{
  const el = e.target.closest && e.target.closest('[data-amt]');
  if(el) amtShow(el.dataset.amt);
});
document.addEventListener('click', e=>{
  const el = e.target.closest && e.target.closest('[data-amt]');
  if(el) amtShow(el.dataset.amt);
});
document.addEventListener('keydown', e=>{
  if(e.key!=='Enter' && e.key!==' ') return;
  const el = e.target.closest && e.target.closest('[data-amt]');
  if(el){ e.preventDefault(); amtShow(el.dataset.amt); }
});

function renderCash(){
  cashRecalc();
  const s = shift, day = cashDay();
  const z = n => n === 0 ? ' zero' : '';
  document.getElementById('cash-panel').innerHTML = `
  <section class="panel" aria-labelledby="cash-h">
    <div class="panel-head">
      <h2 id="cash-h">Касса за смену</h2>
      <div class="counters"><span>только наличные</span></div>
    </div>
    <table class="cash-t">
      <thead><tr><td class="cash-head">статья</td><td class="cash-head r">наличные</td></tr></thead>
      <tbody>
        <tr><td>Принято по кассе <span style="color:var(--ink-3)">(остаток с прошлой смены)</span></td>
            <td class="r">${money(s.prevBalance)}</td></tr>
        <tr><td>Касса книги</td><td class="r${z(s.cashBooks)}">${money(s.cashBooks)}</td></tr>
        <tr><td>Касса обучение</td><td class="r${z(s.cashStudy)}">${money(s.cashStudy)}</td></tr>
        <tr class="sub"><td>Касса за день</td><td class="r">${amt('day', money(day))}</td></tr>
        <tr><td>Расход за день</td>
            <td class="r${s.expense ? ' neg' : ' zero'}">${money(s.expense)}</td></tr>
        <tr><td>Инкассация</td><td class="r${z(s.collection)}">${money(s.collection)}</td></tr>
        <tr class="total"><td>Остаток</td><td class="r">${amt('bal', money(s.cashBalance))}</td></tr>
      </tbody>
    </table>
    <div class="panel-foot" style="color:var(--ink-3);font-size:14px">Цифры считаются из журнала операций: их не вводят и не правят. Не сходится с ящиком — значит какое-то движение денег не оформили.</div>
    ${s.open ? `<div class="panel-foot" style="display:flex;justify-content:flex-end;gap:8px">
      <button class="btn" onclick="act('expense',null)">Расход</button>
      <button class="btn" onclick="act('collection',null)">Инкассация</button>
    </div>` : ''}
  </section>`;
}

function renderShift(){
  const el = document.getElementById('shift-strip');
  const head = shift.open
    ? `<div class="shift">
        <span class="sdot"></span>
        <span class="s-main">Смена открыта в <b class="num">${shift.at}</b></span>
        <span class="s-sep"></span>
        <span class="s-sub">администратор <b>${shift.admin}</b></span>
        <span class="s-sep"></span>
        <span class="s-sub">идёт <b class="num">${Math.floor(shift.mins/60)} ч ${shift.mins%60} мин</b></span>
      </div>`
    : `<div class="shift"><span class="sdot off"></span>
        <span class="s-main">Смена ещё не открыта</span>
        ${isArchive() ? '' : `<button class="btn btn-pri" style="margin-left:auto" onclick="openShift()">Открыть смену</button>`}
      </div>`;
  const list = notes.length
    ? notes.map((n,i)=>`<div class="note" draggable="true" title="Потяните, чтобы поменять порядок"
        ondragstart="noteDragStart(event,${i})" ondragover="noteDragOver(event,${i})"
        ondragleave="noteDragLeave(event)" ondrop="noteDrop(event,${i})" ondragend="noteDragEnd()">
        <span class="note-grip" aria-hidden="true">⠿</span>
        <span class="note-mark"></span>
        <div class="note-b"><div class="note-t">${esc(n.t)}</div>
          <div class="note-m">${esc(n.who)} · <span class="num">${n.at}</span></div></div>
        <span class="note-a">
          <button class="btn btn-sm btn-quiet" onclick="noteToTask(${i})">Сделать задачей</button>
          <button class="btn btn-sm btn-quiet" onclick="dropNote(${i})">Убрать</button>
        </span></div>`).join('')
    : `<div class="notes-empty">Записей для следующей смены пока нет</div>`;
  el.innerHTML = `<div class="shift-card">${head}
    <div class="notes">
      <div class="note-add">
        <input id="note-in" placeholder="Записать для следующей смены — что не забыть, кому перезвонить"
               onkeydown="if(event.key==='Enter')addNote()">
        <button class="btn" onclick="addNote()">Записать</button>
      </div>
      ${list}
    </div></div>`;
}
/* ===== шапка смены: дата, навигация, сохранить / закрыть ===== */
const SHIFT_DATE = new Date(2026,8,6);
let dayOffset = 0, savedAt = null, dirty = false;
const rec = {trial:'', recalc:'', unusual:'', expenses:'', mine:'', next:''};
const REC_FIELDS = [
  ['trial',   'Тест / пробный урок',                     'ФИО, дата, группа'],
  ['recalc',  'Перерасчёты, отработки, отмены, договора', 'Что пересчитали и почему'],
  ['unusual', 'Нестандартные ситуации',                  'ФИО, причина, вывод'],
  ['expenses','Расходы словами',                         'На что ушли наличные'],
  ['mine',    'Заметки',                                 'Для себя'],
  ['next',    'Заметка следующей смене',                 'Что передать сменщику — попадёт в отчёт дня']
];
const ARCHIVE_REC = {trial:'Мороз Артём, 05.09, A1 утро — пришёл, записан', recalc:'',
  unusual:'', expenses:'Вода на кулер — 240', mine:'', next:'Журнал B2 вечерней у педагога'};
const dstr = d => String(d.getDate()).padStart(2,'0')+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+d.getFullYear();
function viewDate(){ const d = new Date(SHIFT_DATE); d.setDate(d.getDate()+dayOffset); return d; }
function isArchive(){ return dayOffset < 0; }
function canEdit(){ return !isArchive() && shift.open; }
function shiftDay(n){
  dayOffset = Math.min(0, dayOffset + n);
  renderShiftBar(); renderShift(); renderRecords();
}
function saveLabel(){
  if(isArchive()) return 'архив смены · только просмотр';
  if(shift.closed) return 'смена закрыта в <b class="num">'+shift.closedAt+'</b>';
  if(!shift.open) return 'смена ещё не открыта';
  if(dirty) return '<span style="color:var(--amber)">есть несохранённые изменения</span>';
  return savedAt ? 'сохранено в <b class="num">'+savedAt+'</b>' : 'изменений нет';
}
function renderShiftBar(){
  const arch = isArchive();
  const st = (arch || shift.closed) ? '<span class="st st-done"><i></i>закрыта</span>'
    : shift.open ? '<span class="st st-open"><i></i>открыта</span>'
    : '<span class="st st-cancelled"><i></i>не открыта</span>';
  const acts = arch
    ? `<button class="btn" onclick="shiftDay(${-dayOffset})">К текущей смене</button>`
    : shift.open
      ? `<button class="btn btn-pri" onclick="saveShift()">Сохранить</button>
         <button class="btn btn-dark" onclick="act('closeShift',null)">Закрыть смену</button>`
      : '';
  document.getElementById('shift-bar').innerHTML = `
    <div class="shift-bar">
      <div class="sb-nav">
        <button class="sb-arrow" onclick="shiftDay(-1)" aria-label="Предыдущая смена">‹</button>
        <button class="sb-arrow" onclick="shiftDay(1)" aria-label="Следующая смена" ${dayOffset===0?'disabled':''}>›</button>
      </div>
      <div class="sb-main">
        <div class="sb-title">Смена за <span class="num">${dstr(viewDate())}</span> ${st}</div>
        <div class="sb-meta" id="sb-meta">${saveLabel()}</div>
      </div>
      <div class="sb-acts">${acts}</div>
    </div>`;
  const pay = document.getElementById('qa-pay');
  if(pay){ pay.disabled = !canEdit(); pay.title = pay.disabled ? 'Платёж можно внести только в открытой текущей смене' : ''; }
}
function recSet(k, v){
  rec[k] = v; dirty = true;
  const m = document.getElementById('sb-meta'); if(m) m.innerHTML = saveLabel();
}
function renderRecords(){
  if(!document.getElementById('shift-records')) return; /* блок «Записи смены» убран */
  const arch = isArchive(), ro = !canEdit();
  const src = arch ? ARCHIVE_REC : rec;
  document.getElementById('shift-records').innerHTML = `
  <section class="panel" aria-labelledby="rec-h" style="margin-top:var(--gap)">
    <div class="panel-head">
      <h2 id="rec-h">Записи смены</h2>
      <div class="counters"><span>заполнено <b class="num">${Object.values(src).filter(v=>v.trim()).length}</b> из 6</span></div>
    </div>
    <div class="rec-grid">
      ${REC_FIELDS.map(([k,l,p])=>`<div class="f">
        <label for="rec-${k}">${l}${k==='next'?' <span class="rec-note">в отчёт дня</span>':''}</label>
        <textarea id="rec-${k}" placeholder="${p}" ${ro?'readonly':''}
          oninput="recSet('${k}', this.value)">${esc(src[k])}</textarea></div>`).join('')}
    </div>
    <div class="panel-foot" style="color:var(--ink-3);font-size:14px">Свободный текст по смене. Заполняется по ходу дня, попадает в отчёт смены.</div>
  </section>`;
}
function saveShift(){
  savedAt = shift.now; dirty = false;
  renderShiftBar(); toast('Смена сохранена · ' + savedAt);
}
function openShift(){
  shift.open = true; shift.closed = false; shift.at = shift.now; shift.mins = 0;
  renderAll(); toast('Смена открыта в ' + shift.at);
}
function closeCheck(){
  const fact = parseInt(document.getElementById('cs-fact').value, 10);
  const box = document.getElementById('cs-diff');
  if(isNaN(fact)){ box.textContent = '—'; box.className = 'cs-diff'; return null; }
  const d = fact - shift.cashBalance;
  box.textContent = (d > 0 ? '+' : d < 0 ? '−' : '') + money(Math.abs(d));
  box.className = 'cs-diff' + (d ? ' bad' : ' ok');
  document.getElementById('f-cs-why').style.display = d ? '' : 'none';
  return d;
}
function closeChecklist(){
  const overdue = tasks.filter(t=>derive(t)==='overdue').length;
  const handed = notes.length;
  const row = (ok, text, extra='') => `<div class="cs-row${ok?'':' warn'}">
    <span class="cs-box">${ok?'✓':''}</span><span class="cs-t">${text}</span>${extra}</div>`;
  return row(overdue === 0, overdue ? `Просроченные задачи филиала — ${overdue}` : 'Просроченных задач нет',
        overdue ? `<a href="#" onclick="closeAct();document.getElementById('tasks-h').scrollIntoView?0:0;window.scrollTo({top:document.getElementById('tasks-h').getBoundingClientRect().top+scrollY-80,behavior:'smooth'});return false">Разобрать</a>` : '')
    + row(!!handed, handed ? 'Заметка следующей смене оставлена' : 'Заметки следующей смене нет');
}
function addNote(){
  const i = document.getElementById('note-in');
  const v = i.value.trim();
  if(!v){ i.focus(); return; }
  notes.unshift({t:v, who:shift.admin, at:shift.now});
  renderShift(); toast('Записано для следующей смены');
}
function dropNote(i){ notes.splice(i,1); renderShift(); toast('Запись убрана'); }
/* перетаскивание записей мышкой: выше / ниже */
let dragNote = null;
function noteDragStart(e,i){
  dragNote = i;
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('text/plain', String(i));
  e.currentTarget.classList.add('dragging');
}
function noteDragOver(e,i){
  if(dragNote === null) return;
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
  const el = e.currentTarget;
  el.classList.toggle('over-up', dragNote > i);
  el.classList.toggle('over-down', dragNote < i);
}
function noteDragLeave(e){ e.currentTarget.classList.remove('over-up','over-down'); }
function noteDrop(e,i){
  e.preventDefault();
  if(dragNote === null || dragNote === i){ dragNote = null; renderShift(); return; }
  const m = notes.splice(dragNote,1)[0];
  notes.splice(i,0,m);
  dragNote = null; renderShift();
}
function noteDragEnd(){ dragNote = null; renderShift(); }
function noteToTask(i){
  const n = notes[i];
  act('create', null);
  setTimeout(()=>{ const f=document.getElementById('v1'); if(f){ f.value=n.t; f.focus(); } }, 40);
}
function renderKpis(){
  const s=shift, dbt=debtors.reduce((a,x)=>a+x.sum,0), late=staff.filter(x=>x.late>0).length;
  const cards=[
    `<div class="kpi"><div class="lab">Касса за день</div>
      <div class="val">${amt('day', money(cashDay()))}</div>
      <div class="hintline" data-amt-hint="day">наведите или нажмите</div></div>`,
    `<div class="kpi"><div class="lab">Остаток в кассе</div>
      <div class="val">${amt('bal', money(s.cashBalance))}</div>
      <div class="hintline" data-amt-hint="bal">наведите или нажмите</div></div>`,
    `<div class="kpi kpi-act">
      <div class="lab">Запись за смену
        <button class="kpi-plus" onclick="act('signup',null)" title="Внести цифры">✎</button></div>
      <div class="val">${s.signups.office+s.signups.phone+s.signups.social}</div>
      <div class="sub cnt">
        <button class="cbtn" onclick="bump('office')" title="Плюс один">офис <b class="num">${s.signups.office}</b> <i>+</i></button>
        <button class="cbtn" onclick="bump('phone')" title="Плюс один">тел <b class="num">${s.signups.phone}</b> <i>+</i></button>
        <button class="cbtn" onclick="bump('social')" title="Плюс один">соц <b class="num">${s.signups.social}</b> <i>+</i></button>
      </div></div>`,
    `<div class="kpi"><div class="lab">На смене</div><div class="val">${s.staffOnShift}</div>
      <div class="sub">${late?`опозданий: <b>${late}</b>`:'все вовремя'}</div></div>`
  ];
  if(role==='super'){
    cards.push(`<div class="kpi hot"><div class="lab">Долг по филиалу</div>
      <div class="val">${money(dbt)}</div><div class="sub">семей: ${debtors.length}</div></div>`);
  }
  const el=document.getElementById('kpis');
  el.className='kpis k'+cards.length;
  el.innerHTML=cards.join('');
}
function renderStaff(){
  document.getElementById('staff-list').innerHTML = staff.map((p,i)=>{
    let st, cls='';
    if(p.absent){ st={l:'Отсутствие', c:'st-overdue'}; cls='absent'; }
    else if(p.late>0){ st={l:'Опоздание', c:'st-overdue'}; cls='late'; }
    else if(!p.came){ st={l:'Ожидается', c:'st-open'}; }
    else { st={l:'Вовремя', c:'st-done'}; }

    let seg = '';
    if(p.came && !p.absent){
      const [sh,sm]=p.sched.split(':').map(Number), [ch,cm]=p.came.split(':').map(Number);
      const diff=(ch*60+cm)-(sh*60+sm);
      const w=Math.min(Math.abs(diff)/90*50, 30);
      seg = diff>0 ? `<span class="seg bad" style="left:50%;width:${w}%"></span>`
                   : `<span class="seg ok" style="left:${50-w}%;width:${w}%"></span>`;
    }
    const meta = p.absent ? 'не вышла'
      : p.came ? `по графику <span class="num">${p.sched}</span> · пришла <span class="num">${p.came}</span>${p.late?` · <span style="color:var(--red)">+${p.late} минут</span>`:''}`
      : `по графику <span class="num">${p.sched}</span>`;
    return `<div class="staff-row ${cls}">
      <div class="staff-b">
        <div class="staff-n">${p.n}</div>
        <div class="staff-m">${meta}</div>
        <div class="scale"><span class="tick"></span>${seg}</div>
      </div>
      <div class="staff-r">
        <span class="st ${st.c}"><i></i>${st.l}</span>
        ${!p.came && !p.absent ? `<div class="act"><button class="btn btn-sm btn-quiet"
          onclick="arrive(${i})">Отметить приход</button></div>` : ''}
      </div>
    </div>`;
  }).join('');
  document.getElementById('c-came').textContent = staff.filter(p=>p.came).length;
  document.getElementById('c-late').textContent = staff.filter(p=>p.late>0||p.absent).length;
}
function arrive(i){
  staff[i].came = '14:20';
  const [sh,sm]=staff[i].sched.split(':').map(Number);
  staff[i].late = Math.max(0, (14*60+20)-(sh*60+sm));
  renderStaff(); toast('Приход отмечен: '+staff[i].n);
}

function renderDebt(){
  const ord={deferral_expired:0, debt:1, deferred:2};
  const all=[...debtors].sort((a,b)=>ord[a.state]-ord[b.state] || b.sum-a.sum);
  const list = all.slice(0,5);
  document.getElementById('debt-rows').innerHTML = list.map((d,i)=>{
    const s=DSTATE[d.state];
    const sub = d.def
      ? `<div class="defer">${d.state==='deferred'?'до':'была до'} <span class="num">${d.def.until}</span> · ${d.def.by}${d.def.doc?'':' · <span style="color:var(--red)">без заявления</span>'}</div>`
      : '';
    return `<tr class="${d.state==='deferral_expired'?'d-expired':''}">
      <td>${d.fam}${sub}</td>
      <td class="opt c-state"><span class="groups">${d.groups.join(', ')}</span></td>
      <td class="opt" style="color:var(--t2)">${d.month}</td>
      <td class="c-state"><span class="st ${s.c}"><i></i>${s.l}</span></td>
      <td class="c-sum c-when"><span class="num">${money(d.sum)}</span></td>
      <td class="c-act"><span class="acts">
        ${d.state==='debt'?`<button class="btn btn-sm btn-quiet" onclick="defer(${i})">Дать отсрочку</button>`:''}
        <button class="btn btn-sm btn-quiet" onclick="toast('Открыт счёт семьи ${d.fam}')">Счёт семьи</button>
      </span></td></tr>`;
  }).join('');
  const dtot=document.getElementById('d-total'); if(dtot) dtot.textContent=debtors.length;
  document.getElementById('c-debt').textContent=debtors.length;
  document.getElementById('c-exp').textContent = debtors.filter(d=>d.state==='deferral_expired').length;
}
function defer(i){ toast('Форма отсрочки: дата + обязательный скан заявления'); }

function renderMgmt(){
  const el = document.getElementById('mgmt');
  if(role==='admin'){ el.innerHTML=''; return; }
  el.innerHTML = `
    <section class="panel" aria-labelledby="q-h">
      <div class="panel-head"><h2 id="q-h">Качество за 30 дней</h2></div>
      <div class="qual">
        <div class="qcell"><div class="lab">Опоздания</div>
          <div class="val ${quality.late>5?'hot':''}">${quality.late}</div>
          <div class="sub">из них 3 у одного</div></div>
        <div class="qcell"><div class="lab">Замечания по виду</div>
          <div class="val">${quality.look}</div><div class="sub">за месяц</div></div>
        <div class="qcell"><div class="lab">Жалобы</div>
          <div class="val ${quality.complaints?'hot':''}">${quality.complaints}</div>
          <div class="sub">разобрана</div></div>
      </div>
      <div class="panel-foot"><a href="#" onclick="return false">Качественный анализ филиала →</a></div>
    </section>
    <section class="panel" aria-labelledby="d-h">
      <div class="panel-head"><h2 id="d-h">Документы сотрудников</h2>
        <div class="counters"><span class="hot">Требуют внимания <b class="num">${docs.filter(d=>d.hot).length}</b></span></div>
      </div>
      ${docs.map(d=>`<div class="doc-row">
        <span class="st ${d.hot?'st-overdue':'st-today'}"><i></i></span>
        <div class="doc-b"><div class="doc-n">${d.who}</div>
          <div class="doc-m">${d.doc} · ${d.when}</div></div>
      </div>`).join('')}
      <div class="panel-foot"><a href="#" onclick="return false">Все документы →</a></div>
    </section>`;
}

/* ===== состояния данных (демо) ===== */
const SNAP = JSON.parse(JSON.stringify({
  tasks: tasks.map(t=>({...t, due:t.due.toISOString()})),
  notes, staff, debtors, shift, quality, docs
}));
let dataState = 'full';

function restore(){
  tasks   = SNAP.tasks.map(t=>({...t, due:new Date(t.due), log:t.log.map(e=>({...e}))}));
  notes   = SNAP.notes.map(n=>({...n}));
  staff.splice(0, staff.length, ...SNAP.staff.map(s=>({...s})));
  debtors.splice(0, debtors.length, ...SNAP.debtors.map(d=>({...d, def:d.def?{...d.def}:null})));
  Object.assign(shift, SNAP.shift);
  Object.assign(quality, SNAP.quality);
  docs.splice(0, docs.length, ...SNAP.docs.map(d=>({...d})));
}

function setState(s){
  dataState = s;
  document.querySelectorAll('.rb[data-state]').forEach(b=>
    b.setAttribute('aria-pressed', String(b.dataset.state===s)));
  restore();

  if(s === 'empty'){
    tasks = tasks.filter(t=>t.status==='done');
    notes = [];
    debtors.length = 0;
    staff.forEach(p=>{ p.absent=false; p.late=0; if(!p.came) p.came=p.sched; });
    shift.cashAccepted = 0; shift.cashBalance = shift.changeFund;
    shift.cashBooks = 0; shift.cashStudy = 0; shift.expense = 0; shift.collection = 0;
    shift.prevBalance = shift.changeFund;
    shift.signups = {office:0, phone:0, social:0};
    shift.deltaPct = null;
    quality.late = 0; quality.look = 0; quality.complaints = 0;
    docs.length = 0;
  }
  if(s === 'closed'){
    shift.open = false;
    shift.cashAccepted = 0; shift.cashBalance = 0;
    shift.cashBooks = 0; shift.cashStudy = 0; shift.expense = 0; shift.collection = 0;
    shift.prevBalance = 0;
    shift.signups = {office:0, phone:0, social:0};
    shift.deltaPct = null;
    staff.forEach(p=>{ p.came = null; p.late = 0; p.absent = false; });
  }
  renderAll();
}

function skGuard(){
  const t=document.querySelector('#sk .tab.active');
  if(t && getComputedStyle(t).display==='none'){
    const first=[...document.querySelectorAll('#sk .tab')].find(x=>getComputedStyle(x).display!=='none');
    if(first) first.click();
  }
}
/* ===== учебники за смену и заказы для офиса ===== */
let booksSold = [
  {t:'Solutions A2 (Workbook)', q:3, sum:1560, who:'Коваленко, Мороз, Гринько'},
  {t:'Тетрадь 48 л.', q:4, sum:240, who:'Мороз'}
];
let officeOrders = [
  {who:'Коваленко София', item:'Solutions A2 (Student\'s Book)', rc:'ЧК-10241', ready:true},
  {who:'Мороз Артём', item:'Тетрадь 48 л. · 2 шт', rc:'ЧК-10238', ready:false}
];
function handOut(i){
  const o = officeOrders[i];
  officeOrders.splice(i,1); renderExtra(); toast('Выдано: ' + o.who);
}
function openHandoutQueue(){
  go('sklad');
  const t = document.querySelector('#sk .tab[data-tab="pending-handout"]'); if(t) t.click();
  return false;
}
function renderExtra(){
  const arch = isArchive();
  const books = booksSold.length
    ? booksSold.map(b=>`<div class="mini-row">
        <div class="mini-b"><div class="mini-t">${esc(b.t)}</div><div class="mini-m">${esc(b.who)}</div></div>
        <span class="num mini-q">${b.q} шт</span><span class="num mini-s">${money(b.sum)}</span></div>`).join('')
    : '<div class="notes-empty">Продаж за смену не было</div>';
  const orders = officeOrders.length
    ? officeOrders.map((o,i)=>`<div class="mini-row">
        <div class="mini-b"><div class="mini-t">${esc(o.who)}</div><div class="mini-m">${esc(o.item)} · <span class="num">${o.rc}</span></div></div>
        ${o.ready
          ? `<span class="st st-done"><i></i>готово</span>${arch||!shift.open?'':`<button class="btn btn-sm btn-pri" onclick="handOut(${i})">Выдать</button>`}`
          : '<span class="st st-today"><i></i>ждёт поставки</span>'}</div>`).join('')
    : '<div class="notes-empty">Очередь пуста</div>';
  const total = booksSold.reduce((a,b)=>a+b.sum,0);
  document.getElementById('shift-extra').innerHTML = `
    <section class="panel" aria-labelledby="books-h">
      <div class="panel-head"><h2 id="books-h">Учебники за смену</h2>
        <div class="counters"><span>продано <b class="num">${booksSold.reduce((a,b)=>a+b.q,0)}</b></span>${total?`<span>на <b class="num">${money(total)}</b></span>`:''}</div></div>
      <div>${books}</div>
    </section>
    <section class="panel" aria-labelledby="orders-h">
      <div class="panel-head"><h2 id="orders-h">Заказы для офиса</h2>
        <div class="counters"><span>в очереди <b class="num">${officeOrders.length}</b></span></div></div>
      <div class="mini-hint">За что деньги взяли, а товар ещё не отдали.</div>
      <div>${orders}</div>
      <div class="panel-foot"><a href="#" onclick="return openHandoutQueue()">Очередь выдачи →</a></div>
    </section>`;
}

function renderAll(){ renderBranch(); renderShiftBar(); renderShift(); renderCash(); renderKpis();
  renderRecords(); renderExtra(); renderStaff();
  renderDebt(); renderMgmt(); render(); skGuard(); }
setRole('admin');

/* ===== переключение экранов ===== */
function go(name){
  document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on', s.id==='scr-'+name));
  document.querySelectorAll('.side a').forEach(a=>{
    if(a.dataset.scr===name) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
  });
  window.scrollTo(0,0);
  return false;
}
function soon(t){ toast(t+': экран ещё не собран'); return false; }
function quickPay(){ act('payment', null); }
function quickFamily(){ toast('Поиск по семье: окно соберём следующим шагом'); }

/* ===== склад: изолированная область видимости ===== */
(function(){

const fmt = n => n.toLocaleString('ru-RU',{minimumFractionDigits:2,maximumFractionDigits:2});
const $  = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

// ---------- вкладки ----------
const TABS = ['overview','journal','intake-hq','dispatch-hq','intake-branch','direct','order','pending-handout','product-card','suppliers','margin'];
$$('.tab').forEach(t => t.addEventListener('click', () => {
  $$('.tab').forEach(x => x.classList.remove('active'));
  t.classList.add('active');
  $$('.form-page').forEach(p => p.classList.remove('active'));
  $('#page-' + t.dataset.tab).classList.add('active');
  syncActionBar();
  TABS.forEach(k => {
    const el = document.getElementById('btns-'+k);
    if (el) el.style.display = (k === t.dataset.tab && k !== 'overview') ? 'flex' : 'none';
  });

  window.scrollTo({top:0});
}));
syncActionBar();

function syncActionBar(){
  const active = $('#sk .tab.active');
  const key = active ? active.dataset.tab : 'overview';
  TABS.forEach(k => {
    const el = document.getElementById('btns-'+k);
    if (el) el.style.display = (k === key && k !== 'overview') ? 'flex' : 'none';
  });
  const bar = $('#sk .actions');
  if (bar) bar.style.display = (key === 'overview' || key === 'journal' || key === 'pending-handout'
    || key === 'product-card' || key === 'suppliers' || key === 'margin') ? 'none' : 'block';
}

// ---------- обзор остатков: поиск + фильтр по филиалу ----------
function filterOverview(){
  const q = $('#ov-q').value.trim().toLowerCase();
  const branch = $('#ov-branch').value;
  $$('#ov-table tbody tr').forEach(tr => {
    const matchQ = !q || tr.dataset.name.toLowerCase().includes(q);
    let matchBranch = true;
    if (branch === 'hq') matchBranch = +tr.dataset.hq > 0;
    if (branch === 'b1') matchBranch = +tr.dataset.b1 > 0;
    if (branch === 'b2') matchBranch = +tr.dataset.b2 > 0;
    if (branch === 'b3') matchBranch = +tr.dataset.b3 > 0;
    if (branch === 'b4') matchBranch = +tr.dataset.b4 > 0;
    tr.style.display = (matchQ && matchBranch) ? '' : 'none';
  });
}
$('#ov-q').addEventListener('input', filterOverview);
$('#ov-branch').addEventListener('change', filterOverview);

// ---------- generic: таблица приёма с закупкой/продажей (используется и в приёме руководства) ----------
function wireCostTable(tableSel, totalSel, countSel, addBtnSel){
  const table = $(tableSel);
  function calc(){
    let total = 0, units = 0, rows = 0;
    $$(tableSel + ' tbody tr').forEach(tr => {
      const qty  = +tr.querySelector('.i-qty').value  || 0;
      const cost = +tr.querySelector('.i-cost').value || 0;
      tr.querySelector('.i-sum').textContent = fmt(qty * cost);
      total += qty * cost; units += qty; rows++;
    });
    $(totalSel).textContent = fmt(total) + ' ₴';
    $(countSel).textContent = rows + ' поз. · ' + units + ' ед.';
  }
  table.addEventListener('input', calc);
  table.addEventListener('click', e => {
    if (e.target.classList.contains('row-del')) { e.target.closest('tr').remove(); calc(); }
  });
  if (addBtnSel) $(addBtnSel).addEventListener('click', () => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><input type="text" class="i-name" placeholder="Поиск товара или новый…"></td>
      <td><input type="number" class="qty i-qty" value="1" min="1"></td>
      <td class="money"><input type="number" class="qty i-cost" value="0" step="0.01" style="width:92px;text-align:right"></td>
      <td class="money"><input type="number" class="qty i-price" value="0" step="0.01" style="width:92px;text-align:right"></td>
      <td class="money i-sum">0,00</td>
      <td><button class="row-del" title="Удалить строку" aria-label="Удалить строку">✕</button></td>`;
    table.querySelector('tbody').appendChild(tr);
    tr.querySelector('.i-name').focus();
    calc();
  });
  calc();
}
wireCostTable('#ihq-items', '#ihq-total', '#ihq-count', '#ihq-add');

// ---------- списание руководством: переключатель назначения + расчёт ----------
$$('input[name="dhq-purpose"]').forEach(r => r.addEventListener('change', () => {
  $('#dhq-transfer-target').classList.toggle('show', r.value === 'transfer' && r.checked);
  $('#dhq-note').style.display = $('input[name="dhq-purpose"]:checked').value === 'transfer' ? 'flex' : 'none';
}));
$('#dhq-branch').addEventListener('change', e => $('#dhq-note-branch').textContent = e.target.value);

function calcDispatch(){
  let total = 0, rows = 0;
  $$('#dhq-items tbody tr').forEach(tr => {
    total += +tr.querySelector('.d-qty').value || 0; rows++;
  });
  $('#dhq-total').textContent = total;
  $('#dhq-count').textContent = rows + ' поз.';
  $('#dhq-empty').style.display = rows ? 'none' : 'block';
}
$('#dhq-items').addEventListener('input', calcDispatch);
$('#dhq-items').addEventListener('click', e => {
  if (e.target.classList.contains('row-del')) {
    const tr = e.target.closest('tr');
    const name = tr.dataset.name;
    tr.remove();
    calcDispatch();
    syncCatalogButtons();
  }
});
function syncCatalogButtons(){
  const chosen = new Set($$('#dhq-items tbody tr').map(tr => tr.dataset.name));
  $$('#dhq-catalog .pending-item').forEach(item => {
    const picked = chosen.has(item.dataset.name);
    item.classList.toggle('sel', picked);
    item.querySelector('.pick').textContent = picked ? '✓ в списании' : '+ Добавить';
  });
}
function addFromCatalog(item){
  const name = item.dataset.name, stock = +item.dataset.stock;
  if ($$('#dhq-items tbody tr').some(tr => tr.dataset.name === name)) return;
  const tr = document.createElement('tr');
  tr.dataset.stock = stock;
  tr.dataset.name = name;
  tr.innerHTML = `
    <td>${name}</td>
    <td class="money">${stock}</td>
    <td><input type="number" class="qty d-qty" value="${Math.min(1, stock)}" min="0" max="${stock}"></td>
    <td><button class="row-del" title="Удалить строку" aria-label="Удалить строку">✕</button></td>`;
  $('#dhq-items tbody').appendChild(tr);
  calcDispatch();
  syncCatalogButtons();
}
$('#dhq-catalog').addEventListener('click', e => {
  const item = e.target.closest('.pending-item');
  if (item) addFromCatalog(item);
});
$('#dhq-catalog').addEventListener('keydown', e => {
  const item = e.target.closest('.pending-item');
  if (item && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); addFromCatalog(item); }
});
// проставляем data-name существующим предзаполненным строкам
$$('#dhq-items tbody tr').forEach(tr => { if (!tr.dataset.name) tr.dataset.name = tr.children[0].textContent.trim(); });
syncCatalogButtons();
calcDispatch();

// ---------- приём филиала: источник прихода ----------
function toggleIbrSource(){
  const v = $('#ibr-source').value;
  $('#ibr-pending-sec').style.display = v === 'hq' ? 'block' : 'none';
  $('#ibr-catalog-sec').style.display = v === 'hq' ? 'none' : 'block';
}
$('#ibr-source').addEventListener('change', toggleIbrSource);
toggleIbrSource();

// ---------- приём филиала: выбор перевода из очереди (только «в пути») ----------
$('#ibr-list').addEventListener('click', e => {
  const row = e.target.closest('.pending-item');
  if (!row) return;
  $$('#ibr-list .pending-item').forEach(x => {
    x.classList.remove('sel');
    x.querySelector('.pick').textContent = 'Выбрать →';
  });
  row.classList.add('sel');
  row.querySelector('.pick').textContent = '✓ выбран';
});

// ---------- приём филиала: строка таблицы позиций (общий шаблон) ----------
function makeIbrRow(name, expected){
  const tr = document.createElement('tr');
  tr.dataset.name = name || '';
  const expectedTxt = expected == null ? '—' : expected;
  const maxAttr = expected == null ? '' : `max="${expected}"`;
  const defaultQty = expected == null ? 1 : expected;
  const nameCell = expected == null
    ? `<input type="text" class="ibr-name" list="product-catalog" placeholder="Начните вводить название…" value="${name || ''}">`
    : name;
  tr.innerHTML = `
    <td>${nameCell}</td>
    <td class="money">${expectedTxt}</td>
    <td><input type="number" class="qty ibr-qty" value="${defaultQty}" min="0" ${maxAttr}></td>
    <td><select class="ibr-order"><option value="">— не относится к заказу —</option></select></td>
    <td><input type="number" class="qty ibr-order-qty" value="0" min="0" disabled></td>
    <td><input type="text" placeholder="комментарий"></td>
    <td><button class="row-del" title="Удалить строку" aria-label="Удалить строку">✕</button></td>`;
  return tr;
}

// ---------- приём филиала: добавление товара по одному (прямая поставка / другое) ----------
$('#ibr-add-item').addEventListener('click', () => {
  const tr = makeIbrRow('', null);
  $('#ibr-items tbody').appendChild(tr);
  wireIbrRow(tr);
  tr.querySelector('.ibr-name').focus();
  checkDiscrepancy();
});

// ---------- приём филиала: привязка к строке заказа + удаление (делегирование на новые строки тоже) ----------
function wireIbrRow(row){
  const sel = row.querySelector('.ibr-order');
  const qtyInput = row.querySelector('.ibr-order-qty');
  sel.addEventListener('change', () => {
    qtyInput.disabled = !sel.value;
    if (!sel.value) qtyInput.value = 0;
  });
}
$$('#ibr-items tbody tr').forEach(wireIbrRow);
$('#ibr-items').addEventListener('click', e => {
  if (e.target.classList.contains('row-del')) { e.target.closest('tr').remove(); checkDiscrepancy(); }
});

function checkDiscrepancy(){
  let mismatch = false;
  $$('#ibr-items tbody tr').forEach(tr => {
    const expectedTxt = tr.children[1].textContent.trim();
    if (expectedTxt === '—') return;
    const expected = +expectedTxt;
    const got = +tr.querySelector('.ibr-qty').value || 0;
    if (got !== expected) mismatch = true;
  });
  $('#ibr-note').style.display = mismatch ? 'flex' : 'none';
}
$('#ibr-items').addEventListener('input', checkDiscrepancy);
checkDiscrepancy();

// ---------- generic add-row для простых таблиц (заказ) ----------
$('#ord-add').addEventListener('click', () => {
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td><input type="text" class="o-name" placeholder="Название товара"></td>
    <td class="money" style="color:var(--muted)">—</td>
    <td><input type="number" class="qty o-qty" value="1" min="1"></td>
    <td><input type="text" placeholder="Комментарий"></td>
    <td><button class="row-del" title="Удалить строку" aria-label="Удалить строку">✕</button></td>`;
  $('#ord-items tbody').appendChild(tr);
  tr.querySelector('.o-name').focus();
});
$('#ord-items').addEventListener('click', e => {
  if (e.target.classList.contains('row-del')) e.target.closest('tr').remove();
});
// ---------- журнал документов: фильтры + разворот строк ----------
$('#j-filters').addEventListener('click', e => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  $$('#j-filters .chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  const f = chip.dataset.f;
  $$('#j-list .jrow').forEach(row => {
    const tags = row.dataset.tags.split(' ');
    row.style.display = (f === 'all' || tags.includes(f)) ? 'grid' : 'none';
    const detail = document.getElementById(row.dataset.detail);
    if (row.style.display === 'none' && detail) { detail.classList.remove('show'); row.classList.remove('open'); }
  });
});
$('#j-list').addEventListener('click', e => {
  const row = e.target.closest('.jrow');
  if (!row) return;
  const detail = document.getElementById(row.dataset.detail);
  if (!detail) return;
  row.classList.toggle('open');
  detail.classList.toggle('show');
});

// ---------- обзор остатков: показать минимальные остатки ----------
$('#ov-show-min').addEventListener('change', e => {
  $$('.ov-min-col').forEach(el => el.style.display = e.target.checked ? '' : 'none');
});

// ---------- себестоимость и маржа: демо-разблокировка (ролевой шлюз) ----------
const marginUnlockBtn = document.getElementById('margin-unlock');
if (marginUnlockBtn) marginUnlockBtn.addEventListener('click', () => {
  $('#margin-gate').style.display = 'none';
  $('#margin-content').style.display = 'block';
});
// ---------- оплачено, не выдано: поиск + фильтр филиала + статус ----------
function filterPending(){
  const q = $('#ph-q').value.trim().toLowerCase();
  const branch = $('#ph-branch').value;
  const status = $('#ph-filters .chip.active').dataset.f;
  let visible = 0;
  $$('#ph-list .ph-row').forEach(row => {
    const text = row.querySelector('.who').textContent.toLowerCase() + ' ' + row.querySelector('.sub').textContent.toLowerCase();
    const matchQ = !q || text.includes(q);
    const matchBranch = !branch || row.dataset.branch === branch;
    const matchStatus = status === 'all' || row.dataset.status === status;
    const show = matchQ && matchBranch && matchStatus;
    row.style.display = show ? 'grid' : 'none';
    if (show) visible++;
  });
  $('#ph-empty').style.display = visible ? 'none' : 'block';
}
$('#ph-q').addEventListener('input', filterPending);
$('#ph-branch').addEventListener('change', filterPending);
$('#ph-filters').addEventListener('click', e => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  $$('#ph-filters .chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  filterPending();
});
$('#ph-list').addEventListener('click', e => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;
  const row = btn.closest('.ph-row');
  if (btn.dataset.action === 'issue') {
    const today = new Date().toLocaleDateString('ru-RU');
    row.dataset.status = 'issued';
    row.querySelector('.jstatus').className = 'jstatus st-issued';
    row.querySelector('.jstatus').textContent = 'Выдано ' + today;
    btn.outerHTML = '<span class="hint" style="grid-column:6">Марина О.</span>';
  } else if (btn.dataset.action === 'toorder') {
    btn.textContent = '✓ Добавлено в ЗАК-000031';
    btn.disabled = true;
    btn.style.opacity = .6;
  }
  filterPending();
});
filterPending();

})();
