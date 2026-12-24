// 3-day final sprint: 9 AM → 9 PM blocks with tasks, breaks, rewards and tests (progress saved in localStorage)
(function () {
  const E = window.EB;
  const EXAM = '2026-12-28';
  const J = (page, anchor, label) => `<a href="#/${page}" data-jump="${anchor}">${label}</a>`;
  const X = (page, ex, label) => J(page, 'ex-' + ex, label);
  const A = (page, label) => `<a href="#/${page}">${label}</a>`;

  const TYPES = {
    warm: ['🔁', 'تحمية'], study: ['📘', 'دراسة'], test: ['⚔️', 'اختبار'], theory: ['📝', 'كلاميات'],
    brk: ['☕', 'استراحة'], meal: ['🍽️', 'أكل وراحة'], reward: ['🎁', 'مكافأة'], fix: ['🔧', 'تصليح'], prep: ['🎒', 'تحضير']
  };

  // [start, end, type, title, tasks[], extra{pass, fail, note}]
  const DAYS = [
    {
      n: 1, date: '2026-12-25', day: 'الجمعة', arc: 'الوحدة 1', sub: 'الأساسيات + أهم مسألة (مثال 1.19)',
      goal: 'تفهم القانون الكبير وجداول البخار، وتحل مسألة المبادل (1.19) بلا ما تبحلق بالحل.',
      blocks: [
        ['09:00', '09:15', 'warm', 'تجهيز الساحة', ['جهز: جداول البخار، وجدول C<sub>p</sub> كامل، وحاسبة، ودفتر، وورقة فارغة اسمها <b>"أغلاطي"</b>', 'التلفون صامت وبعيد، بس للموقع']],
        ['09:15', '10:05', 'study', 'القانون الكبير', [`اقرا ${A('s11', '1.1 الأنظمة')} و ${A('s11open', 'النظام المفتوح')}`, 'اكتب من الذاكرة القانون المغلق والقانون المفتوح', `حل ${X('s11', 'e1-1', 'أمثلة 1.1 لـ 1.4')} (النظام المغلق، KE و PE) و ${X('s11open', 'e1-5', 'مثال 1.5')} (النظام المفتوح)`, `احفظ تبسيط كل جهاز (توربين، مضخة، مبادل، صمام، خلاط) من ${A('s11dev', 'صفحة الأجهزة')}`]],
        ['10:05', '10:15', 'brk', 'قوم تمشّى واشرب ماي', []],
        ['10:15', '11:05', 'study', 'جداول البخار', [`${A('tables', 'شلون أستعمل الجداول')}: مشبع، ورطب، ومحمص، والاستيفاء`, `${X('s11steam', 'e1-6', 'مثال 1.6')} (استعمال جدول البخار)`, `حل بالورقة: ${X('exams', 'qz-220', '220°C و 2750 kJ/kg')}`, `حل: ${X('exams', 'qz-a1', 'Quiz A Q1 (x = 35%)')}`, `حل: ${X('exams', 'qz-12bar', 'v و h عند 12 bar')}`]],
        ['11:05', '11:15', 'brk', 'استراحة', []],
        ['11:15', '12:05', 'study', 'الأجهزة من الكتاب', [`${X('s11dev', 'e1-7', 'مثال 1.7')} و ${X('s11dev', 'e1-8', '1.8')} (توربين)`, `${X('s11dev', 'e1-9', 'مثال 1.9')} (مبادل بالبخار)`, `${X('s11dev', 'e1-10', 'مثال 1.10')} (كمبريسر)`]],
        ['12:05', '12:30', 'test', 'اختبار 1: التوربين', [`${X('exams', 'f24-q1', 'Final 2024 Q1')} بـ 25 دقيقة، بلا ما تكشف الحل`], { pass: 'W<sub>s</sub> ≈ 292 kW', fail: 'إذا غلطت: ارجع لـ "190°C of superheat" والاستيفاء، واكتب الغلطة بورقة أغلاطي.' }],
        ['12:30', '13:30', 'meal', 'غدا + راحة بعيد عن الشاشة', []],
        ['13:30', '14:20', 'study', 'C<sub>p</sub> والتكامل', [`${A('s14', '1.4')}: شلون تقرا سطر C<sub>p</sub> وتنتبه للأس <span class="ltr">a, b·10⁻², c·10⁻⁵, d·10⁻⁹</span>`, `${X('s14', 'e1-14', 'مثال 1.14')} و ${X('s14', 'e1-15', '1.15')} (الطاقة الداخلية وجداول الإنثالبي)`, `حل ${X('s14', 'e1-16', 'مثال 1.16')} و ${X('s14', 'e1-17', 'مثال 1.17')}`]],
        ['14:20', '14:30', 'brk', 'استراحة', []],
        ['14:30', '15:20', 'study', '⭐ مثال 1.19: أهم مسألة بالفاينل', [`اقرا الحل خطوة خطوة: ${X('s15', 'e1-19', 'مثال 1.19')}`, 'سد الحل وأعده بالورقة من الصفر', 'احفظ الفكرة: الحرارة اللي يعطيها البخار = الحرارة اللي ياخذها الخليط']],
        ['15:20', '15:30', 'brk', 'استراحة', []],
        ['15:30', '16:20', 'test', 'اختبار 2: نسخ الدكتورة من 1.19', [`${X('exams', 'f23-q3', 'Final 2023 Q3')} (gauge و purity)`, `${X('exams', 'f25-q2', 'Final 2025 Q2')} (كلفن و MPa)`], { pass: '≈ 3000 kg/h · و 0.83 kg/s', fail: 'إذا غلطت بالكلفن أو kmol: اكتبها بأغلاطي وأعد الحل.' }],
        ['16:20', '16:50', 'reward', 'مكافأة صغيرة + استراحة طويلة', ['سناك تحبه أو حلقة قصيرة (30 دقيقة بالضبط)']],
        ['16:50', '17:40', 'study', 'ثبّت 1.19 بالواجبات', [`${X('s16', 'hw1-2', 'Homework 1.2')} (بروبان + بخار)`, `${X('s16', 'hw1-5', 'Homework 1.5')} (ميثانول + بخار)`]],
        ['17:40', '17:50', 'brk', 'استراحة', []],
        ['17:50', '18:40', 'theory', 'كلاميات 1 (عليها 10 درجات)', [`${A('s16', '1.5.3')}: الجمل الخمس للعمليات الحيوية`, 'جدول تعاريف 1.6: غطِّ العمود الإنكليزي واسترجعه', `أمثلة الرطوبة: ${X('s16', 'e1-22', '1.22')} و ${X('s16', 'e1-24', '1.24')} و ${X('s16', 'e1-25', '1.25')}`,`أجوبة Final 2023 MCQ من ${J('s16', 't-ans', 'جدول الأجوبة')}`]],
        ['18:40', '19:30', 'meal', 'عشا', []],
        ['19:30', '20:20', 'test', 'بنك الأسئلة: جولة 1', [`${A('quizbank', 'بنك الأسئلة')}: جولة كاملة`], { pass: '60% أو أكثر', fail: 'عادي باليوم الأول، الجولة الثانية باجر.' }],
        ['20:20', '21:00', 'warm', 'قفل اليوم', ['حدّث ورقة أغلاطي', 'اكتب من الذاكرة: القانون المفتوح، وقانون الجودة، وتكامل C<sub>p</sub>']]
      ]
    },
    {
      n: 2, date: '2026-12-26', day: 'السبت', arc: 'الوحدة 2', sub: 'الخلط، والتبريد، وباقي الأجهزة',
      goal: 'تغطي كل أنواع المسائل اللي تتكرر، وتوصل 80% ببنك الأسئلة.',
      blocks: [
        ['09:00', '09:20', 'warm', 'استرجاع أمس (بلا ما تفتح شي)', ['اكتب هيكل حل 1.19 من الذاكرة', 'اقرا ورقة أغلاطي']],
        ['09:20', '10:10', 'study', 'الخلط + صمام الخنق', [`${X('s15', 'e1-20', 'مثال 1.20')} (خلط)`, `${X('s16', 'hw1-3', 'Homework 1.3')} و ${X('s16', 'hw1-4', '1.4')} (صمام خنق)`]],
        ['10:10', '10:20', 'brk', 'استراحة', []],
        ['10:20', '11:10', 'study', 'تبريد الدهن ويا خسارة (1.21)', [`${X('s15', 'e1-21', 'مثال 1.21')}: انتبه الماي 1600 kg/h مو 2000`, 'سد الحل وأعده بالورقة']],
        ['11:10', '11:20', 'brk', 'استراحة', []],
        ['11:20', '12:10', 'test', 'اختبار 3: الخلط والبويلر', [`${X('exams', 'f24-q4', 'Final 2024 Q4')} (خلط + بويلر)`, `${X('exams', 'qz26-mix', 'سؤال الكوز')} (صمام خنق + خلط)`], { pass: 'Q ≈ 7.77×10⁵ kJ/min · ṁ₂ ≈ 1820 kg/h', fail: 'ارجع لموازنة الكتلة ويا الطاقة (مجهولين = معادلتين).' }],
        ['12:10', '13:10', 'meal', 'غدا + راحة', []],
        ['13:10', '14:00', 'study', 'المضخة و MEB', [`${X('s12', 'e1-11', 'مثال 1.11')} (MEB)`, `${X('s12', 'e1-12', 'مثال 1.12')} (إطفاء الحريق)`, `${X('exams', 'f23-q1', 'Final 2023 Q1')} (المضخة، 67.6 hp)`]],
        ['14:00', '14:10', 'brk', 'استراحة', []],
        ['14:10', '15:00', 'study', 'الكمبريسر + النظام المغلق', [`${X('exams', 'f24-q3', 'Final 2024 Q3')} (كمبريسر)`, `${X('exams', 'mt24-q3', 'Midterm 2024 Q3')} (°F و km/h)`, `${X('exams', 'f25-q1b', 'Final 2025 Q1 B')} (الطيارة، Btu)`]],
        ['15:00', '15:30', 'reward', 'مكافأة صغيرة', ['30 دقيقة لك، بس رجع بالوقت']],
        ['15:30', '16:20', 'study', 'تغير الطور', [`${X('s15', 'e1-18', 'مثال 1.18')} (سائل ← بخار)`, `${X('s16', 'hw1-1', 'Homework 1.1')} (ميثانول، نفس الفكرة)`]],
        ['16:20', '16:30', 'brk', 'استراحة', []],
        ['16:30', '17:20', 'theory', 'كلاميات 2', [`${J('s16', 't-sum17', 'خطوات 1.7 التسع')}: احفظها بالترتيب`, `${X('exams', 'f25-q1a', 'رسم windmill و engine')} (open أو closed)`, 'أسئلة الأنظمة (open، closed، isolated، adiabatic) ببنك الأسئلة']],
        ['17:20', '18:10', 'meal', 'عشا', []],
        ['18:10', '19:00', 'test', 'بنك الأسئلة: جولة 2', [`${A('quizbank', 'بنك الأسئلة')}: جولة كاملة، وأعد الغلطانات`], { pass: '80% أو أكثر', fail: 'اقرا تعاريف 1.6 وجمل 1.5.3 مرة ثانية وأعد.' }],
        ['19:00', '19:10', 'brk', 'استراحة', []],
        ['19:10', '20:10', 'study', 'برنولي + التحويلات', [`${X('s13', 'e1-13', 'مثال 1.13')} (برنولي، جه بالميد)`, `${X('exams', 'f25-q3a', 'تحويل وحدات C<sub>p</sub>')} (Final 2025 Q3)`, `${X('exams', 'f25-q3b', 'الجدار Q = kAΔT/Δx')}`, `${A('siso', 'الشغل الأيزوثيرمي')} (جه بالكوزات)`], { note: 'هذني أقل تكرار، بس داخلات بالمادة: اقراهن وحل مثال واحد من كل نوع.' }],
        ['20:10', '21:00', 'warm', 'قفل اليوم', ['حدّث ورقة أغلاطي', 'حل 1.19 مرة ثالثة بـ 15 دقيقة (تمرين سرعة)']]
      ]
    },
    {
      n: 3, date: '2026-12-27', day: 'الأحد', arc: 'الوحدة 3', sub: 'محاكاة الامتحان + الضمان',
      goal: 'تحل امتحانين كاملين بالوقت، وتصلح أضعف نقطة، وتنام بوقت.',
      blocks: [
        ['09:00', '09:20', 'warm', 'استرجاع', ['اقرا ورقة أغلاطي', 'اكتب القوانين الأساسية من الذاكرة']],
        ['09:20', '11:20', 'test', 'امتحان تجريبي 1 ⏱ ساعتين (Final 2024)', ['جو امتحان حقيقي: بلا تلفون وبلا موقع', `حل ${X('exams', 'f24-q1', 'Q1 توربين')}، و ${X('s15', 'e1-21', 'Q2 تبريد')}، و ${X('exams', 'f24-q3', 'Q3 كمبريسر')} أو ${X('exams', 'f24-q4', 'Q4 بويلر')}`, `والفراغات (Final 2024 Q5) من ${J('s16', 't-ans', 'جدول الأجوبة')}`], { pass: 'تخلص 4 أسئلة بالوقت', note: 'إذا تتذكر الأرقام عادي: المهم تكتب الهيكل الكامل (رسم، Given، قانون، جدول، جواب) بالوقت.' }],
        ['11:20', '11:50', 'fix', 'تصحيح + قهوة', ['صحح من الموقع وأعطِ نفسك درجة', 'كل غلطة ← ورقة أغلاطي']],
        ['11:50', '12:30', 'fix', 'صلّح أضعف نوع', ['ارجع لصفحة النوع اللي خسرت بيه أكثر، وحل مثاله مرة ثانية']],
        ['12:30', '13:30', 'meal', 'غدا + مكافأة صغيرة', []],
        ['13:30', '15:30', 'test', 'امتحان تجريبي 2 ⏱ ساعتين (Final 2025 + 2023)', [`Final 2025: ${X('exams', 'f25-q1a', 'Q1 A')} و ${X('exams', 'f25-q1b', 'Q1 B')}، و ${X('exams', 'f25-q2', 'Q2 المبادل')}، والفراغات`, `Final 2023: ${X('exams', 'f23-q1', 'Q1 المضخة')}`], { pass: 'الكلاميات كاملة + المبادل كامل = فوق 26' }],
        ['15:30', '16:00', 'fix', 'تصحيح + استراحة', ['صحح وحدّث أغلاطي']],
        ['16:00', '16:50', 'study', 'تدريب على أسلوب الدكتورة', [`${A('midplan', 'صفحة التدريب')}: مسألتين من النوع اللي غلطت بيه اليوم`]],
        ['16:50', '17:00', 'brk', 'استراحة', []],
        ['17:00', '17:50', 'theory', 'كلاميات 3: ضمان الـ 10', [`${A('quizbank', 'بنك الأسئلة')} لحد 90%`, `التعاريف بالإنكليزي آخر مرة (${A('s16', '1.6')})`]],
        ['17:50', '18:40', 'meal', 'عشا', []],
        ['18:40', '19:30', 'study', 'المراجعة الأخيرة', [`${A('review', 'المراجعة النهائية')} + زر "ورقة القوانين"`, 'اقرا ورقة أغلاطي كلها']],
        ['19:30', '20:15', 'prep', 'حضّر الجنطة', ['جداول البخار (7، 8، 9)', 'جدول C<sub>p</sub> كامل (الصفحات الثلاث، الإيثان والبروبان بالثانية)', 'حاسبة، وجرّب زر EXP', 'أقلام + هوية']],
        ['20:15', '21:00', 'reward', 'المكافأة الكبيرة + نوم بوقت', ['نام قبل 11:30: النوم يثبت كل اللي قريته']]
      ]
    }
  ];

  const pad = n => String(n).padStart(2, '0');
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const nowHM = () => { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const hasTasks = t => !['brk', 'meal'].includes(t);
  const taskIds = d => d.blocks.flatMap((b, bi) => hasTasks(b[2]) ? b[4].map((_, ti) => `d${d.n}-${bi}-${ti}`) : []);
  const state = () => E.store.get('p3', {});
  const pct = (d, s) => { const ids = taskIds(d); return ids.length ? Math.round(ids.filter(i => s[i]).length / ids.length * 100) : 0; };

  function blockHTML(d, b, bi, s, isToday, hm) {
    const [st, en, type, title, tasks, ex] = b;
    const [ic, lbl] = TYPES[type];
    const now = isToday && hm >= st && hm < en;
    const tk = hasTasks(type) && tasks.length ? `<ul class="tk">${tasks.map((t, ti) => { const id = `d${d.n}-${bi}-${ti}`; return `<li class="${s[id] ? 'ok' : ''}"><label><input type="checkbox" data-p3="${id}" ${s[id] ? 'checked' : ''}><span>${t}</span></label></li>`; }).join('')}</ul>` : '';
    const extra = ex ? `${ex.pass ? `<div class="p3-pass">✅ <b>تنجح إذا:</b> <span>${ex.pass}</span></div>` : ''}${ex.fail ? `<div class="p3-fail">↩️ ${ex.fail}</div>` : ''}${ex.note ? `<div class="p3-note">💡 ${ex.note}</div>` : ''}` : '';
    return `<div class="blk t-${type}${now ? ' now' : ''}" id="p3-d${d.n}-${bi}">
      <div class="tm"><span class="ltr">${st}–${en}</span><small>${ic} ${lbl}</small>${now ? '<em>هسه</em>' : ''}</div>
      <div class="bd"><b class="ttl">${title}</b>${tk}${extra}</div></div>`;
  }

  function dayHTML(d, s, td, hm) {
    const isToday = d.date === td, p = pct(d, s);
    const rew = E.store.get('p3_rew' + d.n, '');
    const open = isToday || (td < DAYS[0].date && d.n === 1);
    return `<details class="p3-day${isToday ? ' today' : ''}" id="p3-day${d.n}" ${open ? 'open' : ''}>
      <summary><span class="dn">اليوم ${d.n} · ${d.day} <small class="ltr">${d.date.slice(8)}/12</small></span><span class="da">${d.arc}: ${d.sub}</span>
        <span class="prog mid"><span class="bar"><i data-p3bar="${d.n}" style="width:${p}%"></i></span><b data-p3pct="${d.n}">${p}%</b></span></summary>
      <div class="p3-goal">🎯 <b>هدف اليوم:</b> ${d.goal}</div>
      ${d.blocks.map((b, bi) => blockHTML(d, b, bi, s, isToday, hm)).join('')}
      <div class="p3-reward ${p >= 80 ? 'open' : ''}" data-p3rew="${d.n}">
        <div class="tm"><span class="ltr">21:00</span><small>🎁 مكافأة اليوم</small></div>
        <div class="bd"><b class="ttl"><span class="lock">${p >= 80 ? '🔓 مفتوحة! تستاهلها' : '🔒 تنفتح لما تخلص 80% من مهام اليوم'}</span></b>
        <input class="p3-rin" data-p3rin="${d.n}" value="${rew.replace(/"/g, '&quot;')}" placeholder="اكتب مكافأتك (أكلة تحبها، حلقة أنمي، طلعة…)"></div>
      </div>
    </details>`;
  }

  function nowBanner(td, hm) {
    if (td >= EXAM) return `<div class="box tip p3-now"><strong>⚔️ يوم الامتحان</strong> الصبح: ورقة القوانين + ورقة أغلاطي بس (30 دقيقة). لا تبدي شي جديد. بالقاعة: اقرا كل الأسئلة بأول 5 دقايق، ابدي بالكلاميات، بعدين المبادل (1.19). بالتوفيق 🔥</div>`;
    const d = DAYS.find(x => x.date === td);
    if (!d) return td < DAYS[0].date ? `<div class="box info p3-now"><strong>🌙 الليلة</strong> تبدي باجر الساعة <span class="ltr">9:00</span> الصبح. الليلة بس: جهز أغراضك (الجداول، والحاسبة، ودفتر)، ونام بوقت.</div>` : '';
    if (hm < '09:00') return `<div class="box info p3-now"><strong>☀️ صباح الخير</strong> اليوم ${d.n} يبدي الساعة <span class="ltr">9:00</span>. ${J('plan3', 'p3-d' + d.n + '-0', 'أول مهمة ←')}</div>`;
    if (hm >= '21:00') return `<div class="box tip p3-now"><strong>🌙 خلص اليوم ${d.n}</strong> افتح مكافأتك وارتاح. النوم جزء من الخطة.</div>`;
    const bi = d.blocks.findIndex(b => hm >= b[0] && hm < b[1]);
    const b = d.blocks[bi];
    return b ? `<div class="box info p3-now"><strong>⏱ هسه <span class="ltr">${hm}</span></strong> ${TYPES[b[2]][0]} ${b[3]} ${J('plan3', `p3-d${d.n}-${bi}`, 'روح للمهمة ←')}</div>` : '';
  }

  E.page({
    id: 'plan3', group: 'البداية', title: 'خطة الثلاث أيام ⏱', scope: 'quiz', prio: 'hot',
    render: () => {
      const s = state(), td = today(), hm = nowHM();
      const days = Math.max(0, Math.round((new Date(EXAM) - new Date(td)) / 864e5));
      return `<div id="plan3">
<h1>خطة الثلاث أيام: من <span class="ltr">9:00</span> الصبح لـ <span class="ltr">9:00</span> بالليل</h1>
<div class="p3-top">
  <div class="p3-count"><b>${days}</b><small>${days === 1 ? 'يوم' : 'أيام'} على الامتحان (الاثنين)</small></div>
  <div class="p3-total"><div class="prog"><div class="lbl"><span>تقدم الخطة كلها</span><span data-p3tot>${Math.round(DAYS.reduce((a, d) => a + pct(d, s), 0) / 3)}%</span></div><div class="bar"><i data-p3totbar style="width:${Math.round(DAYS.reduce((a, d) => a + pct(d, s), 0) / 3)}%"></i></div></div></div>
</div>
${nowBanner(td, hm)}

<h2>🎯 حساب الـ 26</h2>
${E.table(['المصدر', 'الدرجة', 'شلون تضمنها'], [
  ['📝 سؤال الكلاميات', '<b>10</b>', 'جمل الكتاب حرفياً + بنك الأسئلة لحد 90%'],
  ['⭐ مسألة المبادل: C<sub>p</sub> + بخار (1.19)', '<b>12.5–20</b>', 'انعادت 2023 و 2025: تحلها 5 مرات خلال الأيام الثلاثة'],
  ['🧱 خطوات مسألة ثانية', '<b>4–8</b>', 'حتى لو ما كملتها: الرسم، والـ Given، والقانون، والجدول، كل واحد عليه درجة'],
  ['<b>المجموع</b>', '<b>26+</b>', 'وكل مسألة إضافية تحلها = هامش أمان']
])}

<h2>📚 تغطية المادة كاملة (لحد صفحة 58)</h2>
<p>كل قسم بالملزمة، ووين ينقرا بالخطة. ما متروك شي.</p>
${E.table(['القسم', 'الأمثلة والواجبات', 'اليوم'], [
  [A('s11', '1.1.1–1.1.2 النظام المغلق، KE، PE'), 'أمثلة 1.1 – 1.4', 'الجمعة'],
  [A('s11open', '1.1.3 النظام المفتوح'), 'مثال 1.5', 'الجمعة'],
  [A('s11steam', 'جداول البخار'), 'مثال 1.6 + أسئلة الكوزات', 'الجمعة'],
  [A('s11dev', '1.1.4–1.1.6 توربين، مبادل، كمبريسر'), 'أمثلة 1.7 – 1.10', 'الجمعة'],
  [A('s12', '1.2 الموازنة الميكانيكية MEB'), 'أمثلة 1.11 و 1.12', 'السبت'],
  [A('s13', '1.3 برنولي'), 'مثال 1.13', 'السبت'],
  [A('s14', '1.4 الإنثالبي بالـ C<sub>p</sub>'), 'أمثلة 1.14 – 1.17', 'الجمعة'],
  [A('s15', '1.5 تغير الطور، 1.5.1 مداخل متعددة'), 'أمثلة 1.18 و 1.19', 'الجمعة + السبت'],
  [A('s15', '1.5.2 الخلط'), 'مثال 1.20', 'السبت'],
  [A('s16', '1.5.3 العمليات الحيوية'), `${X('s15', 'e1-21', 'مثال 1.21')} + الجمل النظرية`, 'السبت + كل الأيام'],
  [A('s16', '1.6 مخطط الرطوبة'), 'أمثلة 1.22 و 1.24 و 1.25 + التعاريف', 'الجمعة + كل الأيام'],
  [J('s16', 't-sum17', '1.7 الخلاصة + الواجبات'), 'الخطوات التسع + Homework 1.1 – 1.5', 'الجمعة + السبت'],
  [A('siso', 'إضافي من الكوزات: الشغل الأيزوثيرمي'), 'Quiz A و B', 'السبت'],
  [A('exams', 'أسئلة السنين'), 'كل الفاينلات والميدات والكوزات', 'موزعة + الأحد']
])}
<p><small>ملاحظة: مثال 1.23 مو موجود بالملزمة أصلاً (الترقيم يقفز من 1.22 لحل 1.24).</small></p>

<div class="strat"><strong>⚡ قواعد "أقل مجهود، أعلى جاهزية"</strong>
<ol>
<li><b>حل قبل ما تكشف.</b> الاسترجاع يثبت أضعاف القراية. كل مسألة: ورقة، بعدين الحل.</li>
<li><b>50 دقيقة شغل، 10 دقايق راحة</b>، والراحة بلا سوشيال ميديا (قوم، تمشّى، اشرب ماي).</li>
<li><b>ورقة "أغلاطي":</b> كل غلطة تنكتب بسطر. هاي الورقة هي مراجعتك ليلة الامتحان.</li>
<li><b>كل يوم يبدي باسترجاع</b> اليوم اللي قبله، بلا ما تفتح شي.</li>
<li><b>الاختبارات ⚔️ مو اختيارية:</b> هي اللي تكشف وين ضعفك قبل الدكتورة.</li>
<li><b>إذا تأخرت:</b> خلّي المكافآت الصغيرة 15 دقيقة، وبالمسائل المتشابهة حل وحدة واقرا حل الباقي. <b>لا تشطب</b> 1.19 ولا الكلاميات.</li>
<li><b>النوم 7–8 ساعات.</b> الذاكرة تتثبت وانت نايم، فالسهر يخرب اللي قريته.</li>
</ol></div>

<div class="legend p3-legend">${Object.keys(TYPES).map(k => `<span class="lg t-${k}">${TYPES[k][0]} ${TYPES[k][1]}</span>`).join('')}</div>
${DAYS.map(d => dayHTML(d, s, td, hm)).join('')}

<div class="box warn"><strong>⚔️ صباح الاثنين</strong> بس ورقة القوانين + ورقة أغلاطي (30 دقيقة). لا تبدي شي جديد. وبالقاعة: اقرا كل الأسئلة بأول 5 دقايق، ابدي بالكلاميات، بعدين المبادل، وبعدين الأسهل. ${A('final', 'استراتيجية القاعة كاملة ←')}</div>
</div>`;
    }
  });

  // ---------- interactions (delegated once) ----------
  function refresh(n) {
    const s = state();
    const d = DAYS.find(x => x.n === +n); if (!d) return;
    const p = pct(d, s);
    const bar = document.querySelector(`[data-p3bar="${n}"]`); if (bar) bar.style.width = p + '%';
    const pc = document.querySelector(`[data-p3pct="${n}"]`); if (pc) pc.textContent = p + '%';
    const rw = document.querySelector(`[data-p3rew="${n}"]`);
    if (rw) {
      const was = rw.classList.contains('open');
      rw.classList.toggle('open', p >= 80);
      rw.querySelector('.lock').textContent = p >= 80 ? '🔓 مفتوحة! تستاهلها' : '🔒 تنفتح لما تخلص 80% من مهام اليوم';
      if (!was && p >= 80 && E.burstAt) { const r = rw.getBoundingClientRect(); E.burstAt(r.left + r.width / 2, r.top + 20); }
    }
    const tot = Math.round(DAYS.reduce((a, x) => a + pct(x, s), 0) / 3);
    const t = document.querySelector('[data-p3tot]'); if (t) t.textContent = tot + '%';
    const tb = document.querySelector('[data-p3totbar]'); if (tb) tb.style.width = tot + '%';
  }
  document.addEventListener('change', e => {
    const cb = e.target.closest('[data-p3]');
    if (!cb) return;
    const s = state(); if (cb.checked) s[cb.dataset.p3] = 1; else delete s[cb.dataset.p3];
    E.store.set('p3', s);
    cb.closest('li').classList.toggle('ok', cb.checked);
    refresh(cb.dataset.p3.split('-')[0].slice(1));
  });
  document.addEventListener('input', e => {
    const r = e.target.closest('[data-p3rin]');
    if (r) E.store.set('p3_rew' + r.dataset.p3rin, r.value);
  });
  // cross-page jump: open the page, then scroll to the anchor
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-jump]');
    if (!a) return;
    const target = a.dataset.jump, href = a.getAttribute('href');
    if (location.hash === href) {
      e.preventDefault();
      const t = document.getElementById(target);
      if (t) { const det = t.closest('details'); if (det) det.open = true; t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      return;
    }
    try { sessionStorage.setItem('eb_goto', target); } catch (err) { /* ignore */ }
  }, true);
})();
