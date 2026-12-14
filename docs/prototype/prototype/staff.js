/* ===== Сотрудники: список + личное дело (просмотр) ===== */
(function(){
const TODAY = new Date(2026,8,6);
const PRO='Pro School', WHITE='White School', URBAN='Urban School', SUGAR='Sugar School', HQ='Центральный офис';
const C = {brand:'#6A45DE', green:'#1E7A4B', amber:'#C77A0A', blue:'#1C6BC9', red:'#C3352B'};
const D = s => s ? new Date(s+'T00:00:00') : null;
const p2 = n => String(n).padStart(2,'0');
const fd = d => d ? p2(d.getDate())+'.'+p2(d.getMonth()+1)+'.'+d.getFullYear() : '';
const fds = d => d ? p2(d.getDate())+'.'+p2(d.getMonth()+1) : '';
const days = (a,b) => Math.round((b-a)/86400000);
const plural = (n,a,b,c) => { const m=Math.abs(n)%100, k=m%10; return m>10&&m<20?c:k>1&&k<5?b:k===1?a:c; };
const dayW = n => n+' '+plural(n,'день','дня','дней');

/* ---------- демо-данные ---------- */
const P = (branch,title,color,from,status='работает',to=null) => ({branch,title,color,from,to,status});
const DOC = (type,title,number,issued,expires,files,verified) => ({type,title,number,issued,expires,files,verified});
const EV = (type,from,to,status,comment='') => ({type,from,to,status,comment});
const Q = (cat,dir,date,text,who,extra={}) => Object.assign({cat,dir,date,text,who},extra);
const AU = (action,text,who,at) => ({action,text,who,at});

const EMP = [
{id:1, ln:'Агафонова', fn:'Ирина', mn:'Сергеевна', status:'Работает',
 pos:[P(WHITE,'Администратор',C.brand,'2023-03-14')],
 phone:'+380 (50) 123-45-67', email:'i.agafonova@totalschool.ua', birth:'1994-05-21',
 phone2:'+380 (67) 765-43-21', messengers:[['Telegram','@irina_agafonova'],['Viber','+380 50 123 45 67']],
 address:'Одесса, ул. Академика Королёва, 12, кв. 45',
 emergency:[['Муж, Дмитрий','+380 (96) 555-01-02'],['Мама, Светлана','+380 (50) 555-03-04']],
 inn:'3412345638', desc:'Основной администратор White School, дневная смена.',
 hire:'2023-03-14', type:'Полная', form:'Трудовой договор', manager:'Шевченко Марина Викторовна',
 schedule:'Пн–Пт, 9:00–18:00', sysRole:'Администратор филиала',
 docs:[DOC('ID','Паспорт / ID','АА 123456','2019-08-12',null,2,true), DOC('ИНН','ИНН','3412345638','2019-09-01',null,1,true),
       DOC('Медкнижка','Медицинская книжка','№ 77-4521','2025-10-15','2026-10-15',1,true),
       DOC('Договор','Трудовой договор','ТД-2023/41','2023-03-14',null,1,true), DOC('Диплом','Диплом о высшем образовании','',null,null,0,false)],
 fin:{form:'Трудовой договор', rate:28000, cur:'UAH', bonus:'5% от продаж учебников', iban:'UA213223130000026007233566001', recipient:'Агафонова Ирина Сергеевна', paydays:'5 и 20 число'},
 edu:[{kind:'вуз',title:'ОНУ им. Мечникова, филология',org:'',result:'бакалавр',year:2016,ok:false},
      {kind:'курс',title:'Работа с клиентами',org:'Total School Academy',result:'сдан',year:2024,ok:true},
      {kind:'язык',title:'Английский язык',org:'Cambridge',result:'B2',year:2022,ok:true}],
 events:[EV('Отпуск','2026-08-01','2026-08-14','проведено'), EV('Отпуск','2026-12-24','2027-01-04','запланировано','Новогодние каникулы'),
         EV('Больничный','2026-02-10','2026-02-14','проведено'), EV('Изменение ставки','2026-03-01',null,'проведено','Пересмотр ставки')],
 leaveLeft:12, sick:5,
 hrNotes:[{t:'Хорошо ведёт конфликтные ситуации с родителями, можно ставить старшей смены.', who:'Кириленко Е.', at:'12.06.2026'}],
 quality:[Q('пунктуальность','негатив','2026-09-02','Опоздание 15 мин','Лаца Е. Л.'),
          Q('замена','позитив','2026-08-28','Заменила Мороз Д. на вечернюю смену','Лаца Е. Л.'),
          Q('мероприятие','позитив','2026-08-15','Организатор летнего открытого урока','Кириленко Е.'),
          Q('жалоба','негатив','2026-07-30','Не перезвонили по вопросу оплаты (источник: мама ученика Артёма К.)','Лаца Е. Л.',{hidden:true}),
          Q('внешний вид','позитив','2026-07-10','Опрятный вид, дресс-код соблюдён','Лаца Е. Л.'),
          Q('пунктуальность','негатив','2026-06-02','Опоздание 10 мин','Лаца Е. Л.',{back:true})],
 audit:[AU('updated','Изменён телефон','Кириленко Е.','03.07.2026, 11:20'), AU('status_changed','Статус документа «Договор»: проверен','Кириленко Е.','01.07.2026, 16:05'),
        AU('created','Добавлено кадровое событие: отпуск','Кириленко Е.','25.06.2026, 10:12')]},

{id:2, ln:'Мороз', fn:'Дарья', mn:'Олеговна', status:'Работает',
 pos:[P(PRO,'Преподаватель английского','#1C6BC9','2022-09-01'), P(SUGAR,'Преподаватель английского','#C77A0A','2024-01-15')],
 phone:'+380 (63) 222-18-40', email:'d.moroz@totalschool.ua', birth:'1991-11-03',
 phone2:'', messengers:[['Telegram','@daria_moroz']], address:'Одесса, пр. Гагарина, 30, кв. 8',
 emergency:[['Сестра, Алина','+380 (93) 410-22-11'],['','']],
 inn:'2987654310', desc:'Ведёт группы A2–B2, подготовка к Cambridge.',
 hire:'2022-09-01', type:'Частичная', form:'ФЛП', manager:'Романенко Елена Андреевна',
 schedule:'Вт, Чт, Сб — по расписанию групп', sysRole:'Педагог',
 docs:[DOC('ID','Паспорт / ID','ВН 556677','2018-05-30',null,2,true), DOC('Сертификат','Сертификат CELTA','№ C-88214','2020-06-10',null,1,true),
       DOC('Медкнижка','Медицинская книжка','№ 55-1002','2025-03-01','2026-09-30',1,true), DOC('Договор','Договор ФЛП','ФЛП-2022/17','2022-09-01',null,1,false)],
 fin:{form:'ФЛП (3-я группа)', rate:420, cur:'UAH', bonus:'Фикс за академ. час', iban:'UA443052990000026001000123456', recipient:'ФОП Мороз Дарья Олеговна', paydays:'10 число'},
 edu:[{kind:'вуз',title:'ОНУ им. Мечникова, романо-германская филология',org:'',result:'магистр',year:2014,ok:false},
      {kind:'сертификат',title:'CELTA',org:'Cambridge Assessment',result:'Pass B',year:2020,ok:true}],
 events:[EV('Отпуск','2026-07-06','2026-07-19','проведено'), EV('Отгул','2026-09-18',null,'запланировано','Семейные обстоятельства')],
 leaveLeft:8, sick:0, hrNotes:[],
 quality:[Q('замена','позитив','2026-09-05','Вышла вместо Лисенко Т. на утреннюю группу','Лаца Е. Л.'),
          Q('мероприятие','позитив','2026-08-20','Автор сценария праздника «Welcome Back»','Кириленко Е.'),
          Q('пунктуальность','нейтрально','2026-08-12','Пришла за 10 минут до начала, группа подготовлена','Лаца Е. Л.')],
 audit:[AU('updated','Изменён график работы','Кириленко Е.','22.06.2026, 09:48'), AU('downloaded','Скачан документ «Сертификат CELTA»','Кириленко Е.','10.06.2026, 14:30')]},

{id:3, ln:'Ковальчук', fn:'Андрей', mn:'Петрович', status:'Испытательный срок',
 pos:[P(URBAN,'Преподаватель математики','#1E7A4B','2026-08-18')],
 phone:'+380 (97) 301-44-90', email:'a.kovalchuk@totalschool.ua', birth:'1998-02-14',
 phone2:'', messengers:[['Telegram','@andrii_k']], address:'Одесса, ул. Люстдорфская дорога, 90',
 emergency:[['Отец, Пётр','+380 (50) 700-11-22'],['','']], inn:'3110554421', desc:'',
 hire:'2026-08-18', type:'Частичная', form:'ГПХ', manager:'Романенко Елена Андреевна',
 schedule:'Пн, Ср, Пт — после 15:00', sysRole:'Педагог',
 docs:[DOC('ID','Паспорт / ID','КМ 220044','2020-02-20',null,2,true), DOC('Диплом','Диплом бакалавра','',null,null,0,false), DOC('Медкнижка','Медицинская книжка','',null,null,0,false)],
 fin:{form:'ГПХ', rate:350, cur:'UAH', bonus:'—', iban:'UA903052990000026009000777888', recipient:'Ковальчук Андрей Петрович', paydays:'10 число'},
 edu:[{kind:'вуз',title:'ОНУ им. Мечникова, математика',org:'',result:'бакалавр',year:2020,ok:false}],
 events:[EV('Прочее','2026-08-18',null,'проведено','Начало испытательного срока: 3 месяца')], leaveLeft:0, sick:0,
 hrNotes:[{t:'Испытательный срок до 18.11. Оценить после двух открытых уроков.', who:'Кириленко Е.', at:'18.08.2026'}],
 quality:[Q('пунктуальность','позитив','2026-09-03','Приходит заранее','Романенко Е.'), Q('жалоба','негатив','2026-08-31','Ученик пожаловался, что быстро объясняет тему (источник: ученик 9 класса)','Романенко Е.')],
 audit:[AU('created','Создана карточка сотрудника','Кириленко Е.','18.08.2026, 10:00')]},

{id:4, ln:'Шевченко', fn:'Марина', mn:'Викторовна', status:'Работает',
 pos:[P(PRO,'Администратор','#1C6BC9','2021-06-01')],
 phone:'+380 (66) 118-90-03', email:'m.shevchenko@totalschool.ua', birth:'1989-09-30',
 phone2:'+380 (48) 700-55-12', messengers:[['Viber','+380 66 118 90 03']], address:'Одесса, ул. Ришельевская, 21, кв. 3',
 emergency:[['Муж, Сергей','+380 (50) 818-00-20'],['','']], inn:'2754329907', desc:'Старший администратор, наставник новых сотрудников.',
 hire:'2021-06-01', type:'Полная', form:'Трудовой договор', manager:'Романенко Елена Андреевна',
 schedule:'Вт–Сб, 12:00–21:00', sysRole:'Администратор филиала',
 docs:[DOC('ID','Паспорт / ID','СН 778899','2017-03-14',null,2,true), DOC('Договор','Трудовой договор','ТД-2021/09','2021-06-01',null,1,true), DOC('Медкнижка','Медицинская книжка','№ 12-3300','2024-07-01','2026-08-30',1,true)],
 fin:{form:'Трудовой договор', rate:31000, cur:'UAH', bonus:'3% от продаж', iban:'UA553052990000026005000321654', recipient:'Шевченко Марина Викторовна', paydays:'5 и 20 число'},
 edu:[{kind:'курс',title:'Управление конфликтами',org:'Total School Academy',result:'сдан',year:2023,ok:true}],
 events:[EV('Повышение','2025-01-10',null,'проведено','Старший администратор')], leaveLeft:14, sick:2, hrNotes:[],
 quality:[Q('мероприятие','позитив','2026-08-25','Организатор дня открытых дверей','Кириленко Е.'), Q('внешний вид','позитив','2026-08-05','Всё в порядке','Кириленко Е.')],
 audit:[AU('updated','Изменена должность: старший администратор','Кириленко Е.','10.01.2025, 12:00')]},

{id:5, ln:'Бойко', fn:'Ольга', mn:'Николаевна', status:'В отпуске',
 pos:[P(WHITE,'Методист','#6A45DE','2020-02-03')],
 phone:'+380 (93) 555-12-77', email:'o.boyko@totalschool.ua', birth:'1985-04-17',
 phone2:'', messengers:[['WhatsApp','+380 93 555 12 77']], address:'Одесса, ул. Дерибасовская, 7, кв. 12',
 emergency:[['Дочь, Анна','+380 (63) 100-20-30'],['','']], inn:'2512398844', desc:'Ведёт методические материалы и аттестацию.',
 hire:'2020-02-03', type:'Полная', form:'Трудовой договор', manager:'Кириленко Е.',
 schedule:'Пн–Пт, 10:00–18:00', sysRole:'Методист',
 docs:[DOC('ID','Паспорт / ID','ЕЕ 301122','2016-12-01',null,2,true), DOC('Диплом','Диплом магистра','№ 4455-В','2008-06-25',null,1,true), DOC('Договор','Трудовой договор','ТД-2020/03','2020-02-03',null,1,true)],
 fin:{form:'Трудовой договор', rate:34000, cur:'UAH', bonus:'—', iban:'UA773052990000026004000987654', recipient:'Бойко Ольга Николаевна', paydays:'5 и 20 число'},
 edu:[{kind:'вуз',title:'ОНПУ, педагогика',org:'',result:'магистр',year:2008,ok:false},{kind:'курс',title:'Методика преподавания английского',org:'British Council',result:'сдан',year:2021,ok:true}],
 events:[EV('Отпуск','2026-09-01','2026-09-14','проведено','Очередной отпуск')], leaveLeft:10, sick:3, hrNotes:[],
 quality:[Q('мероприятие','позитив','2026-08-10','Автор программы летнего интенсива','Кириленко Е.')],
 audit:[AU('status_changed','Статус изменён: В отпуске','Кириленко Е.','01.09.2026, 09:00')]},

{id:6, ln:'Лисенко', fn:'Тарас', mn:'Игоревич', status:'Работает',
 pos:[P(SUGAR,'Преподаватель английского','#C77A0A','2023-09-01')],
 phone:'+380 (95) 410-60-20', email:'t.lysenko@totalschool.ua', birth:'1996-07-08',
 phone2:'', messengers:[['Telegram','@taras_l']], address:'Одесса, ул. Среднефонтанская, 19',
 emergency:[['Мама, Ирина','+380 (50) 333-44-55'],['','']], inn:'3004455167', desc:'',
 hire:'2023-09-01', type:'Частичная', form:'ФЛП', manager:'Романенко Елена Андреевна',
 schedule:'Пн–Пт, 14:00–20:00', sysRole:'Педагог',
 docs:[DOC('ID','Паспорт / ID','ВК 998877','2022-04-18',null,2,true), DOC('Сертификат','TKT Module 1–3','№ TKT-5521','2022-02-01',null,1,true), DOC('Договор','Договор ФЛП','ФЛП-2023/31','2023-09-01',null,0,false)],
 fin:{form:'ФЛП (2-я группа)', rate:400, cur:'UAH', bonus:'Фикс за академ. час', iban:'UA313052990000026007000444555', recipient:'ФОП Лисенко Тарас Игоревич', paydays:'10 число'},
 edu:[{kind:'вуз',title:'ОНУ им. Мечникова, английская филология',org:'',result:'бакалавр',year:2018,ok:false}],
 events:[EV('Больничный','2026-08-24','2026-08-28','проведено')], leaveLeft:15, sick:5, hrNotes:[],
 quality:[Q('пунктуальность','негатив','2026-09-01','Опоздание 20 мин','Лаца Е. Л.'), Q('замена','негатив','2026-08-29','Отказался от замены в субботу','Лаца Е. Л.')],
 audit:[AU('updated','Загружен документ «TKT Module 1–3»','Кириленко Е.','15.05.2026, 13:22')]},

{id:7, ln:'Романенко', fn:'Елена', mn:'Андреевна', status:'Работает',
 pos:[P(URBAN,'Старший администратор','#1E7A4B','2019-09-01'), P(PRO,'Заместитель руководителя','#1C6BC9','2024-03-01')],
 phone:'+380 (50) 900-12-12', email:'e.romanenko@totalschool.ua', birth:'1987-12-25',
 phone2:'+380 (48) 700-12-12', messengers:[['Telegram','@elena_r'],['Viber','+380 50 900 12 12']], address:'Одесса, ул. Генуэзская, 1, кв. 60',
 emergency:[['Муж, Игорь','+380 (67) 900-30-40'],['','']], inn:'2680011250', desc:'Отвечает за Urban School и помогает Pro School.',
 hire:'2019-09-01', type:'Полная', form:'Трудовой договор', manager:'Кириленко Е.',
 schedule:'Пн–Пт, 9:00–18:00', sysRole:'Главный администратор',
 docs:[DOC('ID','Паспорт / ID','ММ 112200','2015-10-10',null,2,true), DOC('Договор','Трудовой договор','ТД-2019/12','2019-09-01',null,1,true), DOC('Медкнижка','Медицинская книжка','№ 33-7788','2025-11-01','2026-11-01',1,true)],
 fin:{form:'Трудовой договор', rate:42000, cur:'UAH', bonus:'Бонус по KPI филиала', iban:'UA663052990000026002000112233', recipient:'Романенко Елена Андреевна', paydays:'5 и 20 число'},
 edu:[{kind:'вуз',title:'ОНЭУ, менеджмент',org:'',result:'магистр',year:2010,ok:false}],
 events:[EV('Повышение','2024-03-01',null,'проведено','Совмещение: Pro School')], leaveLeft:16, sick:0,
 hrNotes:[{t:'Кандидат на должность руководителя сети филиалов.', who:'Михаил В.', at:'02.07.2026'}],
 quality:[Q('мероприятие','позитив','2026-08-30','Организатор выездного дня для педагогов','Кириленко Е.')],
 audit:[AU('updated','Добавлена должность: Pro School','Кириленко Е.','01.03.2024, 10:00')]},

{id:8, ln:'Петренко', fn:'Игорь', mn:'Юрьевич', status:'Работает',
 pos:[P(HQ,'Бухгалтер','#53506B','2021-01-11')],
 phone:'+380 (44) 700-90-90', email:'i.petrenko@totalschool.ua', birth:'1982-06-02',
 phone2:'', messengers:[], address:'Одесса, ул. Мечникова, 5, кв. 33',
 emergency:[['Жена, Ольга','+380 (50) 111-22-33'],['','']], inn:'2420387715', desc:'',
 hire:'2021-01-11', type:'Полная', form:'Трудовой договор', manager:'Михаил В.',
 schedule:'Пн–Пт, 10:00–18:00', sysRole:'Бухгалтер',
 docs:[DOC('ID','Паспорт / ID','ТР 445566','2014-01-20',null,2,true), DOC('Договор','Трудовой договор','ТД-2021/01','2021-01-11',null,1,true)],
 fin:{form:'Трудовой договор', rate:38000, cur:'UAH', bonus:'—', iban:'UA283052990000026008000665544', recipient:'Петренко Игорь Юрьевич', paydays:'5 и 20 число'},
 edu:[{kind:'вуз',title:'ОНЭУ, учёт и аудит',org:'',result:'магистр',year:2005,ok:false}],
 events:[], leaveLeft:24, sick:0, hrNotes:[], quality:[],
 audit:[AU('created','Создана карточка сотрудника','Михаил В.','11.01.2021, 10:00')]}
];
EMP.forEach(e => { e.revealed = {}; e.session = []; });

/* ---------- права по ролям ---------- */
const vr = () => (typeof role === 'string' ? role : 'admin');
const MY_BRANCH = WHITE;
const perm = {
  seeAll:   () => vr() !== 'admin',
  finance:  () => vr() === 'super',
  hr:       () => vr() !== 'admin',               /* заметки HR и история */
  reveal:   () => vr() !== 'admin',               /* раскрытие ИНН */
  editHead: () => vr() !== 'admin',
  editOps:  () => true                             /* должности, события, качество */
};
const activePos = e => e.pos.filter(p => p.status === 'работает');
const visible = e => perm.seeAll() || activePos(e).some(p => p.branch === MY_BRANCH);

/* ---------- расчёты ---------- */
const fullName = e => e.ln+' '+e.fn+' '+e.mn;
const initials = e => (e.ln[0]+e.fn[0]).toUpperCase();
function span(from, to){
  let m = (to.getFullYear()-from.getFullYear())*12 + to.getMonth()-from.getMonth();
  if(to.getDate() < from.getDate()) m--;
  return {y:Math.floor(m/12), m:m%12};
}
function tenure(e){ const s = span(D(e.hire), TODAY); return (s.y?s.y+' г. ':'')+s.m+' мес.'; }
function age(e){ const b=D(e.birth); let a=TODAY.getFullYear()-b.getFullYear();
  if(TODAY.getMonth()<b.getMonth() || (TODAY.getMonth()===b.getMonth() && TODAY.getDate()<b.getDate())) a--; return a; }
function titleLine(e){
  const ps = activePos(e).length ? activePos(e) : e.pos, t = [...new Set(ps.map(p=>p.title))].join(' / ');
  const b = [...new Set(ps.map(p=>p.branch))].join(', ');
  return {t:t||'—', b:b||'—'};
}
function docStatus(d){
  if(!d.files) return {l:'Нет файла', c:'red'};
  if(d.expires){ const left = days(TODAY, D(d.expires));
    if(left < 0) return {l:'Просрочен', c:'red'};
    if(left <= 60) return {l:'Истекает', c:'orange'}; }
  return d.verified ? {l:'Проверен', c:'green'} : {l:'Загружен', c:'out'};
}
const docProblems = e => e.docs.map(docStatus).filter(s => s.c === 'red' || s.c === 'orange').length;
const STATUS_C = {'Работает':'green','В отпуске':'blue','Испытательный срок':'orange','Приостановлен':'orange','Уволен':'red'};

const mask = {
  inn: v => '•••• ••'+v.slice(-2),
  rate: () => '••••• ₴',
  iban: v => 'UA•• •••• •••• •••• '+v.slice(-4)
};
const money = (n,cur) => n.toLocaleString('ru-RU')+' '+(cur==='UAH'?'₴':cur);
const ibanFmt = v => v.replace(/(.{4})/g,'$1 ').trim();

/* ---------- состояние ---------- */
let showArch = false, view = 'list', curId = null, q = '', fBranch = '', fStatus = '', qDays = 90, menuOpen = false;
const BADGE = (l,c) => `<span class="sb sb-${c}">${esc(l)}</span>`;
const get = id => EMP.find(e => e.id === id);
const root = () => document.getElementById('staff-root');
const nowStr = () => fd(TODAY)+', '+(typeof shift !== 'undefined' ? shift.now : '14:20');
const who = () => (typeof ROLES !== 'undefined' ? ROLES[vr()].name : '—');

function audit(e, action, text){ e.session.unshift(AU(action, text, who(), nowStr())); }
const AUD_L = {created:'создание', updated:'изменение', deleted:'удаление', viewed_sensitive:'просмотр скрытого', downloaded:'скачивание', status_changed:'смена статуса', password_reset:'сброс пароля'};

/* ---------- список ---------- */
function renderList(){
  const branches = [...new Set(EMP.flatMap(e => e.pos.map(p => p.branch)))];
  const list = EMP.filter(visible).filter(e => {
    if(e.archived && !showArch) return false;
    if(q && !(fullName(e)+' '+e.email+' '+e.phone).toLowerCase().includes(q.toLowerCase())) return false;
    if(fBranch && !activePos(e).some(p => p.branch === fBranch)) return false;
    if(fStatus && e.status !== fStatus) return false;
    return true;
  });
  const attn = list.filter(e => docProblems(e) > 0).length;
  const rows = list.map(e => {
    const t = titleLine(e), pr = docProblems(e);
    return `<tr class="hr-row" onclick="hrOpen(${e.id})">
      <td class="hr-c-name"><div class="hr-who"><span class="hr-av hr-av-sm">${initials(e)}</span>
        <div><button class="hr-link" onclick="event.stopPropagation();hrOpen(${e.id})">${esc(fullName(e))}</button>
        <div class="hr-sub">${esc(t.t)}</div></div></div></td>
      <td>${esc(t.b)}</td>
      <td>${BADGE(e.status, STATUS_C[e.status]||'out')}</td>
      <td class="hr-nowrap"><span class="num">${esc(e.phone)}</span></td>
      <td>${pr ? BADGE('Документы: '+pr, 'orange') : '<span class="hr-ok">всё в порядке</span>'}</td>
    </tr>`;
  }).join('');
  root().innerHTML = `
    <div class="page-head"><h1>Сотрудники</h1>
      <span class="page-meta">${perm.seeAll() ? 'вся сеть' : 'только ваш филиал · '+MY_BRANCH}<b>${list.length}</b></span></div>
    <section class="panel" aria-labelledby="hr-list-h">
      <div class="panel-head"><h2 id="hr-list-h">Список</h2>
        <div class="counters"><span>Всего <b class="num">${list.length}</b></span>${attn?`<span class="hot">С замечаниями по документам <b class="num">${attn}</b></span>`:''}</div></div>
      <div class="hr-filters">
        <input type="search" class="hr-in" id="hr-q" placeholder="Поиск по имени, телефону, e-mail" aria-label="Поиск сотрудника" value="${esc(q)}" oninput="hrFilter('q',this.value)">
        <select class="hr-in" aria-label="Филиал" onchange="hrFilter('b',this.value)" ${perm.seeAll()?'':'disabled'}>
          <option value="">Все филиалы</option>${branches.map(b=>`<option ${fBranch===b?'selected':''}>${b}</option>`).join('')}</select>
        <label class="hr-check hr-arch"><input type="checkbox" ${showArch?'checked':''} onchange="hrFilter('a',this.checked)"> Показывать архив</label>
        <select class="hr-in" aria-label="Статус" onchange="hrFilter('s',this.value)">
          <option value="">Все статусы</option>${Object.keys(STATUS_C).map(s=>`<option ${fStatus===s?'selected':''}>${s}</option>`).join('')}</select>
      </div>
      <div class="hr-scroll"><table class="hr-table">
        <thead><tr><th scope="col">Сотрудник</th><th scope="col">Филиалы</th><th scope="col">Статус</th><th scope="col">Телефон</th><th scope="col">Документы</th></tr></thead>
        <tbody>${rows || '<tr><td colspan="5" class="empty">Никого не нашли по этим условиям</td></tr>'}</tbody></table></div>
    </section>`;
  const inp = document.getElementById('hr-q');
  if(inp && document.activeElement === document.body && q){ inp.focus(); inp.setSelectionRange(q.length,q.length); }
}
window.hrFilter = (k,v) => {
  if(k==='q') q=v; if(k==='b') fBranch=v; if(k==='s') fStatus=v; if(k==='a') showArch=v;
  const had = k==='q'; renderList();
  if(had){ const i=document.getElementById('hr-q'); i.focus(); i.setSelectionRange(v.length,v.length); }
};
window.hrOpen = id => { if(editing && editing.dirty){ lockMsg(); return; } editing = null; noteDraft = ''; noteDel = null; curId = id; view = 'card'; menuOpen = false; qDays = 90; render(); window.scrollTo(0,0); };
window.hrBack = () => { if(editing && editing.dirty){ lockMsg(); return; } editing = null; view = 'list'; curId = null; render(); window.scrollTo(0,0); };

/* ---------- карточка ---------- */
const kv = (k,v,extra='') => `<div class="hr-kv"><span class="hr-k">${k}</span><span class="hr-v${extra}">${v}</span></div>`;
const blockHead = (id,title,right='') => `<div class="panel-head"><h2 id="${id}">${title}</h2>${right}</div>`;
const editBtn = (what,label='✎ Изменить') => `<button class="btn btn-sm" onclick="hrSoon('${what}')">${label}</button>`;
window.hrSoon = w => toast((w||'Редактирование')+': следующим шагом');

function secret(e, key, shown, hidden, canReveal){
  const on = e.revealed[key];
  const btn = canReveal ? ` <button class="hr-reveal" onclick="hrReveal(${e.id},'${key}')" aria-pressed="${!!on}">${on?'скрыть':'показать'}</button>` : '';
  return `<span class="num">${on && canReveal ? shown : hidden}</span>${btn}`;
}
window.hrReveal = (id,key) => {
  const e = get(id); e.revealed[key] = !e.revealed[key];
  if(e.revealed[key]) audit(e,'viewed_sensitive','Раскрыто поле: '+({inn:'ИНН',rate:'Ставка',iban:'IBAN'})[key]);
  renderCard();
};
window.hrMenu = () => { menuOpen = !menuOpen; renderCard(); };
window.hrPeriod = v => { qDays = +v; renderCard(); document.getElementById('hr-per').focus(); };

function blockHeader(e){
  if(isEd(e,'head')) return formPanel(e);
  const t = titleLine(e);
  const canMenu = perm.editHead();
  return `<section class="panel hr-head" aria-label="Шапка карточки"><div class="hr-head-in">
    <span class="hr-av hr-av-lg" aria-hidden="true">${initials(e)}</span>
    <div class="hr-head-main">
      <div class="hr-name-row"><h1>${esc(fullName(e))}</h1>${BADGE(e.status, STATUS_C[e.status]||'out')}${e.archived?BADGE('В архиве','out'):''}</div>
      <div class="hr-sub">${esc(t.t)} · ${esc(t.b)} · в компании ${tenure(e)}</div>
      <div class="hr-contacts"><a href="tel:${e.phone.replace(/[^+\d]/g,'')}" class="num">${esc(e.phone)}</a>
        <a href="mailto:${esc(e.email)}">${esc(e.email)}</a>
        <span>${fd(D(e.birth))} (${age(e)} ${plural(age(e),'год','года','лет')})</span></div>
    </div>
    ${canMenu ? `<div class="hr-head-acts">${hrEditBtn('head')}
      <div class="hr-menu-wrap"><button class="btn" aria-haspopup="true" aria-expanded="${menuOpen}" aria-label="Другие действия" onclick="hrMenu()">⋯</button>
      ${menuOpen ? `<div class="hr-menu" role="menu">
        <button role="menuitem" onclick="hrAct('reset')">Сбросить пароль</button>
        <button role="menuitem" onclick="hrAct('export')">Экспорт PDF</button>
        <hr>
        ${e.status!=='Уволен'?`<button role="menuitem" class="danger" onclick="hrAct('fire')">Уволить</button>`:''}
        <button role="menuitem" class="danger" onclick="hrAct('delete')">Удалить</button></div>` : ''}</div></div>` : ''}
  </div></section>`;
}
function blockPersonal(e){
  if(isEd(e,'personal')) return formPanel(e);
  const rv = perm.reveal();
  const mess = e.messengers.length ? e.messengers.map(m=>esc(m[0])+': '+esc(m[1])).join('<br>') : '—';
  const emer = e.emergency.filter(x=>x[0]).map(x=>esc(x[0])+' · <span class="num">'+esc(x[1])+'</span>').join('<br>') || '—';
  return `<section class="panel" aria-labelledby="hr-p-h">${blockHead('hr-p-h','Личные данные', perm.editHead()?hrEditBtn('personal'):'')}
    ${kv('Доп. телефон', e.phone2 ? '<span class="num">'+esc(e.phone2)+'</span>' : '—')}
    ${kv('Мессенджеры', mess)}
    ${kv('Адрес проживания', esc(e.address))}
    ${kv('Экстренный контакт', emer)}
    ${kv('ИНН / РНОКПП', secret(e,'inn',e.inn,mask.inn(e.inn),rv))}
    ${kv('Описание', e.desc ? esc(e.desc) : '—')}
  </section>`;
}
function blockWork(e){
  if(isEd(e,'work')) return formPanel(e);
  return `<section class="panel" aria-labelledby="hr-w-h">${blockHead('hr-w-h','Работа', perm.editHead()?hrEditBtn('work'):'')}
    ${kv('Дата приёма', '<span class="num">'+fd(D(e.hire))+'</span>')}
    ${kv('Тип занятости / оформление', esc(e.type)+', '+esc(e.form))}
    ${kv('Руководитель', esc(e.manager))}
    ${kv('График работы', esc(e.schedule))}
    ${kv('Роль в системе', esc(e.sysRole))}
    ${e.fired ? kv('Увольнение', '<span class="num">'+fd(D(e.fired.date))+'</span> · '+esc(e.fired.reason)) : ''}
  </section>`;
}
function blockDocs(e){
  const rows = e.docs.map((d,i) => {
    const s = docStatus(d);
    const sub = d.files ? ' <span class="hr-dim">· '+d.files+' '+plural(d.files,'файл','файла','файлов')+'</span>' : '';
    const exp = d.expires ? ' <span class="hr-dim">· действует до '+fd(D(d.expires))+'</span>' : '';
    return `<div class="hr-line"><button class="hr-doc" onclick="hrModal('doc',${i})">${esc(d.title)}${sub}${exp}</button>${BADGE(s.l,s.c)}</div>`;
  }).join('');
  return `<section class="panel" aria-labelledby="hr-d-h">${blockHead('hr-d-h','Документы', perm.editHead()?`<button class="btn btn-sm" onclick="hrModal('doc',-1)">+ Загрузить</button>`:'')}${rows}</section>`;
}
function blockPositions(e){
  const rows = e.pos.map((p,i) => {
    const c = p.status==='работает'?'green':p.status==='приостановлен'?'orange':'out';
    return `<div class="hr-line"><button class="hr-pos hr-rowbtn" onclick="hrModal('pos',${i})"><i class="hr-dot" style="background:${p.color}" aria-hidden="true"></i>${esc(p.branch)} · ${esc(p.title)}</button>
      <span class="hr-right"><span class="hr-dim">с ${fd(D(p.from))}${p.to?' по '+fd(D(p.to)):''}</span>${BADGE(p.status==='работает'?'Работает':p.status==='приостановлен'?'Приостановлен':'Завершена', c)}</span></div>`;
  }).join('');
  return `<section class="panel" aria-labelledby="hr-pos-h">${blockHead('hr-pos-h','Должности в офисах', `<button class="btn btn-sm" onclick="hrModal('pos',-1)">+ Добавить</button>`)}${rows}</section>`;
}
function blockFinance(e){
  if(isEd(e,'fin')) return formPanel(e);
  const f = e.fin;
  return `<section class="panel" aria-labelledby="hr-f-h">${blockHead('hr-f-h','Финансы '+BADGE('Ограниченный доступ','orange'), hrEditBtn('fin'))}
    ${kv('Форма сотрудничества', esc(f.form))}
    ${kv('Ставка / оклад', secret(e,'rate',money(f.rate,f.cur),mask.rate(),true))}
    ${kv('Бонусная схема', esc(f.bonus))}
    ${kv('IBAN', secret(e,'iban',ibanFmt(f.iban),mask.iban(f.iban),true))}
    ${kv('Получатель', esc(f.recipient))}
    ${kv('Даты выплат', esc(f.paydays))}
  </section>`;
}
function blockEdu(e){
  const rows = e.edu.map((x,i) => `<div class="hr-line"><button class="hr-rowbtn" onclick="hrModal('edu',${i})"><div class="hr-t">${esc(x.title)}</div>
    <div class="hr-dim">${[x.org, x.result, x.year].filter(Boolean).map(esc).join(' · ')}</div></button>
    ${x.kind==='курс' && x.ok ? BADGE('Сдан','green') : ''}</div>`).join('') || '<div class="hr-empty">Записей нет</div>';
  return `<section class="panel" aria-labelledby="hr-e-h">${blockHead('hr-e-h','Образование и квалификация', perm.editHead()?`<button class="btn btn-sm" onclick="hrModal('edu',-1)">+ Добавить</button>`:'')}${rows}</section>`;
}
const EV_B = {'запланировано':['Запланирован','blue'],'согласовано':['Согласован','blue'],'проведено':['Проведено','green'],'отменено':['Отменено','out']};
function blockEvents(e){
  const rows = e.events.map((ev,i) => {
    const a = D(ev.from), b = ev.to ? D(ev.to) : null;
    const n = b ? days(a,b)+1 : 0;
    const period = b ? fds(a)+'–'+fd(b) : fd(a);
    const bd = EV_B[ev.status];
    return `<div class="hr-line"><button class="hr-rowbtn" onclick="hrModal('event',${i})"><div class="hr-t">${esc(ev.type)}${n?' · '+dayW(n):''}</div>${(ev.comment||ev.attach)?`<div class="hr-dim">${esc(ev.comment||'')}${ev.attach?(ev.comment?' · ':'')+'вложение: '+esc(ev.attach):''}</div>`:''}</button>
      <span class="hr-right"><span class="hr-dim num">${period}</span>${BADGE(bd[0],bd[1])}</span></div>`;
  }).join('') || '<div class="hr-empty">Событий пока нет</div>';
  return `<section class="panel" aria-labelledby="hr-ev-h">${blockHead('hr-ev-h','Кадровые события', `<button class="btn btn-sm" onclick="hrModal('event',-1)">+ Событие</button>`)}
    <div class="hr-counters"><div><span>Остаток отпуска</span><b class="num">${dayW(e.leaveLeft)}</b></div><div><span>Больничных за год</span><b class="num">${dayW(e.sick)}</b></div></div>${rows}</section>`;
}
function blockHistory(e){
  const all = [...e.session, ...e.audit].slice(0,5);
  const rows = all.map(a => `<div class="hr-line"><div><div class="hr-t">${esc(a.text)}</div><div class="hr-dim">${esc(a.who)} · ${a.at}</div></div>
    <span class="hr-act">${AUD_L[a.action]||a.action}</span></div>`).join('');
  return `<section class="panel" aria-labelledby="hr-h-h">${blockHead('hr-h-h','История изменений')}${rows}
    <div class="panel-foot"><a href="#" onclick="hrAudit();return false">Вся история →</a></div></section>`;
}
function blockQuality(e){
  const from = new Date(TODAY); from.setDate(from.getDate()-qDays);
  const recs = e.quality.map((r,i)=>Object.assign({},r,{_i:i})).filter(r => D(r.date) >= from).sort((a,b)=>D(b.date)-D(a.date));
  const n = f => recs.filter(f).length;
  const tiles = [
    ['Опоздания', n(r=>r.cat==='пунктуальность' && r.dir==='негатив')],
    ['Жалобы', n(r=>r.cat==='жалоба')],
    ['Мероприятия', n(r=>r.cat==='мероприятие')],
    ['Замены: выручила', n(r=>r.cat==='замена' && r.dir==='позитив')],
    ['Замены: отказалась', n(r=>r.cat==='замена' && r.dir==='негатив')]
  ].map(t => `<div class="hr-tile"><span>${t[0]}</span><b class="num">${t[1]}</b></div>`).join('');
  const DIR = {'позитив':['Позитив','green'],'негатив':['Негатив','red'],'нейтрально':['Нейтрально','out']};
  const rows = recs.map(r => {
    const d = (r.dir==='негатив' && r.cat==='внешний вид') ? ['Замечание','orange'] : DIR[r.dir];
    return `<div class="hr-line"><button class="hr-rowbtn" onclick="hrModal('quality',${r._i})"><div class="hr-t">${esc(r.text)}</div>
      <div class="hr-dim">${esc(r.who)} · ${fd(D(r.date))}${r.source?' · источник: '+esc(r.source):''}${r.rel?' · с: '+esc(r.rel):''}${r.back?' · задним числом':''}${r.hidden?' · скрыто от сотрудника':''}</div></button>${BADGE(d[0],d[1])}</div>`;
  }).join('') || '<div class="hr-empty">За выбранный период записей нет</div>';
  return `<section class="panel" aria-labelledby="hr-q-h">${blockHead('hr-q-h','Качественный анализ работы',
    `<select class="hr-in hr-per" id="hr-per" aria-label="Период" onchange="hrPeriod(this.value)">
      <option value="30" ${qDays===30?'selected':''}>Последние 30 дней</option><option value="90" ${qDays===90?'selected':''}>Последние 3 месяца</option>
      <option value="365" ${qDays===365?'selected':''}>Последний год</option></select>
     <button class="btn btn-sm" onclick="hrModal('quality',-1)" style="margin-left:0">+ Запись</button>`)}
    <div class="hr-tiles">${tiles}</div>${rows}</section>`;
}

/* ---------- редактирование блоков (шапка, личные данные, работа, финансы) ---------- */
let editing = null; /* {id, block, draft, errs, dirty} */
const TYPES = ['Полная','Частичная','Почасовая','Проектная'];
const FORMS = ['Трудовой договор','ГПХ','ФЛП','Устная'];
const SYS_ROLES = ['Педагог','Администратор филиала','Главный администратор','Методист','Бухгалтер'];
const MESS = ['Telegram','Viber','WhatsApp'];
const STATUSES = Object.keys(STATUS_C);
const BLOCK_T = {head:'Шапка', personal:'Личные данные', work:'Работа', fin:'Финансы'};
const natDigits = v => { let d = String(v).replace(/\D/g,''); if(d.startsWith('380')) d = d.slice(3); return d.slice(0,9); };
const fmtPhone = d => { if(!d) return ''; let s = '+380 ('+d.slice(0,2); if(d.length>=2) s += ')';
  if(d.length>2) s += ' '+d.slice(2,5); if(d.length>5) s += '-'+d.slice(5,7); if(d.length>7) s += '-'+d.slice(7,9); return s; };
const isEd = (e,b) => editing && editing.id === e.id && editing.block === b;
const hrEditBtn = b => `<button class="btn btn-sm" onclick="hrEdit('${b}')">✎ Изменить</button>`;
const lockMsg = () => toast('Сначала сохраните или отмените изменения');

function fieldsFor(e, block){
  const mgr = [...new Set([...EMP.map(fullName), e.manager, 'Кириленко Е.', 'Михаил В.'])];
  if(block==='head') return [
    {k:'ln',label:'Фамилия',req:1}, {k:'fn',label:'Имя',req:1}, {k:'mn',label:'Отчество'},
    {k:'status',label:'Статус',type:'select',opts:STATUSES},
    {k:'phone',label:'Телефон',type:'phone',req:1}, {k:'email',label:'E-mail',type:'email',req:1},
    {k:'birth',label:'Дата рождения',type:'date',req:1}];
  if(block==='personal') return [
    {k:'phone2',label:'Доп. телефон',type:'phone'}, {k:'inn',label:'ИНН / РНОКПП',type:'inn',hint:'Изменение попадёт в журнал аудита'},
    {k:'mess',type:'mess',wide:1},
    {k:'address',label:'Адрес проживания',wide:1,max:200,counter:1},
    {k:'em1w',label:'Экстренный контакт 1 — кем приходится'}, {k:'em1p',label:'Телефон',type:'phone'},
    {k:'em2w',label:'Экстренный контакт 2 — кем приходится'}, {k:'em2p',label:'Телефон',type:'phone'},
    {k:'desc',label:'Описание',type:'area',wide:1,max:500,counter:1}];
  if(block==='work') return [
    {k:'hire',label:'Дата приёма',type:'date',req:1}, {k:'sysRole',label:'Роль в системе',type:'select',opts:SYS_ROLES},
    {k:'type',label:'Тип занятости',type:'select',opts:TYPES}, {k:'form',label:'Форма оформления',type:'select',opts:FORMS},
    {k:'manager',label:'Руководитель',type:'select',opts:mgr}, {k:'schedule',label:'График работы'}];
  return [
    {k:'form',label:'Форма сотрудничества'}, {k:'cur',label:'Валюта',type:'select',opts:['UAH','USD','EUR']},
    {k:'rate',label:'Ставка / оклад',type:'rate',hint:'Изменение попадёт в журнал аудита и в кадровые события'},
    {k:'bonus',label:'Бонусная схема'},
    {k:'iban',label:'IBAN',type:'iban',wide:1,hint:'Изменение попадёт в журнал аудита'},
    {k:'recipient',label:'Получатель'}, {k:'paydays',label:'Даты выплат'}];
}
function draftFor(e, block){
  if(block==='head') return {ln:e.ln, fn:e.fn, mn:e.mn, status:e.status, phone:e.phone, email:e.email, birth:e.birth};
  if(block==='personal') return {phone2:e.phone2, inn:e.inn, mess:e.messengers.map(m=>[m[0],m[1]]), address:e.address, desc:e.desc,
    em1w:e.emergency[0][0], em1p:e.emergency[0][1], em2w:(e.emergency[1]||['',''])[0], em2p:(e.emergency[1]||['',''])[1]};
  if(block==='work') return {hire:e.hire, sysRole:e.sysRole, type:e.type, form:e.form, manager:e.manager, schedule:e.schedule};
  const f = e.fin; return {form:f.form, cur:f.cur, rate:String(f.rate), bonus:f.bonus, iban:f.iban, recipient:f.recipient, paydays:f.paydays};
}
function fieldErr(e, f, d){
  const v = String(d[f.k] == null ? '' : d[f.k]).trim();
  if(f.req && !v) return '! Обязательное поле';
  if(f.v){ const vm = f.v(d); if(vm) return vm; }
  if(f.type==='phone' && v && natDigits(v).length !== 9) return '! Неполный номер: формат +380 (XX) XXX-XX-XX';
  if(f.type==='email'){
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return '! Неверный формат e-mail';
    if(EMP.some(x => x.id !== e.id && x.email.toLowerCase() === v.toLowerCase())) return '! Этот e-mail уже используется';
  }
  if(f.k==='birth' && v){ const b = D(v); let a = TODAY.getFullYear()-b.getFullYear();
    if(TODAY.getMonth()<b.getMonth() || (TODAY.getMonth()===b.getMonth() && TODAY.getDate()<b.getDate())) a--;
    if(isNaN(a) || a < 14 || a > 80) return '! Возраст должен быть от 14 до 80 лет'; }
  if(f.k==='hire' && v && D(v) > TODAY) return '! Дата приёма не может быть в будущем';
  if(f.type==='inn' && !/^\d{10}$/.test(v)) return '! ИНН — ровно 10 цифр';
  if(f.type==='iban' && !/^UA\d{27}$/.test(v.replace(/\s/g,'').toUpperCase())) return '! IBAN: UA и 27 цифр';
  if(f.type==='rate' && !(f.opt && !v) && !(parseFloat(v.replace(',','.')) > 0)) return '! Укажите ставку числом больше нуля';
  return '';
}
function fieldHtml(f, d, errs){
  if(f.type==='mess') return messHtml(d);
  const ro = !!(modal && modal.ro), id = 'hf-'+f.k, err = errs[f.k] || '', val = d[f.k] == null ? '' : d[f.k];
  const dis = (ro || f.disabled) ? ' disabled' : '';
  const common = `id="${id}" class="hr-in${err?' bad':''}" aria-invalid="${!!err}" aria-describedby="err-${f.k}" onblur="hrBlur('${f.k}')"${dis}`;
  let ctl;
  if(f.type==='select') ctl = `<select ${common} onchange="hrIn('${f.k}',this,event)">${f.opts.map(o => { const ov = Array.isArray(o) ? o[0] : o, ol = Array.isArray(o) ? o[1] : o;
    return `<option value="${esc(ov)}" ${ov===val?'selected':''}>${esc(ol)}</option>`; }).join('')}</select>`;
  else if(f.type==='area') ctl = `<textarea ${common} rows="3" maxlength="${f.max}" oninput="hrIn('${f.k}',this,event)">${esc(val)}</textarea>`;
  else {
    const t = f.type==='date' ? 'date' : f.type==='email' ? 'email' : f.type==='phone' ? 'tel' : 'text';
    const ph = f.type==='phone' ? '+380 (XX) XXX-XX-XX' : (f.ph || '');
    ctl = `<input ${common} type="${t}" value="${esc(val)}" ${f.max?`maxlength="${f.max}"`:''} ${ph?`placeholder="${esc(ph)}"`:''} ${f.type==='phone'?'inputmode="tel" data-kind="phone"':''}
      ${f.type==='inn'?'inputmode="numeric" data-kind="inn"':''} ${f.type==='rate'?'inputmode="decimal" data-kind="rate"':''} ${f.type==='iban'?'data-kind="iban"':''}
      oninput="hrIn('${f.k}',this,event)">`;
  }
  return `<div class="hr-f${f.wide?' hr-wide':''}"><label for="${id}">${f.label}</label>${ctl}
    <div class="hr-fmeta"><span class="hr-err" id="err-${f.k}" role="alert">${esc(err)}</span>${f.counter?`<span class="hr-ctr" id="ctr-${f.k}">${String(val).length} / ${f.max}</span>`:''}</div>
    ${f.hint?`<div class="hr-hint">${f.hint}</div>`:''}</div>`;
}
function messHtml(d){
  const rows = d.mess.map((m,i) => `<div class="hr-mrow">
    <select class="hr-in" aria-label="Тип мессенджера" onchange="hrMess(${i},0,this.value)">${MESS.map(t=>`<option ${m[0]===t?'selected':''}>${t}</option>`).join('')}</select>
    <input class="hr-in" aria-label="Ник или номер" placeholder="Ник или номер" value="${esc(m[1])}" oninput="hrMess(${i},1,this.value)">
    <button type="button" class="btn btn-sm btn-quiet" aria-label="Убрать мессенджер" onclick="hrMessDel(${i})">✕</button></div>`).join('');
  return `<div class="hr-f hr-wide"><span class="hr-lbl">Мессенджеры</span>${rows}<button type="button" class="hr-addmore" onclick="hrMessAdd()">+ Добавить ещё</button></div>`;
}
function formPanel(e){
  const ed = editing, le = e.lastEdit && e.lastEdit[ed.block];
  return `<section class="panel hr-editing" aria-labelledby="hr-ed-h">
    <div class="panel-head"><h2 id="hr-ed-h">${BLOCK_T[ed.block]} — редактирование</h2>
      <span class="sb sb-blue" id="hr-dirty" ${ed.dirty?'':'hidden'}>✎ Есть несохранённые изменения</span></div>
    <form class="hr-form" onsubmit="hrSave();return false" novalidate>
      <div class="hr-grid">${fieldsFor(e,ed.block).map(f=>fieldHtml(f,ed.draft,ed.errs)).join('')}</div>
      <div class="hr-form-foot"><button class="btn btn-pri" type="submit">Сохранить</button>
        <button class="btn" type="button" onclick="hrCancel()">Отмена</button>
        <span class="hr-dim hr-lastedit">${le?'Изменено: '+esc(le.who)+', '+le.at:''}</span></div>
    </form></section>`;
}
const ctx = () => modal || editing;
const fieldsOf = c => c.fields ? c.fields() : fieldsFor(get(c.id), c.block);
function markDirty(){ const c = ctx(); if(!c.dirty){ c.dirty = true; const b = document.getElementById(c.badge || 'hr-dirty'); if(b) b.hidden = false; } }
function showErr(k, msg){
  const c = ctx(); c.errs[k] = msg;
  const el = document.getElementById('hf-'+k), er = document.getElementById('err-'+k);
  if(er) er.textContent = msg; if(el){ el.classList.toggle('bad', !!msg); el.setAttribute('aria-invalid', String(!!msg)); }
}
const fieldCfg = k => fieldsOf(ctx()).find(f => f.k === k);
window.hrEdit = block => {
  if(editing && editing.dirty && !(editing.id === curId && editing.block === block)){ lockMsg(); return; }
  const e = get(curId); editing = {id:e.id, block, draft:draftFor(e,block), errs:{}, dirty:false};
  menuOpen = false; renderCard();
  const first = document.querySelector('.hr-editing .hr-in'); if(first) first.focus();
};
window.hrCancel = () => { editing = null; renderCard(); };
window.hrIn = (k, el, ev) => {
  const c = ctx(); if(!c) return;
  let v = el.type === 'checkbox' ? el.checked : el.value, f = fieldCfg(k), kind = el.dataset.kind;
  if(kind==='phone'){ let d = natDigits(v); const prev = natDigits(c.draft[k] || '');
    if(ev && ev.inputType && ev.inputType.indexOf('delete') === 0 && d === prev) d = d.slice(0,-1);
    v = fmtPhone(d); el.value = v; }
  if(kind==='inn'){ v = v.replace(/\D/g,'').slice(0,10); el.value = v; }
  if(kind==='rate'){ v = v.replace(/[^\d.,\s]/g,''); el.value = v; }
  if(kind==='iban'){ v = v.toUpperCase().replace(/[^A-Z0-9\s]/g,''); el.value = v; }
  c.draft[k] = v; markDirty();
  const ct = document.getElementById('ctr-'+k); if(ct && f && f.max) ct.textContent = String(v).length+' / '+f.max;
  if(c.errs[k] && f) showErr(k, fieldErr(get(c.id), f, c.draft));
  if(c.onChange) c.onChange(k, el);
};
window.hrBlur = k => { const c = ctx(); if(!c) return; const f = fieldCfg(k); if(f) showErr(k, fieldErr(get(c.id), f, c.draft)); };
window.hrMess = (i,j,v) => { editing.draft.mess[i][j] = v; markDirty(); };
window.hrMessAdd = () => { editing.draft.mess.push(['Telegram','']); markDirty(); renderCard();
  const r = document.querySelectorAll('.hr-mrow'); const l = r[r.length-1]; if(l) l.querySelector('input').focus(); };
window.hrMessDel = i => { editing.draft.mess.splice(i,1); markDirty(); renderCard(); };

function commit(e, block, d){
  const labels = [], extra = [];
  const set = (label, obj, key, val) => { if(String(obj[key]) !== String(val)){ labels.push(label); obj[key] = val; return true; } return false; };
  if(block==='head'){
    const old = e.status;
    set('ФИО', e, 'ln', d.ln.trim()); if(e.fn !== d.fn.trim() || e.mn !== d.mn.trim()) labels.push('ФИО');
    e.fn = d.fn.trim(); e.mn = d.mn.trim();
    set('Телефон', e, 'phone', d.phone); set('E-mail', e, 'email', d.email.trim()); set('Дата рождения', e, 'birth', d.birth);
    if(old !== d.status){ e.status = d.status; extra.push(['status_changed','Статус: '+old+' → '+d.status]); }
  } else if(block==='personal'){
    set('Доп. телефон', e, 'phone2', d.phone2); set('Адрес', e, 'address', d.address.trim()); set('Описание', e, 'desc', d.desc.trim());
    const mess = d.mess.filter(m => m[1].trim()).map(m => [m[0], m[1].trim()]);
    if(JSON.stringify(mess) !== JSON.stringify(e.messengers)){ labels.push('Мессенджеры'); e.messengers = mess; }
    const em = [[d.em1w.trim(), d.em1p], [d.em2w.trim(), d.em2p]];
    if(JSON.stringify(em) !== JSON.stringify(e.emergency)){ labels.push('Экстренные контакты'); e.emergency = em; }
    if(e.inn !== d.inn){ extra.push(['updated','ИНН изменён: '+mask.inn(e.inn)+' → '+mask.inn(d.inn)]); e.inn = d.inn; }
  } else if(block==='work'){
    set('Дата приёма', e, 'hire', d.hire); set('Роль в системе', e, 'sysRole', d.sysRole); set('Тип занятости', e, 'type', d.type);
    set('Форма оформления', e, 'form', d.form); set('Руководитель', e, 'manager', d.manager); set('График', e, 'schedule', d.schedule.trim());
  } else {
    const f = e.fin; set('Форма сотрудничества', f, 'form', d.form.trim()); set('Валюта', f, 'cur', d.cur);
    set('Бонусная схема', f, 'bonus', d.bonus.trim()); set('Получатель', f, 'recipient', d.recipient.trim()); set('Даты выплат', f, 'paydays', d.paydays.trim());
    const rate = parseFloat(String(d.rate).replace(/\s/g,'').replace(',','.'));
    if(f.rate !== rate){ f.rate = rate; extra.push(['updated','Ставка изменена (значения скрыты: '+mask.rate()+')']);
      e.events.unshift(EV('Изменение ставки', TODAY.getFullYear()+'-'+p2(TODAY.getMonth()+1)+'-'+p2(TODAY.getDate()), null, 'проведено', 'Ставка изменена')); }
    const iban = d.iban.replace(/\s/g,'').toUpperCase();
    if(f.iban !== iban){ extra.push(['updated','IBAN изменён: '+mask.iban(f.iban)+' → '+mask.iban(iban)]); f.iban = iban; }
  }
  if(labels.length) audit(e, 'updated', 'Изменено: '+[...new Set(labels)].join(', '));
  extra.forEach(x => audit(e, x[0], x[1]));
  return labels.length + extra.length;
}
window.hrSave = () => {
  if(!editing) return;
  const e = get(editing.id), fields = fieldsFor(e, editing.block), d = editing.draft;
  let first = null;
  fields.forEach(f => { if(f.type==='mess') return; const m = fieldErr(e, f, d); showErr(f.k, m); if(m && !first) first = f.k; });
  if(first){ const el = document.getElementById('hf-'+first); if(el) el.focus(); return; }
  const n = commit(e, editing.block, d);
  if(n){ e.lastEdit = e.lastEdit || {}; e.lastEdit[editing.block] = {who:who(), at:nowStr()}; }
  const name = BLOCK_T[editing.block]; editing = null; renderCard();
  toast(n ? 'Сохранено: '+name : 'Изменений нет');
};
/* ---------- модальные формы: документ, событие, должность, образование, качественная запись ---------- */
let modal = null, modalOpener = null;
const DOC_TYPES = ['Паспорт / ID','ИНН','Диплом','Сертификат','Медкнижка','Договор','Заявление','Другое'];
const DOC_TITLE = {'Паспорт / ID':'Паспорт / ID','ИНН':'ИНН','Диплом':'Диплом','Сертификат':'Сертификат','Медкнижка':'Медицинская книжка','Договор':'Договор','Заявление':'Заявление','Другое':'Другое'};
const docTypeOf = t => t === 'ID' ? 'Паспорт / ID' : (DOC_TYPES.includes(t) ? t : 'Другое');
const EV_TYPES = ['Отпуск','Больничный','Отгул','Повышение','Перевод','Выговор','Премия','Прочее','Изменение ставки'];
const EV_STAT = [['запланировано','Запланировано'],['согласовано','Согласовано'],['проведено','Проведено'],['отменено','Отменено']];
const POS_TITLES = ['Администратор','Старший администратор','Заместитель руководителя','Преподаватель английского','Преподаватель математики','Методист','Бухгалтер'];
const POS_COLORS = [['#6A45DE','Фиолетовый'],['#1C6BC9','Синий'],['#1E7A4B','Зелёный'],['#C77A0A','Янтарный'],['#C3352B','Красный'],['#53506B','Серый']];
const POS_STAT = [['работает','Работает'],['приостановлен','Приостановлен'],['завершён','Завершена']];
const EDU_KIND = [['вуз','Вуз'],['курс','Курс'],['сертификат','Сертификат'],['внутреннее обучение','Внутреннее обучение'],['язык','Язык']];
const Q_CAT = [['внешний вид','Внешний вид'],['пунктуальность','Пунктуальность'],['жалоба','Жалоба'],['мероприятие','Мероприятие'],['замена','Замена'],['другое','Другое']];
const Q_DIR = [['позитив','Позитив'],['нейтрально','Нейтрально'],['негатив','Негатив']];
const iso = d => d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const todayIso = () => iso(TODAY);
const branchesAll = [PRO, WHITE, URBAN, SUGAR, HQ];
const fileList = d => d.fl || [...Array(d.files || 0)].map((_,i) => ({name:'scan-'+(i+1)+(i===0?'.pdf':'.jpg'), mb:(1.2+0.3*i).toFixed(1)}));

function openModal(kind, idx){
  const e = get(curId), isNew = idx < 0, m = {kind, id:e.id, idx:isNew?null:idx, errs:{}, dirty:false, badge:'hr-mdirty', preview:null, confirmDel:false};
  if(kind==='doc'){
    const d = isNew ? null : e.docs[idx];
    m.ro = !perm.seeAll();
    m.draft = {type:d?docTypeOf(d.type):'Паспорт / ID', title:d?d.title:'Паспорт / ID', number:d?d.number:'', issued:d?d.issued||'':'', expires:d?d.expires||'':'', verified:d?!!d.verified:false};
    m.fl = d ? fileList(d).map(x=>Object.assign({},x)) : [];
    m.autoTitle = DOC_TITLE[m.draft.type];
    m.fields = () => [
      {k:'type',label:'Тип документа',type:'select',opts:DOC_TYPES}, {k:'title',label:'Название',req:1},
      {k:'number',label:'Серия / номер'}, {k:'issued',label:'Выдан',type:'date'},
      {k:'expires',label:'Действует до',type:'date',hint:'Пусто — бессрочно',v:dd=>dd.expires && dd.issued && dd.expires<dd.issued?'! «Действует до» не может быть раньше даты выдачи':''},
      {k:'files',type:'custom',wide:1,html:()=>filesHtml(m)}, {k:'verified',type:'custom',wide:1,html:()=>verifyHtml(m,d)}];
    m.onChange = (k,el) => { if(k==='type'){ if(m.draft.title === m.autoTitle || !m.draft.title){ m.autoTitle = DOC_TITLE[m.draft.type]; m.draft.title = m.autoTitle; const t = document.getElementById('hf-title'); if(t) t.value = m.autoTitle; } } };
    m.title = isNew ? 'Новый документ' : esc(d.title);
  } else if(kind==='event'){
    const ev = isNew ? null : e.events[idx];
    m.ro = false; m.orig = ev ? Object.assign({}, ev) : null;
    m.draft = {type:ev?ev.type:'Отпуск', status:ev?ev.status:'запланировано', from:ev?ev.from:todayIso(), to:ev&&ev.to?ev.to:'', comment:ev?ev.comment:'', attach:ev&&ev.attach?ev.attach:''};
    const docsWithFiles = e.docs.filter(x=>x.files).map(x=>x.title);
    m.fields = () => [
      {k:'type',label:'Тип',type:'select',opts:EV_TYPES}, {k:'status',label:'Статус',type:'select',opts:EV_STAT},
      {k:'from',label:'С',type:'date',req:1}, {k:'to',label:'По',type:'date',hint:'Пусто — одномоментное событие',
        v:dd=>dd.to && dd.from && dd.to<dd.from?'! Дата «По» не может быть раньше даты «С»':''},
      {k:'strip',type:'custom',wide:1,html:()=>`<div class="hr-strip" id="hr-strip">${stripText(m,e)}</div>`},
      {k:'comment',label:'Комментарий',wide:1,ph:'Например: семейная поездка, согласована замена'},
      {k:'attach',label:'Прикрепить документ из реестра',type:'select',wide:1,opts:[['','— без вложения —'],...docsWithFiles.map(t=>[t,t])]},
      {k:'info',type:'custom',wide:1,html:()=>`<div class="hr-infobox">Если создаёт сотрудник: доступны только «Отпуск» и «Отгул», статус зафиксирован «Запланировано» — заявка уходит на согласование HR.</div>`}];
    m.onChange = k => { if(['from','to','type','status'].includes(k)){ const s = document.getElementById('hr-strip'); if(s) s.innerHTML = stripText(m,e); } };
    m.title = isNew ? 'Новое кадровое событие' : esc(ev.type);
  } else if(kind==='pos'){
    const p = isNew ? null : e.pos[idx];
    m.ro = !!p && !perm.seeAll() && p.branch !== MY_BRANCH;
    const brs = perm.seeAll() ? branchesAll : [MY_BRANCH];
    const col = POS_COLORS.find(c=>c[0].toLowerCase()===(p?p.color:'').toLowerCase()) ? p.color : POS_COLORS[0][0];
    m.draft = {branch:p?p.branch:brs[0], title:p?p.title:POS_TITLES[0], color:col, status:p?p.status:'работает', from:p?p.from:todayIso(), to:p&&p.to?p.to:'', rate:p&&p.rate?String(p.rate):''};
    m.fields = () => [
      {k:'branch',label:'Филиал',type:'select',opts:p&&!brs.includes(p.branch)?[...brs,p.branch]:brs},
      {k:'title',label:'Должность',type:'select',opts:POS_TITLES.includes(m.draft.title)?POS_TITLES:[...POS_TITLES,m.draft.title]},
      {k:'color',label:'Цвет (для календаря)',type:'select',opts:POS_COLORS}, {k:'status',label:'Статус',type:'select',opts:POS_STAT},
      {k:'from',label:'Дата начала',type:'date',req:1}, {k:'to',label:'Дата окончания',type:'date',
        v:dd=>dd.to && dd.from && dd.to<dd.from?'! Дата окончания не может быть раньше начала':''},
      ...(perm.finance()?[{k:'rate',label:'Ставка по должности (необязательно)',type:'rate',opt:1,wide:1,ph:'если оплата различается по филиалам'}]:[])];
    m.title = isNew ? 'Новая должность' : esc(p.branch+' · '+p.title);
  } else if(kind==='edu'){
    const x = isNew ? null : e.edu[idx];
    m.ro = !perm.seeAll();
    m.draft = {kind:x?x.kind:'курс', title:x?x.title:'', org:x?x.org:'', result:x?x.result:'', date:x?(x.date||(x.year?x.year+'-01-01':'')):'', expires:x?x.expires||'':'', doc:x?x.doc||'':''};
    const docsWithFiles = e.docs.filter(d=>d.files).map(d=>d.title);
    m.fields = () => [
      {k:'kind',label:'Вид',type:'select',opts:EDU_KIND}, {k:'title',label:'Название',req:1},
      {k:'org',label:'Организация'}, {k:'result',label:'Результат',ph:'степень, оценка, уровень (B2), «сдан»'},
      {k:'date',label:'Дата',type:'date'}, {k:'expires',label:'Действует до',type:'date',hint:'Пусто — без срока',
        v:dd=>dd.expires && dd.date && dd.expires<dd.date?'! «Действует до» не может быть раньше даты':''},
      {k:'doc',label:'Документ из реестра',type:'select',wide:1,opts:[['','— без связи —'],...docsWithFiles.map(t=>[t,t])]}];
    m.title = isNew ? 'Новая запись об образовании' : esc(x.title);
  } else {
    const r = isNew ? null : e.quality[idx];
    m.ro = false;
    m.draft = {cat:r?r.cat:'пунктуальность', dir:r?r.dir:'нейтрально', date:r?r.date:todayIso(), text:r?r.text:'', source:r&&r.source?r.source:'', rel:r&&r.rel?r.rel:'', hidden:r?!!r.hidden:false};
    m.fields = () => {
      const c = m.draft.cat, others = EMP.filter(x=>x.id!==e.id).map(x=>fullName(x));
      return [
        {k:'cat',label:'Категория',type:'select',opts:Q_CAT},
        {k:'dir',label:'Направление',type:'select',opts:Q_DIR,disabled:c==='жалоба'},
        {k:'date',label:'Дата',type:'date',req:1,hint:'',v:dd=>dd.date>todayIso()?'! Дата не может быть в будущем':''},
        {k:'back',type:'custom',html:()=>`<div class="hr-f"><span class="hr-lbl">&nbsp;</span><div class="hr-backnote" id="hr-backnote">${backNote(m)}</div></div>`},
        {k:'text',label:'Комментарий',type:'area',wide:1,max:500,counter:1,req:c==='жалоба'},
        ...(c==='жалоба'?[{k:'source',label:'Источник жалобы',req:1,wide:1,ph:'От кого поступила'}]:[]),
        ...(c==='замена'?[{k:'rel',label:'Кого заменяли / кто заменял',type:'select',wide:1,opts:[['','— не указан —'],...others.map(t=>[t,t])]}]:[]),
        {k:'hidden',type:'custom',wide:1,html:()=>`<label class="hr-check"><input type="checkbox" ${m.draft.hidden?'checked':''} ${m.ro?'disabled':''} onchange="hrIn('hidden',this,event)"> Скрыть от сотрудника</label>`}];
    };
    m.onChange = k => {
      if(k==='cat'){ if(m.draft.cat==='жалоба') m.draft.dir = 'негатив'; mRender(); const c = document.getElementById('hf-cat'); if(c) c.focus(); }
      if(k==='date'){ const n = document.getElementById('hr-backnote'); if(n) n.innerHTML = backNote(m); }
    };
    m.title = isNew ? 'Новая запись' : 'Запись: '+esc(Q_CAT.find(c=>c[0]===r.cat)[1]);
  }
  modal = m; modalOpener = document.activeElement; mRender();
  document.body.style.overflow = 'hidden';
  const first = document.querySelector('#hr-modal-root .hr-in:not(:disabled)'); if(first) first.focus();
}
const backNote = m => { const d = D(m.draft.date); if(!d || isNaN(d)) return ''; const n = days(d, TODAY);
  return n > 3 ? '<span class="hr-back-flag">Задним числом: запись будет помечена</span>' : ''; };
function stripText(m, e){
  const d = m.draft, a = D(d.from), b = d.to ? D(d.to) : null;
  if(!a || isNaN(a)) return '<span class="hr-dim">Укажите дату начала</span>';
  const n = b && !isNaN(b) && b >= a ? days(a,b)+1 : (b ? 0 : 1);
  let out = '<span>Длительность: <b>'+(b ? dayW(n) : 'одномоментное')+'</b></span>';
  if(d.type==='Отпуск'){
    const o = m.orig, counted = s => s !== 'отменено';
    let base = e.leaveLeft; if(o && o.type==='Отпуск' && counted(o.status) && o.to) base += days(D(o.from), D(o.to))+1;
    const after = base - (counted(d.status) ? n : 0);
    out += '<span>Остаток отпуска: '+base+' → <b class="'+(after<0?'hr-neg':'hr-low')+'">'+dayW(after)+'</b></span>';
    if(after < 0) out += '<span class="hr-neg hr-warn">! Остатка не хватает — отпуск уйдёт в минус</span>';
  }
  return out;
}
function filesHtml(m){
  const tiles = m.fl.map((f,i) => `<div class="hr-file"><button type="button" class="hr-file-b" onclick="hrPreview(${i})" aria-label="Открыть ${esc(f.name)}">
    <span class="hr-file-ic" aria-hidden="true">${/\.pdf$/i.test(f.name)?'PDF':'IMG'}</span><span><b>${esc(f.name)}</b><br><span class="hr-dim">${f.mb} МБ</span></span></button>
    ${m.ro?'':`<button type="button" class="hr-file-x" aria-label="Убрать файл ${esc(f.name)}" onclick="hrFileDel(${i})">✕</button>`}</div>`).join('');
  return `<div class="hr-f hr-wide"><span class="hr-lbl">Файлы</span><div class="hr-files">${tiles}
    ${m.ro?'':`<button type="button" class="hr-drop" onclick="document.getElementById('hr-file-in').click()">+ jpg / png / pdf · до 10 МБ</button>
    <input type="file" id="hr-file-in" multiple accept=".jpg,.jpeg,.png,.pdf" hidden onchange="hrFilesAdd(this)">`}</div>
    <div class="hr-err" id="hr-fileerr" role="alert"></div></div>`;
}
function verifyHtml(m, d){
  const right = m.draft.verified ? (d && d.vby ? 'Проверил: '+esc(d.vby)+(d.vat?', '+d.vat:'') : 'Проверен') : 'доступно ролям с правом document.verify';
  return `<div class="hr-verify"><label class="hr-check"><input type="checkbox" ${m.draft.verified?'checked':''} ${m.ro?'disabled':''} onchange="hrIn('verified',this,event);hrVerifyNote()"> ✓ Документ проверен</label><span class="hr-dim" id="hr-vnote">${right}</span></div>`;
}
window.hrVerifyNote = () => { const n = document.getElementById('hr-vnote'); if(n) n.textContent = modal.draft.verified ? 'Будет записано: '+who()+', '+nowStr() : 'доступно ролям с правом document.verify'; };
window.hrFilesAdd = inp => {
  const err = document.getElementById('hr-fileerr'); let bad = '';
  [...inp.files].forEach(f => {
    if(!/\.(jpe?g|png|pdf)$/i.test(f.name)){ bad = '! Файл «'+f.name+'» не принят: нужны jpg, png или pdf'; return; }
    if(f.size > 10*1048576){ bad = '! Файл «'+f.name+'» больше 10 МБ'; return; }
    modal.fl.push({name:f.name, mb:(f.size/1048576).toFixed(1), url:/\.pdf$/i.test(f.name)?'':URL.createObjectURL(f)});
  });
  markDirty(); mRender(); const er = document.getElementById('hr-fileerr'); if(er) er.textContent = bad;
};
window.hrFileDel = i => { modal.fl.splice(i,1); markDirty(); mRender(); };
window.hrPreview = i => { modal.preview = i; mRender(); const b = document.querySelector('.hr-lb button'); if(b) b.focus(); };
window.hrPreviewClose = () => { modal.preview = null; mRender(); };
window.hrDownload = i => {
  const m = modal, e = get(m.id), f = m.fl[i];
  audit(e, 'downloaded', 'Скачан файл «'+f.name+'» (документ «'+(m.draft.title||'без названия')+'»)');
  if(f.url){ const a = document.createElement('a'); a.href = f.url; a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); }
  toast('Скачивание записано в журнал'); renderCard();
};
function mRender(){
  let root = document.getElementById('hr-modal-root');
  if(!root){ root = document.createElement('div'); root.id = 'hr-modal-root'; document.body.appendChild(root); }
  const m = modal, e = get(m.id), narrow = (m.kind==='event' || m.kind==='pos' || m.narrow ? ' hr-narrow' : '') + (m.xl ? ' hr-xl' : '');
  const fields = m.custom ? m.custom.body() : m.fields().map(f => {
    if(f.type==='custom') return f.html();
    return fieldHtml(f, m.draft, m.errs);
  }).join('');
  const lb = m.preview != null && m.fl && m.fl[m.preview] ? lightbox(m) : '';
  const canDel = !m.ro && m.idx != null && (m.kind==='doc' || m.kind==='edu');
  const footer = m.custom ? m.custom.footer() : m.ro ? `<button class="btn" type="button" onclick="hrMClose(true)">Закрыть</button><span class="hr-dim hr-lastedit">Только просмотр</span>`
   : m.confirmDel ? `<span class="hr-conf">Удалить запись? Это попадёт в журнал аудита.</span><button class="btn btn-danger" type="button" onclick="hrMDelete()">Да, удалить</button><button class="btn" type="button" onclick="hrMDelAsk(false)">Нет</button>`
   : `<button class="btn btn-pri" type="submit">Сохранить</button><button class="btn" type="button" onclick="hrMClose(true)">Отмена</button>
      ${m.kind==='pos' && m.idx!=null && m.draft.status==='работает' ? `<button class="btn btn-danger-out" type="button" onclick="hrPosEnd()">Завершить должность</button>` : ''}
      ${canDel ? `<button class="btn btn-danger-out hr-push" type="button" onclick="hrMDelAsk(true)">Удалить</button>` : ''}`;
  root.innerHTML = `<div class="hr-ov" onmousedown="if(event.target===this)hrMClose(false)">
    <div class="hr-modal${narrow}" role="dialog" aria-modal="true" aria-labelledby="hr-m-h">
      <div class="hr-m-head"><h2 id="hr-m-h">${m.title}</h2><span class="sb sb-blue" id="hr-mdirty" ${m.dirty?'':'hidden'}>✎ Есть несохранённые изменения</span>
        <button class="hr-x" type="button" aria-label="Закрыть окно" onclick="hrMClose(false)">✕</button></div>
      <form onsubmit="hrMSave();return false" novalidate><div class="hr-grid hr-m-body">${fields}</div>
      <div class="hr-form-foot">${footer}</div></form>
    </div>${lb}</div>`;
}
function lightbox(m){
  const f = m.fl[m.preview], dl = perm.seeAll();
  const body = f.url ? `<img src="${f.url}" alt="${esc(f.name)}">` : `<div class="hr-lb-ph" aria-hidden="true">${/\.pdf$/i.test(f.name)?'PDF':'IMG'}<span>Демо-превью: содержимое файла в макете не хранится</span></div>`;
  return `<div class="hr-lb" role="dialog" aria-modal="true" aria-label="Просмотр файла" onmousedown="event.stopPropagation()"><div class="hr-lb-box">
    <div class="hr-lb-top"><b>${esc(f.name)}</b><span class="hr-dim">${f.mb} МБ</span></div>${body}
    <div class="hr-lb-act">${dl?`<button class="btn btn-pri" type="button" onclick="hrDownload(${m.preview})">Скачать</button>`:`<span class="hr-dim">Скачивание недоступно для вашей роли</span>`}
    <button class="btn" type="button" onclick="hrPreviewClose()">Закрыть</button></div></div></div>`;
}
window.hrModal = (kind, idx) => { if(editing && editing.dirty){ lockMsg(); return; } openModal(kind, idx); };
window.hrMClose = force => {
  if(!modal) return;
  if(!force && modal.dirty){ toast('Есть несохранённые изменения — нажмите «Отмена», чтобы закрыть окно'); return; }
  modal.fl && modal.fl.forEach(f => { if(f.url && !f.keep) { try{ URL.revokeObjectURL(f.url); }catch(_){} } });
  modal = null; const r = document.getElementById('hr-modal-root'); if(r) r.innerHTML = '';
  document.body.style.overflow = '';
  if(modalOpener && document.body.contains(modalOpener)) modalOpener.focus();
};
window.hrMDelAsk = v => { modal.confirmDel = v; mRender(); };
window.hrPosEnd = () => { modal.draft.status = 'завершён'; if(!modal.draft.to) modal.draft.to = todayIso(); markDirty(); hrMSave(); };
function mFinish(msg){ modal.fl && modal.fl.forEach(f => f.keep = true); hrMClose(true); renderCard(); toast(msg); }
window.hrMDelete = () => {
  const m = modal, e = get(m.id);
  if(m.kind==='doc'){ const d = e.docs[m.idx]; audit(e,'deleted','Удалён документ «'+d.title+'»'); e.docs.splice(m.idx,1); mFinish('Документ удалён'); }
  else if(m.kind==='edu'){ const x = e.edu[m.idx]; audit(e,'deleted','Удалена запись об образовании «'+x.title+'»'); e.edu.splice(m.idx,1); mFinish('Запись удалена'); }
};
window.hrMSave = () => {
  const m = modal; if(!m || m.ro) return;
  const e = get(m.id), d = m.draft; let first = null;
  m.fields().forEach(f => { if(f.type==='custom') return; const msg = fieldErr(e, f, d); showErr(f.k, msg); if(msg && !first) first = f.k; });
  if(first){ const el = document.getElementById('hf-'+first); if(el) el.focus(); return; }
  if(m.custom){ if(m.custom.save) m.custom.save(e, d); return; }
  const isNew = m.idx == null;
  if(m.kind==='doc'){
    const prev = isNew ? null : e.docs[m.idx], rec = prev || {};
    const wasVer = !!rec.verified;
    Object.assign(rec, {type:d.type, title:d.title.trim(), number:d.number.trim(), issued:d.issued||null, expires:d.expires||null, fl:m.fl.map(f=>({name:f.name,mb:f.mb,url:f.url,keep:true})), verified:d.verified});
    rec.files = rec.fl.length;
    if(d.verified && !wasVer){ rec.vby = who(); rec.vat = nowStr(); }
    if(!d.verified){ rec.vby = null; rec.vat = null; }
    if(isNew) e.docs.unshift(rec);
    audit(e, isNew?'created':'updated', (isNew?'Добавлен документ «':'Изменён документ «')+rec.title+'»');
    if(d.verified !== wasVer) audit(e,'status_changed','Документ «'+rec.title+'»: '+(d.verified?'проверен':'снята отметка проверки'));
    mFinish(isNew?'Документ добавлен':'Документ сохранён');
  } else if(m.kind==='event'){
    const o = m.orig, counted = s => s !== 'отменено';
    const dur = x => x.to ? days(D(x.from), D(x.to))+1 : 1;
    const ev = isNew ? {} : e.events[m.idx];
    const old = isNew ? null : Object.assign({}, ev);
    Object.assign(ev, {type:d.type, status:d.status, from:d.from, to:d.to||null, comment:d.comment.trim(), attach:d.attach});
    if(old && old.type==='Отпуск' && counted(old.status)) e.leaveLeft += dur(old);
    if(ev.type==='Отпуск' && counted(ev.status)) e.leaveLeft -= dur(ev);
    if(old && old.type==='Больничный' && counted(old.status)) e.sick -= dur(old);
    if(ev.type==='Больничный' && counted(ev.status)) e.sick += dur(ev);
    if(isNew) e.events.unshift(ev);
    audit(e, isNew?'created':'updated', (isNew?'Добавлено кадровое событие: ':'Изменено кадровое событие: ')+ev.type.toLowerCase());
    if(old && old.status !== ev.status) audit(e,'status_changed','Событие «'+ev.type+'»: '+old.status+' → '+ev.status);
    mFinish(isNew?'Событие добавлено':'Событие сохранено');
  } else if(m.kind==='pos'){
    const p = isNew ? {} : e.pos[m.idx];
    if(d.status==='завершён' && !d.to) d.to = todayIso();
    const prevStatus = p.status;
    Object.assign(p, {branch:d.branch, title:d.title, color:d.color, status:d.status, from:d.from, to:d.to||null});
    if(d.rate !== undefined && perm.finance()) p.rate = parseFloat(String(d.rate).replace(',','.')) || null;
    if(isNew) e.pos.unshift(p);
    audit(e, isNew?'created':'updated', (isNew?'Добавлена должность: ':'Изменена должность: ')+p.branch+' · '+p.title);
    if(prevStatus && prevStatus !== p.status) audit(e,'status_changed','Должность «'+p.branch+' · '+p.title+'»: '+prevStatus+' → '+p.status);
    mFinish(isNew?'Должность добавлена':'Должность сохранена');
  } else if(m.kind==='edu'){
    const x = isNew ? {} : e.edu[m.idx];
    Object.assign(x, {kind:d.kind, title:d.title.trim(), org:d.org.trim(), result:d.result.trim(), date:d.date||'', year:d.date?+d.date.slice(0,4):'', expires:d.expires||'', doc:d.doc, ok:/сдан/i.test(d.result)});
    if(isNew) e.edu.push(x);
    audit(e, isNew?'created':'updated', (isNew?'Добавлена запись об образовании: ':'Изменена запись об образовании: ')+x.title);
    mFinish(isNew?'Запись добавлена':'Запись сохранена');
  } else {
    const r = isNew ? {} : e.quality[m.idx];
    Object.assign(r, {cat:d.cat, dir:d.cat==='жалоба'?'негатив':d.dir, date:d.date, text:d.text.trim(), source:d.cat==='жалоба'?d.source.trim():'', rel:d.cat==='замена'?d.rel:'', hidden:!!d.hidden, back:days(D(d.date),TODAY)>3});
    if(isNew) r.who = who();
    if(isNew) e.quality.unshift(r);
    audit(e, isNew?'created':'updated', (isNew?'Добавлена запись качества: ':'Изменена запись качества: ')+r.cat);
    mFinish(isNew?'Запись добавлена':'Запись сохранена');
  }
};
document.addEventListener('keydown', ev => {
  if(!modal) return;
  if(ev.key==='Escape'){ if(modal.preview != null){ hrPreviewClose(); return; } hrMClose(false); return; }
  if(ev.key==='Tab'){
    const scope = document.querySelector(modal.preview != null ? '.hr-lb' : '.hr-modal');
    const els = [...scope.querySelectorAll('button:not(:disabled),input:not(:disabled):not([hidden]),select:not(:disabled),textarea:not(:disabled),a[href]')].filter(x=>x.offsetParent !== null);
    if(!els.length) return; const f = els[0], l = els[els.length-1];
    if(ev.shiftKey && document.activeElement === f){ ev.preventDefault(); l.focus(); }
    else if(!ev.shiftKey && document.activeElement === l){ ev.preventDefault(); f.focus(); }
  }
});

/* ---------- опасные действия и экспорт (меню «⋯») ---------- */
const hasHistory = e => e.events.length || e.quality.length || e.hrNotes.length || e.session.length || e.audit.length > 1;
const REASONS = ['По собственному желанию','Соглашение сторон','Инициатива компании','Окончание договора'];
window.hrAct = kind => {
  menuOpen = false;
  if(editing && editing.dirty){ lockMsg(); renderCard(); return; }
  openCustom(kind);
};
function fireList(e, date){
  const n = e.pos.filter(p => p.status !== 'завершён').length;
  const li = (ok, t) => `<li class="${ok?'hr-li-ok':'hr-li-warn'}"><b aria-hidden="true">${ok?'✓':'!'}</b><span>${t}</span></li>`;
  let out = li(true, 'Статус → «Уволен», карточка уходит в архив')
    + li(true, n ? 'Закрытие активных должностей ('+n+') датой увольнения' : 'Активных должностей нет')
    + li(true, 'Отключение доступа в систему') + li(true, 'Запись в журнал аудита');
  e.events.filter(ev => (ev.status==='запланировано' || ev.status==='согласовано') && date && (ev.to || ev.from) >= date)
    .forEach(ev => { out += li(false, 'Есть запланированный '+esc(ev.type.toLowerCase())+' '+fds(D(ev.from))+(ev.to?'–'+fds(D(ev.to)):'')+' — будет отменён'); });
  return out;
}
function a4(e){
  const t = titleLine(e), row = (k,v) => `<tr><th>${k}</th><td>${v}</td></tr>`;
  const docs = e.docs.map(d => row(esc(d.title), docStatus(d).l+(d.expires?' · до '+fd(D(d.expires)):''))).join('');
  const pos = e.pos.map(p => row(esc(p.branch+' · '+p.title), 'с '+fd(D(p.from))+(p.to?' по '+fd(D(p.to)):'')+' · '+(p.status==='работает'?'работает':p.status==='приостановлен'?'приостановлен':'завершена'))).join('');
  return `<div class="hr-a4"><div class="hr-a4-top"><b>Total School</b><span>Личное дело · сформировано ${nowStr()} · ${esc(who())}</span></div>
    <h3>${esc(fullName(e))}</h3><div class="hr-a4-sub">${esc(e.status)} · ${esc(t.t)} · ${esc(t.b)} · в компании ${tenure(e)}</div>
    <h4>Контакты и личные данные</h4><table>${row('Телефон',esc(e.phone))}${row('E-mail',esc(e.email))}${row('Дата рождения',fd(D(e.birth))+' ('+age(e)+')')}${row('Адрес',esc(e.address))}${row('ИНН / РНОКПП',mask.inn(e.inn))}</table>
    <h4>Работа</h4><table>${row('Дата приёма',fd(D(e.hire)))}${row('Занятость / оформление',esc(e.type)+', '+esc(e.form))}${row('Руководитель',esc(e.manager))}${row('График',esc(e.schedule))}</table>
    <h4>Должности</h4><table>${pos}</table><h4>Документы</h4><table>${docs}</table>
    ${perm.finance() ? `<h4>Финансы</h4><table>${row('Форма сотрудничества',esc(e.fin.form))}${row('Ставка',mask.rate())}${row('IBAN',mask.iban(e.fin.iban))}</table>` : ''}
    <div class="hr-a4-foot">Скрытые данные в экспорте замаскированы. Экспорт записан в журнал аудита.</div></div>`;
}
function openCustom(kind){
  const e = get(curId), name = esc(e.fn+' '+e.ln);
  const m = {kind, id:e.id, errs:{}, dirty:false, badge:'hr-mdirty', draft:{}, preview:null, ro:false, narrow:1};
  m.fields = () => [];
  const cancel = `<button class="btn" type="button" onclick="hrMClose(true)">Отмена</button>`;
  if(kind==='reset'){
    m.title = 'Сброс пароля: '+name;
    m.custom = {body:() => `<div class="hr-wide hr-text">Новая ссылка для входа будет отправлена сотруднику на <b>${esc(e.email)}</b>. Вам пароль не показывается.</div>`,
      footer:() => `<button class="btn btn-pri" type="submit">Сбросить пароль</button>${cancel}`,
      save:() => { audit(e,'password_reset','Сброс пароля: ссылка отправлена сотруднику на '+e.email); mFinish('Ссылка для входа отправлена сотруднику'); }};
  } else if(kind==='export'){
    m.title = 'Экспорт личного дела'; m.xl = 1; m.narrow = 0;
    m.custom = {body:() => `<div class="hr-wide">${a4(e)}</div>`,
      footer:() => `<button class="btn btn-pri" type="button" onclick="hrPrint()">Печать / Сохранить как PDF</button><button class="btn" type="button" onclick="hrMClose(true)">Закрыть</button>`};
  } else if(kind==='fire'){
    m.title = '<span class="hr-red" aria-hidden="true">⚠</span> Увольнение: '+name;
    m.draft = {date:todayIso(), reason:REASONS[0]};
    m.fields = () => [{k:'date',label:'Дата увольнения',type:'date',req:1,v:dd=>dd.date && dd.date < e.hire?'! Дата увольнения раньше даты приёма':''},
      {k:'reason',label:'Причина',type:'select',opts:REASONS}];
    m.onChange = () => { const l = document.getElementById('hr-fire-list'); if(l) l.innerHTML = fireList(e, m.draft.date); };
    m.custom = {body:() => m.fields().map(f => fieldHtml(f, m.draft, m.errs)).join('')
        + `<div class="hr-f hr-wide"><span class="hr-lbl">Что произойдёт автоматически:</span><ul class="hr-checks" id="hr-fire-list">${fireList(e, m.draft.date)}</ul></div>`,
      footer:() => `<button class="btn btn-danger" type="submit">Уволить сотрудника</button>${cancel}`,
      save:(e,d) => {
        e.status = 'Уволен'; e.fired = {date:d.date, reason:d.reason};
        let n = 0, c = 0, back = 0;
        e.pos.forEach(p => { if(p.status !== 'завершён'){ p.status = 'завершён'; p.to = d.date; n++; } });
        e.events.forEach(ev => { if((ev.status==='запланировано' || ev.status==='согласовано') && (ev.to || ev.from) >= d.date){
          ev.status = 'отменено'; c++; if(ev.type==='Отпуск') back += ev.to ? days(D(ev.from), D(ev.to))+1 : 1; } });
        e.leaveLeft += back;
        audit(e,'status_changed','Увольнение с '+fd(D(d.date))+': '+d.reason.toLowerCase());
        audit(e,'updated','Закрыто должностей: '+n+(c?', отменено событий: '+c:'')+', доступ отключён');
        mFinish('Сотрудник уволен');
      }};
  } else {
    m.title = 'Удаление: '+name;
    if(vr() !== 'super'){
      m.custom = {body:() => `<div class="hr-wide hr-text">Удалять карточки может только владелец.</div>`, footer:() => `<button class="btn" type="button" onclick="hrMClose(true)">Закрыть</button>`};
    } else if(hasHistory(e)){
      m.custom = {body:() => `<div class="hr-wide hr-text">У карточки есть история: изменения, события или записи. Удалить её нельзя. Можно <b>архивировать</b> — карточка скроется из списка, история сохранится.</div>`,
        footer:() => `<button class="btn btn-pri" type="submit">Архивировать</button>${cancel}`,
        save:() => { e.archived = true; audit(e,'status_changed','Карточка перенесена в архив'); mFinish('Карточка в архиве'); }};
    } else {
      m.custom = {body:() => `<div class="hr-wide hr-text">У карточки нет истории и начислений. Она будет удалена безвозвратно.</div>`,
        footer:() => `<button class="btn btn-danger" type="submit">Удалить навсегда</button>${cancel}`,
        save:() => { EMP.splice(EMP.indexOf(e),1); view = 'list'; curId = null; mFinish('Карточка удалена'); }};
    }
  }
  modal = m; modalOpener = document.activeElement; mRender(); document.body.style.overflow = 'hidden';
  const first = document.querySelector('#hr-modal-root .hr-in:not(:disabled), #hr-modal-root .btn-pri, #hr-modal-root .btn'); if(first) first.focus();
}
window.hrPrint = () => {
  const e = get(modal.id);
  audit(e,'downloaded','Экспорт личного дела в PDF (скрытые поля замаскированы)'); renderCard();
  document.body.classList.add('hr-printing');
  const done = () => document.body.classList.remove('hr-printing');
  window.addEventListener('afterprint', done, {once:true}); setTimeout(done, 4000);
  try{ window.print(); }catch(_){ toast('Печать недоступна в этом окне — откройте кабинет в браузере'); done(); }
};

/* ---------- заметки HR ---------- */
let noteDraft = '', noteDel = null;
window.hrNoteTyping = v => { noteDraft = v; };
window.hrNoteAsk = i => { noteDel = i; renderCard(); };
window.hrNoteAdd = () => {
  const e = get(curId), v = noteDraft.trim();
  if(!v){ const i = document.getElementById('hr-note-in'); if(i) i.focus(); return; }
  e.hrNotes.unshift({t:v, who:who(), at:fd(TODAY)}); noteDraft = ''; audit(e,'created','Добавлена заметка HR');
  renderCard(); toast('Заметка добавлена'); const i = document.getElementById('hr-note-in'); if(i) i.focus();
};
window.hrNoteDel = i => { const e = get(curId); e.hrNotes.splice(i,1); noteDel = null; audit(e,'deleted','Удалена заметка HR'); renderCard(); toast('Заметка удалена'); };
function blockNotes(e){
  const rows = e.hrNotes.map((n,i) => {
    const can = n.who === who() || vr() === 'super';
    const act = !can ? '' : noteDel === i
      ? `<span class="hr-note-conf">Удалить? <button class="btn btn-sm btn-danger" type="button" onclick="hrNoteDel(${i})">Да</button> <button class="btn btn-sm" type="button" onclick="hrNoteAsk(null)">Нет</button></span>`
      : `<button class="hr-note-x" type="button" aria-label="Удалить заметку" onclick="hrNoteAsk(${i})">✕</button>`;
    return `<div class="hr-note"><div class="hr-note-b"><div>${esc(n.t)}</div><div class="hr-dim">${esc(n.who)} · ${n.at}</div></div>${act}</div>`;
  }).join('') || '<div class="hr-empty">Заметок нет</div>';
  return `<section class="panel" aria-labelledby="hr-n-h">${blockHead('hr-n-h','Заметки HR '+BADGE('Не видит сотрудник','blue'))}${rows}
    <div class="hr-add"><input class="hr-in" id="hr-note-in" placeholder="Новая заметка (до 1000 символов)" maxlength="1000" aria-label="Новая заметка HR" value="${esc(noteDraft)}"
      oninput="hrNoteTyping(this.value)" onkeydown="if(event.key==='Enter'){event.preventDefault();hrNoteAdd()}"><button class="btn" type="button" onclick="hrNoteAdd()">Добавить</button></div></section>`;
}

/* ---------- полный журнал аудита ---------- */
let aWho = '', aAct = '', aPer = 0;
window.hrAudit = () => { if(editing && editing.dirty){ lockMsg(); return; } editing = null; view = 'audit'; aWho = ''; aAct = ''; aPer = 0; render(); window.scrollTo(0,0); };
window.hrAuditBack = () => { view = 'card'; render(); window.scrollTo(0,0); };
window.hrAF = (k,v) => { if(k==='w') aWho = v; if(k==='a') aAct = v; if(k==='p') aPer = +v; renderAudit(); };
const atDate = a => { const m = /^(\d\d)\.(\d\d)\.(\d{4})/.exec(a.at); return m ? new Date(+m[3], +m[2]-1, +m[1]) : null; };
function auditRows(e){
  return [...e.session, ...e.audit].filter(a => (!aWho || a.who === aWho) && (!aAct || a.action === aAct) && (!aPer || (atDate(a) && days(atDate(a), TODAY) <= aPer)));
}
function renderAudit(){
  const e = get(curId); if(!e){ view = 'list'; return renderList(); }
  const all = [...e.session, ...e.audit], list = auditRows(e), authors = [...new Set(all.map(a => a.who))];
  const ACT_B = {created:'green', updated:'blue', deleted:'red', viewed_sensitive:'orange', downloaded:'out', status_changed:'blue', password_reset:'orange'};
  const rows = list.map(a => `<tr><td class="hr-nowrap num">${a.at}</td><td>${esc(a.who)}</td><td>${BADGE(AUD_L[a.action]||a.action, ACT_B[a.action]||'out')}</td><td>${esc(a.text)}</td></tr>`).join('')
    || '<tr><td colspan="4" class="empty">По этим условиям записей нет</td></tr>';
  root().innerHTML = `
    <div class="hr-crumb"><button class="hr-back" onclick="hrAuditBack()">← Назад к карточке</button></div>
    <div class="page-head"><h1>Журнал изменений</h1><span class="page-meta">${esc(fullName(e))}</span></div>
    <section class="panel" aria-labelledby="hr-au-h">
      <div class="panel-head"><h2 id="hr-au-h">История</h2><div class="counters"><span>Записей <b class="num">${list.length}</b></span></div>
        ${vr()==='super'?`<button class="btn" onclick="hrCsv()">Экспорт CSV</button>`:''}</div>
      <div class="hr-filters">
        <select class="hr-in" aria-label="Период" onchange="hrAF('p',this.value)"><option value="0">За всё время</option>
          <option value="30" ${aPer===30?'selected':''}>Последние 30 дней</option><option value="90" ${aPer===90?'selected':''}>Последние 3 месяца</option><option value="365" ${aPer===365?'selected':''}>Последний год</option></select>
        <select class="hr-in" aria-label="Автор" onchange="hrAF('w',this.value)"><option value="">Все авторы</option>${authors.map(a=>`<option ${aWho===a?'selected':''}>${esc(a)}</option>`).join('')}</select>
        <select class="hr-in" aria-label="Тип действия" onchange="hrAF('a',this.value)"><option value="">Все действия</option>${Object.keys(AUD_L).map(k=>`<option value="${k}" ${aAct===k?'selected':''}>${AUD_L[k]}</option>`).join('')}</select>
      </div>
      <div class="hr-scroll"><table class="hr-table"><thead><tr><th scope="col">Когда</th><th scope="col">Автор</th><th scope="col">Действие</th><th scope="col">Описание</th></tr></thead><tbody>${rows}</tbody></table></div>
    </section>`;
}
window.hrCsv = () => {
  const e = get(curId), q = s => '"'+String(s).replace(/"/g,'""')+'"';
  const csv = '﻿' + ['Когда;Автор;Действие;Описание', ...auditRows(e).map(a => [q(a.at), q(a.who), q(AUD_L[a.action]||a.action), q(a.text)].join(';'))].join('\r\n');
  try{
    const url = URL.createObjectURL(new Blob([csv], {type:'text/csv;charset=utf-8'})), a = document.createElement('a');
    a.href = url; a.download = 'audit-'+e.id+'.csv'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
  }catch(_){}
  audit(e,'downloaded','Экспорт журнала в CSV'); renderAudit(); toast('Журнал выгружен в CSV');
};

window.addEventListener('beforeunload', ev => { if(editing && editing.dirty){ ev.preventDefault(); ev.returnValue = ''; } });

function renderCard(){
  const e = get(curId);
  if(!e){ view='list'; return renderList(); }
  const fin = perm.finance(), hr = perm.hr();
  root().innerHTML = `
    <div class="hr-crumb"><button class="hr-back" onclick="hrBack()">← Все сотрудники</button></div>
    <div class="hr-stack">
      ${blockHeader(e)}
      <div class="hr-pair">${blockPersonal(e)}${blockWork(e)}</div>
      ${blockDocs(e)}
      ${blockPositions(e)}
      <div class="hr-pair">${fin ? blockFinance(e) : ''}${blockEdu(e)}</div>
      ${blockEvents(e)}
      ${hr ? `<div class="hr-pair">${blockNotes(e)}${blockHistory(e)}</div>` : ''}
      ${blockQuality(e)}
    </div>`;
}

function render(){ if(view === 'card') renderCard(); else if(view === 'audit') renderAudit(); else renderList(); }

/* перерисовка при смене роли */
const baseSetRole = window.setRole;
window.setRole = function(r){ baseSetRole(r); editing = null; if(modal) hrMClose(true); if(view==='card' && !visible(get(curId))){ view='list'; curId=null; } render(); };
document.addEventListener('click', ev => { if(menuOpen && !ev.target.closest('.hr-menu-wrap')){ menuOpen=false; if(view==='card') renderCard(); } });
document.addEventListener('keydown', ev => { if(ev.key==='Escape' && menuOpen){ menuOpen=false; renderCard(); } });
render();
})();
