// Study units: three units, ordered topics, a strategy box before every topic, extra theory questions.
(function () {
  const R = String.raw, E = window.EB;
  const L = n => (E.lvl ? E.lvl(n) : '');

  // ---------- the three arcs ----------
  E.ARCS = [
    { n: 1, key: '01', name: 'الأساسيات', en: 'Fundamentals · 1.1 – 1.3', sub: 'القانون الأول، جداول البخار، الأجهزة، MEB وبرنولي', color: '#9b6cff',
      line: 'كل مسألة بالفاينل تبني على هاي الوحدة: القانون الأول، وجداول البخار، والأجهزة.',
      missions: [
        ['s11', 'الأنظمة والإشارات و KE / PE', 40, 1],
        ['s11open', 'النظام المفتوح: المعادلة الأم', 30, 2],
        ['tables', 'قراءة جداول البخار (الدرس المرشد)', 45, 3],
        ['s11steam', 'حالة البخار والجودة x', 30, 2],
        ['s11dev', 'توربين، مبادل، كمبريسر، خنق', 75, 3],
        ['s12', 'MEB والمضخة والكفاءة', 40, 2],
        ['s13', 'برنولي', 20, 1],
        ['siso', 'الشغل الأيزوثيرمي', 15, 1]
      ] },
    { n: 2, key: '02', name: 'الإنثالبي وتغير الطور', en: 'Enthalpy & Phase Change · 1.4 – 1.5', sub: 'التكامل بالـ Cp، تغير الطور، الخلط، والمبادلات', color: '#ff3d7f',
      line: 'هنا أغلب درجات المسائل: التكامل بالـ C<sub>p</sub>، وتغير الطور، والخلط، والمبادل ويا البخار.',
      missions: [
        ['s14', 'الإنثالبي بالـ C<sub>p</sub> والتكامل', 60, 3],
        ['s15', 'تغير الطور والخلط: الأمثلة <span class="ltr">1.19 · 1.20 · 1.21</span>', 90, 3],
        ['midplan', 'تدريب إضافي: برنولي و C<sub>p</sub> والخلط', 90, 2]
      ] },
    { n: 3, key: '03', name: 'النظري والامتحانات', en: 'Theory & Exam Practice · 1.5.3 – 1.7', sub: 'العمليات الحيوية، الرطوبة، الخلاصة، وأسئلة السنين', color: '#e0569a',
      line: 'تحوّل الفهم لدرجات: كلاميات كل فاينل، وأسئلة السنين بأسلوب الدكتورة.',
      missions: [
        ['s16', 'العمليات الحيوية والرطوبة (كلاميات)', 40, 3],
        ['psy', 'المخطط السايكرومتري التفاعلي + الغاز المثالي', 30, 2],
        ['exams', 'أسئلة السنين: حل بلا ما تشوف الحل', 120, 3],
        ['quizbank', 'بنك الأسئلة لحد 90%', 30, 2],
        ['review', 'ورقة القوانين والفخاخ (ليلة الامتحان)', 30, 2]
      ] }
  ];

  // ---------- strategy before every topic ----------
  E.STRAT = {
    s11: { lvl: 1, goal: 'تعرف تصنف النظام، وتعرف إشارة Q و W، ومتى كل حد يصير صفر.', spot: 'closed / rigid / tank / vessel / piston، أو سؤال KE بالـ Btu (طيارة تفرمل).', steps: ['ارسم النظام وحدوده.', 'قرر: مغلق ← ΔU، مفتوح ← ΔH.', 'شطّب الحدود ويا السبب.', 'وحّد الوحدات (Btu، J، kcal) قبل الجمع.'], traps: 'W موجب إذا النظام يسوي الشغل · Q موجب إذا داخلة · Δz للتحت سالب.' },
    s11open: { lvl: 2, goal: 'تحفظ المعادلة الأم وتعرف تشطب منها.', spot: 'أي شي يجري: kg/h، mol/s، أنبوب، توربين.', steps: ['اكتب Q − Ws = ΔH + ΔKE + ΔPE.', 'شطّب حسب الكلمات.', 'ΔKE و ΔPE بالـ W، و ΔH بالـ kW: وحّد.'], traps: 'ΔKE = ½ṁ(v₂² − v₁²) يطلع W مو kW.' },
    tables: { lvl: 3, goal: 'تطلع أي h من الجدول بثقة، وتعرف الحالة.', spot: 'saturated، wet، quality، superheated، أو ضغط + حرارة.', steps: ['حرارة بس ← Table 7. ضغط بس ← Table 8. الاثنين ← Table 9.', 'bar ÷ 10 = MN/m².', 'قارن h ويا h_f و h_g ← الحالة.', 'رقمك بين سطرين ← استيفاء.'], traps: 'لا تقرا من Specific internal energy بالغلط · مسطرة تحت السطر · h_f + h_fg = h_g.' },
    s11steam: { lvl: 2, goal: 'تحدد حالة البخار وتحسب x و v و h و u.', spot: 'determine the condition / quality / specific volume.', steps: ['قارن T ويا T_sat أو h ويا h_f و h_g.', 'رطب ← T = T_sat و x = (h − h_f)/h_fg.', 'محمص ← Table 9.'], traps: '"10% liquid" يعني x = 0.9 · v و u بنفس قانون الجودة.' },
    s11dev: { lvl: 3, goal: 'تحل أي جهاز بنفس الهيكل: شطب ← جدول ← حساب.', spot: 'turbine، compressor، heat exchanger، throttling valve، boiler.', steps: ['توربين adiabatic ← Ws = ṁ(h_in − h_out).', 'كمبريسر ← Ws سالب، وانتبه لـ KE.', 'مبادل ← Ws = 0، Q = ṁΔh.', 'صمام ← h_in = h_out.'], traps: 'kcal/h ← kW (×4.184/3600) · hp = 746 W · الحرارة المفقودة سالبة.' },
    s12: { lvl: 2, goal: 'تحسب شغل المضخة الحقيقي بالكفاءة.', spot: 'pump، efficiency، psi، deliver، lake، friction.', steps: ['MEB: ΔP/ρ + Δv²/2 + gΔz + F = −Ws/ṁ.', 'خزان مفتوح ← ΔP = P_gauge.', 'نفس القطر ← Δv = 0.', '× ṁ ثم ÷ η ثم ÷ 746 للـ hp.'], traps: 'الكفاءة: قسمة مو ضرب · Δz من نقطة السحب الحقيقية.' },
    s13: { lvl: 1, goal: 'برنولي بدون دوخة وحدات.', spot: 'frictionless، no pump، قطرين، جناح.', steps: ['حوّل كلشي SI بالبداية.', 'استمرارية للسرعات.', 'كل حد لوحده بالـ J/kg.'], traps: 'وين السرعة أكبر الضغط أقل · جناح: جمع مو طرح.' },
    siso: { lvl: 1, goal: 'تحفظ قانون واحد.', spot: 'isothermal، reversibly، piston، O₂.', steps: ['W = nRT ln(P₁/P₂) = P₁V₁ ln(P₁/P₂).', 'atm·L ← J (×101.325).'], traps: 'ضغط (compression) ← W سالب (شغل على النظام).' },
    s14: { lvl: 3, goal: 'تقرا سطر C<sub>p</sub> وتكامل حد بحد بلا غلط.', spot: 'use the heat capacity table، Cp = a + bT…، mol%.', steps: ['المادة ← State ← عمود T ← a, b, c, d.', 'حوّل حرارتك لوحدة السطر.', 'a ΔT + b/2 + c/3 + d/4.', 'خليط ← Σ y_i a_i أول.'], traps: 'جدول Himmelblau: b·10² يعني اقسم · °F لازم تتحول · J/mol × mol مو kg.' },
    s15: { lvl: 3, goal: 'تحل المبادل (C<sub>p</sub> + بخار) والخلط والتبريد ويا الخسارة.', spot: 'shell-and-tube، steam of 90% quality، mixed، cooling with heat loss.', steps: ['البخار يعطي: ṁ_s · x · h_fg.', 'السائل ياخذ: ṅ ∫Cp dT.', 'خلط: Σṁh داخل = Σṁh طالع، والكتلة نفس الشي.', 'غير adiabatic ← Q = ΔH الكلي.'], traps: '16 bar gauge ← 17 bar abs (اكتب فرضيتك) · x = 0.9 يعني 0.9 × h_fg.' },
    midplan: { lvl: 2, goal: 'تثبيت: 17 مسألة بنفس أسلوب الدكتورة.', spot: '—', steps: ['حل كل مسألة بالورقة قبل ما تكشف الحل.', 'علّم "فهمته" حتى يتحدث شريط التقدم.'], traps: 'كل مسألة تبدي من الجدول، مو من أرقام جاهزة.' },
    s16: { lvl: 3, goal: 'تجيب كل فراغات و MCQ الرطوبة والعمليات الحيوية.', spot: 'wet-bulb، dew point، humidity ratio، heat-labile، energy accounting.', steps: ['احفظ الكلمات المفتاحية بالإنكليزي.', 'احفظ خطوات 1.7 التسع.', 'حل الواجبات 1.1 لـ 1.5 بالورقة وقارن ويا جواب الكتاب.', 'حل جدول "أجوبة كلاميات الفاينلات" بآخر الصفحة.', 'بعدين بنك الأسئلة.'], traps: 'humidity ratio = mixing ratio = moisture content = specific humidity · specific volume = inverse density.' },
    psy: { lvl: 2, goal: 'تقرا أي نقطة على المخطط وتطلع كل الخواص، وتعرف شلون الغاز المثالي يربطها.', spot: 'psychrometric chart، dew point، wet-bulb، humid volume، mass of air that contains.', steps: ['حدد النقطة من الخاصيتين المعطاة.', 'اقرا كل خاصية من عائلة خطوطها.', 'كتلة الهوا الجاف = كتلة الماي ÷ W، والحجم = الكتلة × v.', 'جرّب الاختبار لحد ما تطلع 7 من 8.'], traps: 'W لكل kg هوا جاف مو هوا رطب · T بالكلفن بقانون الحجم النوعي · بالامتحان اكتب قراءة المخطط مثل الكتاب.' },
    exams: { lvl: 3, goal: 'تتعود على أسلوب الدكتورة: نفس أمثلة الكتاب بأرقام ووحدات ثانية.', spot: '—', steps: ['اقرا السؤال وقول: "هذا مثال كم؟"', 'حل بالورقة بالهيكل الكامل.', 'اكشف الحل وقارن خطوة خطوة.'], traps: 'الوحدات الإنكليزية (ft، lbm، psi، °F، Btu) هي نص الدرجة.' },
    quizbank: { lvl: 2, goal: '90% أو أكثر.', spot: '—', steps: ['حل، وأعد الغلطانات بس.'], traps: 'انتبه لـ NOT و always و only.' },
    review: { lvl: 2, goal: 'آخر مرور قبل الامتحان.', spot: '—', steps: ['اقرا ورقة القوانين.', 'اقرا الفخاخ.'], traps: '—' }
  };

  const ltr = t => t.replace(/([A-Za-zṁṅΔη∫Σ][^،؛\u0600-\u06FF←<]*?=[^،؛\u0600-\u06FF←<]*[^،؛\u0600-\u06FF←<\s.])/g, '<span class="ltr">$1</span>');
  const arcOf = id => E.ARCS.find(a => a.missions.some(m => m[0] === id));

  E.strategyFor = (id, main) => {
    const a = arcOf(id), s = E.STRAT[id];
    if (!a || !s) return;
    const i = a.missions.findIndex(m => m[0] === id), m = a.missions[i];
    const h1 = main.querySelector('h1');
    const html = `<div class="arcstrip" style="--arc:${a.color}"><a href="#/arc${a.n}"><span class="ltr">UNIT ${a.key}</span> · ${a.name}</a><span>الموضوع <b>${i + 1}</b> من <b>${a.missions.length}</b></span><span>⏱ ${m[2]} دقيقة</span></div>
<div class="strat" style="--arc:${a.color}"><strong>🎯 الاستراتيجية قبل ما تبدي ${L(s.lvl)}</strong>
<dl><dt>الهدف</dt><dd>${ltr(s.goal)}</dd>
${s.spot !== '—' ? `<dt>شلون تعرفه بالسؤال</dt><dd>${ltr(s.spot)}</dd>` : ''}
<dt>الخطوات</dt><dd><ol>${s.steps.map(x => `<li>${ltr(x.replace(/\.$/, ''))}</li>`).join('')}</ol></dd>
${s.traps !== '—' ? `<dt>⚠️ الفخاخ</dt><dd>${ltr(s.traps)}</dd>` : ''}</dl></div>`;
    if (h1) h1.insertAdjacentHTML('afterend', html); else main.insertAdjacentHTML('afterbegin', html);
  };

  // ---------- arc cover pages ----------
  const pageEx = {};
  const exOf = id => {
    if (pageEx[id]) return pageEx[id];
    const p = E.pages.find(x => x.id === id);
    let ids = [];
    try { ids = p ? [...p.render().matchAll(/id="ex-([\w-]+)"/g)].map(m => m[1]) : []; } catch (e) { /* ignore */ }
    return (pageEx[id] = ids);
  };
  E.arcProgress = n => {
    const a = E.ARCS[n - 1], done = E.store.get('done', {});
    let d = 0, t = 0;
    a.missions.forEach(m => { const ids = exOf(m[0]); t += ids.length; d += ids.filter(x => done[x]).length; });
    return { d, t };
  };

  E.ARCS.forEach(a => {
    E.page({
      id: 'arc' + a.n, group: `الوحدة ${a.n} · ${a.name}`, arc: a.n, title: `الوحدة ${a.n} — ${a.name}`, scope: 'quiz', prio: 'hot',
      render: () => {
        const done = E.store.get('done', {});
        const total = a.missions.reduce((s, m) => s + m[2], 0);
        const pr = E.arcProgress(a.n);
        const items = a.missions.map((m, i) => {
          const p = E.pages.find(x => x.id === m[0]); const ids = exOf(m[0]); const dn = ids.filter(x => done[x]).length;
          const full = ids.length && dn === ids.length;
          return `<li class="mission${full ? ' done' : ''}"><a href="#/${m[0]}"><span class="mn">${String(i + 1).padStart(2, '0')}</span><span class="mt"><b>${m[1]}</b><small>${p ? p.title : ''}</small></span><span class="mm">${L(m[3])}<small>⏱ ${m[2]} د${ids.length ? ` · ${dn}/${ids.length} أمثلة` : ''}</small></span></a></li>`;
        }).join('');
        return R`<section class="arc-hero sci-hero" style="--arc:${a.color};--u-c:${a.color}"><figure class="sci-fig">${E.figure(a.n)}</figure>
<div class="arc-in"><span class="arc-k">UNIT ${a.key}</span><h1>${a.name}<small>${a.en}</small></h1><p>${a.sub}</p>
<div class="arc-bar"><i style="width:${pr.t ? pr.d / pr.t * 100 : 0}%"></i></div><small>${pr.d}/${pr.t} مثال · حوالي ${Math.round(total / 60 * 10) / 10} ساعة</small></div></section>
<p class="arc-line">${a.line}</p>
<h2>المواضيع بالترتيب</h2>
<ol class="missions" style="--arc:${a.color}">${items}</ol>
${a.n < 3 ? `<a class="btn" href="#/arc${a.n + 1}" style="display:inline-block;text-decoration:none">الوحدة ${a.n + 1} — ${E.ARCS[a.n].name} ←</a>` : '<a class="btn" href="#/final" style="display:inline-block;text-decoration:none">← خطة الفاينل واستراتيجية القاعة</a>'}`;
      }
    });
  });

  // ---------- order pages: start, then each arc (cover + missions) ----------
  const byId = id => E.pages.find(p => p.id === id);
  const order = ['home', 'final'];
  E.ARCS.forEach(a => { order.push('arc' + a.n); a.missions.forEach(m => order.push(m[0])); });
  E.ARCS.forEach(a => a.missions.forEach(m => { const p = byId(m[0]); if (p) { p.group = `الوحدة ${a.n} · ${a.name}`; p.arc = a.n; } }));
  ['home', 'final'].forEach(id => { const p = byId(id); if (p) p.group = 'البداية'; });
  const rest = E.pages.filter(p => !order.includes(p.id));
  const sorted = order.map(byId).filter(Boolean).concat(rest);
  E.pages.length = 0; sorted.forEach(p => E.pages.push(p));

  // ---------- theory questions from 1.5.3 and 1.6 (they come in every final) ----------
  if (E.mcq) E.mcq.push(
    { q: 'Wet-bulb temperature is determined by:', c: ['Using an ordinary thermometer with a dry bulb', 'Measuring the temperature of an air sample with a wet sock evaporating into a rapid stream of air', 'Measuring the temperature of an air sample at 100% relative humidity', 'Measuring the dew point of the air sample'], a: 1, why: 'عملياً: محرار عليه قماشة مبللة تتبخر بتيار هوا سريع.', src: 'Final 2023', scope: 'mid' },
    { q: 'Wet-bulb temperature is the same as dry-bulb temperature when:', c: ['The air sample is saturated with water', 'The air is completely dry', 'The dew point is zero', 'The pressure is 1 atm'], a: 0, why: 'الهوا مشبع (100% RH) ← ماكو تبخر ← نفس الحرارة.', src: 'Final 2023', scope: 'mid' },
    { q: 'Humidity ratio is also known as:', c: ['Specific enthalpy', 'Specific volume', 'Dry-bulb temperature', 'Mixing ratio'], a: 3, why: 'وأسماءه الثانية: moisture content و specific humidity.', src: 'Final 2023', scope: 'mid' },
    { q: 'What can happen if heat released during biochemical reactions is not properly removed in large-scale bioprocesses?', c: ['Cell death of enzymes', 'Enhancement of enzyme activity', 'Decrease in product price', 'Nothing important'], a: 0, why: 'الكتاب: heat released can cause cell death of enzymes.', src: 'Final 2023', scope: 'mid' },
    { q: 'Why is energy input minimized in downstream processing of bioprocesses?', c: ['To speed up the process', 'To prevent damage to heat-labile products', 'To increase the pressure', 'To remove water'], a: 1, why: 'heat-labile = تتلف بالحرارة.', src: 'Final 2023', scope: 'mid' },
    { q: 'Specific volume of moist air is also called:', c: ['Inverse density', 'Humidity ratio', 'Heat content', 'Relative humidity'], a: 0, why: 'volume per unit mass = 1/ρ.', src: 'Final 2024/2025', scope: 'mid' }
  );
  if (E.blanks) E.blanks.push(
    { q: 'Procedure for energy balance calculations: (1) Draw and completely label a process ___. (2) Perform all ___ balance calculations.', a: [['flowchart', 'flow chart', 'flowsheet'], ['material', 'mass']], src: '1.7 Summary', scope: 'mid' },
    { q: 'Choose a ___ state (phase, T, P) for each species involved; then construct an inlet–outlet ___ table.', a: [['reference'], ['enthalpy']], src: '1.7 Summary', scope: 'mid' },
    { q: 'In large-scale processes, it is necessary to remove heat generated during biochemical reactions to prevent ___ or cell death.', a: [['overheating', 'temperature rise', 'damage']], src: 'Final 2024/2025', scope: 'mid' },
    { q: 'The energy accounting system is based on the law of ___ to determine the amount of steam or cooling water required.', a: [['conservation of energy', 'energy conservation']], src: 'Final 2024/2025', scope: 'mid' },
    { q: 'Thermal control is crucial in bioprocesses because biological catalysts are highly sensitive to changes in ___.', a: [['temperature']], src: 'Final 2024', scope: 'mid' },
    { q: 'Humidity ratio, also known as ___, is the mass of water vapor per unit mass of ___ air.', a: [['mixing ratio', 'moisture content', 'specific humidity'], ['dry']], src: 'Final 2024', scope: 'mid' },
    { q: 'Specific volume, also called ___ density, is the volume per unit ___ of the air sample.', a: [['inverse'], ['mass']], src: 'Final 2024/2025', scope: 'mid' },
    { q: 'Wet-bulb temperature is measured after an air sample passes through a constant-pressure, ideal, ___ saturation process.', a: [['adiabatic']], src: 'Final 2024', scope: 'mid' },
    { q: 'Relative humidity is the ratio of the mole fraction of ___ to the mole fraction of saturated moist air at the same ___ and pressure.', a: [['water vapor', 'water vapour'], ['temperature']], src: 'Final 2024', scope: 'mid' },
    { q: 'The SI unit of specific volume is ___ per kilogram of air, while the other unit is ___ per pound of dry air.', a: [['cubic meters', 'm3', 'cubic meter'], ['cubic feet', 'ft3', 'cubic foot']], src: 'Final 2025', scope: 'mid' }
  );
})();
