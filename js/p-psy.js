// 1.6 Interactive psychrometric chart + calculator.
// Calculator, chart, Example 1.22 stepper and quiz generator are ported from the Psychrometric Calculator by
// Mhassan Abbas (https://carterxhf9075-del.github.io/-/), added with his permission and arranged for this guide.
(function () {
  const R = String.raw, E = window.EB;
  const SRC = 'https://carterxhf9075-del.github.io/-/';

  // ---------- moist-air physics (unchanged from the original tool) ----------
  const K = 273.15;
  function pws(t) {
    const T = t + K; let l;
    if (t >= 0) l = -5.8002206e3 / T + 1.3914993 - 4.8640239e-2 * T + 4.1764768e-5 * T * T - 1.4452093e-8 * T ** 3 + 6.5459673 * Math.log(T);
    else l = -5.6745359e3 / T + 6.3925247 - 9.677843e-3 * T + 6.2215701e-7 * T * T + 2.0747825e-9 * T ** 3 - 9.484024e-13 * T ** 4 + 4.1635019 * Math.log(T);
    return Math.exp(l) / 1000;
  }
  const Wp = (pv, P) => 0.621945 * pv / (P - pv);
  const Ws = (t, P) => Wp(pws(t), P);
  function Wtw(T, Tw, P) {
    const s = Ws(Tw, P); let n, d;
    if (Tw >= 0) { n = (2501 - 2.326 * Tw) * s - 1.006 * (T - Tw); d = 2501 + 1.86 * T - 4.186 * Tw; }
    else { n = (2830 - 0.24 * Tw) * s - 1.006 * (T - Tw); d = 2830 + 1.86 * T - 2.1 * Tw; }
    return n / d;
  }
  const H = (T, W) => 1.006 * T + W * (2501 + 1.86 * T);
  const V = (T, W, P) => 0.287042 * (T + K) * (1 + 1.607858 * W) / P;
  function bis(f, lo, hi) { for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; f(m) < 0 ? lo = m : hi = m; } return (lo + hi) / 2; }
  function props(T, W, P) {
    const pv = W * P / (0.621945 + W);
    const tdp = bis(x => pws(x) - pv, -60, T);
    const twb = bis(x => Wtw(T, x, P) - W, -40, T);
    return { T, W, pv, rh: 100 * pv / pws(T), h: H(T, W), v: V(T, W, P), tdp, twb, rho: (1 + W) / V(T, W, P), Ws: Ws(T, P) };
  }
  const WF = { rh: (T, x, P) => Wp(x / 100 * pws(T), P), tdp: (T, x, P) => Wp(pws(x), P), w: (T, x) => x, h: (T, x) => (x - 1.006 * T) / (2501 + 1.86 * T), v: (T, x, P) => (x * P / (0.287042 * (T + K)) - 1) / 1.607858, twb: (T, x, P) => x <= T ? Wtw(T, x, P) : NaN };
  function Wat(k, T, x, P) { const W = WF[k](T, x, P); return (W >= -1e-9 && W <= Ws(T, P) + 1e-9) ? Math.max(0, W) : NaN; }
  function solve(k1, a, k2, b, P) {
    if (k1 === 't' || k2 === 't') { const f = k1 === 't', T = f ? a : b, W = Wat(f ? k2 : k1, T, f ? b : a, P); return isNaN(W) ? null : { T, W }; }
    const g = T => Wat(k1, T, a, P) - Wat(k2, T, b, P); let prev = null;
    for (let T = -10; T <= 60.001; T += .25) {
      const d = g(T); if (isNaN(d)) { prev = null; continue; }
      if (prev && prev.d * d <= 0) {
        let lo = prev.T, hi = T, dl = prev.d;
        for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2, dm = g(m); if (isNaN(dm)) break; if (dl * dm <= 0) hi = m; else { lo = m; dl = dm; } }
        const Tm = (lo + hi) / 2, W = Wat(k1, Tm, a, P); return isNaN(W) ? null : { T: Tm, W };
      }
      prev = { T, d };
    }
    return null;
  }
  E.psy = { pws, Wp, Ws, Wtw, props, solve };

  // property list: key, English, Arabic, unit, default
  const PR = [['t', 'Dry-bulb temperature', 'حرارة البصلة الجافة', '°C', 30], ['twb', 'Wet-bulb temperature', 'حرارة البصلة الرطبة', '°C', 20], ['rh', 'Relative humidity', 'الرطوبة النسبية', '%', 50], ['w', 'Humidity ratio', 'نسبة الرطوبة', 'kg/kg', 0.012], ['tdp', 'Dew point', 'نقطة الندى', '°C', 15], ['h', 'Specific enthalpy', 'الإنثالبي النوعي', 'kJ/kg', 60], ['v', 'Specific volume', 'الحجم النوعي', 'm³/kg', 0.88]];
  const opts = sel => PR.map(p => `<option value="${p[0]}"${p[0] === sel ? ' selected' : ''}>${p[2]} (${p[1]})</option>`).join('');

  E.page({
    id: 'psy', group: 'ARC III', title: '1.6 الحاسبة السايكرومترية (تفاعلي)', scope: 'mid', prio: 'hot',
    render: () => R`
<h1>1.6 المخطط السايكرومتري التفاعلي (Psychrometric chart)</h1>
<div class="box info psy-credit"><strong>🤝 من إعداد زميلنا محسن عباس</strong>الحاسبة والمخطط التفاعلي ومثال 1.22 المتحرك والاختبار مأخوذة من <a href="${SRC}" target="_blank" rel="noopener">الحاسبة السايكرومترية</a> اللي سواها <b>محسن عباس · الهندسة الكيميائية</b>، ومضافة هنا بموافقته ومرتبة ويا المادة.</div>
<p>الفكرة كلها: <b>أي خاصيتين مستقلتين تحدد حالة الهوا</b>، ومنها تطلع كل الخواص الباقية. جرّب بنفسك، وبعدين شوف شلون نفس الشي يصير بالمعادلات.</p>

<div data-model="psy">
<h2 id="psy-calc">1) الحاسبة: أي خاصيتين ← كل الخواص</h2>
<div class="model psy-in">
  <div class="row psy-pair">
    <label>الخاصية الأولى<select data-k="1">${opts('t')}</select></label>
    <label class="psy-num">القيمة<span class="iw"><input data-v="1" type="number" step="any" value="30"><em data-u="1">°C</em></span></label>
  </div>
  <div class="row psy-pair">
    <label>الخاصية الثانية<select data-k="2">${opts('rh')}</select></label>
    <label class="psy-num">القيمة<span class="iw"><input data-v="2" type="number" step="any" value="50"><em data-u="2">%</em></span></label>
  </div>
  <div class="row psy-pair">
    <label class="psy-num">الضغط الكلي<span class="iw"><input data-p type="number" step="0.01" value="101.325"><em>kPa</em></span></label>
    <button class="btn" type="button" data-go>احسب وارسم</button>
  </div>
  <div class="psy-err" data-err aria-live="polite"></div>
</div>
<div class="psy-res" data-res aria-live="polite"></div>
<div class="model psy-chart">
  <div class="psy-tb"><b>المخطط</b><span><button class="btn small ghost" type="button" data-zoom="1.25" aria-label="تكبير">+</button><button class="btn small ghost" type="button" data-zoom="0.8" aria-label="تصغير">−</button><button class="btn small ghost" type="button" data-zoom="0" aria-label="إرجاع">⟲</button></span></div>
  <div class="psy-wrap"><canvas data-chart aria-label="Psychrometric chart"></canvas></div>
  <div class="psy-lg"><span><i style="background:#2a7fc4"></i>RH</span><span><i style="background:#2e8b3a"></i>Wet-bulb</span><span><i style="background:#9a3b1f"></i>Enthalpy</span><span><i style="background:#6a3fb0"></i>Specific volume</span><span><i style="background:#d98a1f"></i>Dew point</span><span><i style="background:var(--fg)"></i>Saturation</span></div>
  <p class="psy-hint">💡 اضغط أو اسحب على المخطط حتى تختار حالة الهوا مباشرة.</p>
</div>

<h2 id="psy-read">2) شلون تقرا المخطط</h2>
<div class="grid">
<div class="card"><b>المحاور</b><ul>
<li><b>الأفقي:</b> حرارة البصلة الجافة، وخطوطها عمودية: <span class="ltr">T<sub>db</sub> (°C)</span></li>
<li><b>اليمين:</b> نسبة الرطوبة، وخطوطها أفقية: <span class="ltr">W (kg water / kg dry air)</span></li></ul></div>
<div class="card"><b>عوائل الخطوط</b><ul>
<li><b>منحنى التشبع:</b> أكثر بخار يكدر الهوا يحمله (<span class="ltr">RH = 100%</span>).</li>
<li><b>RH (أزرق):</b> منحنيات من 10% لـ 90%.</li>
<li><b>Wet-bulb (أخضر):</b> خطوط مايلة.</li>
<li><b>Enthalpy (بني):</b> مايلة وتقريباً موازية لخطوط wet-bulb.</li>
<li><b>Specific volume (بنفسجي):</b> خطوط مايلة حادة.</li>
<li><b>Dew point:</b> تمشي أفقي من النقطة لحد منحنى التشبع.</li></ul></div>
</div>
<div class="card"><b>مثال قراءة: <span class="ltr">T<sub>db</sub> = 30°C, RH = 50%</span></b><ol>
<li>انزل عمودي على 30، وامشِ أفقي لليمين: <span class="ltr">W ≈ 0.0134</span> kg/kg.</li>
<li>امشِ أفقي لليسار لحد منحنى التشبع: <span class="ltr">T<sub>dp</sub> ≈ 18.4°C</span>.</li>
<li>اتبع الخط الأخضر المايل لحد التشبع: <span class="ltr">T<sub>wb</sub> ≈ 22°C</span>.</li>
<li>من الخطوط البنية <span class="ltr">h ≈ 64</span> kJ/kg، ومن البنفسجية <span class="ltr">v ≈ 0.877</span> m³/kg.</li></ol>
<p>الحاسبة فوق تعطيك نفس الأرقام بالضبط.</p></div>

<h2 id="psy-ideal">3) استخدامات الغاز المثالي بالرطوبة</h2>
<p>الهوا الرطب = <b>هوا جاف + بخار ماي</b>، وبالضغط الجوي نعامل الاثنين <b>غاز مثالي</b>. من هالفرضية تطلع كل خطوط المخطط، وهي نفسها اللي استعملها الكتاب بمثال 1.24.</p>
${E.eq(R`P = p_a + p_v,\qquad y_v = \frac{p_v}{P}`, { name: '1) قانون دالتون (Dalton)', mean: 'الضغط الكلي = ضغط الهوا الجاف + الضغط الجزئي للبخار. والكسر المولي للبخار = ضغطه الجزئي ÷ الضغط الكلي.', sym: [['P', 'الضغط الكلي', 'kPa'], ['p_v', 'الضغط الجزئي لبخار الماي', 'kPa'], ['y_v', 'الكسر المولي للبخار', '—']], when: 'مثال 1.24: الكسر المولي للماي = 0.024 ÷ 3 = 0.008.' })}
${E.eq(R`RH = \frac{y_v}{y_{v,sat}} = \frac{p_v}{p^*(T)}`, { name: '2) الرطوبة النسبية (Relative humidity)', mean: 'الكتاب يعرّفها بالكسور المولية، وللغاز المثالي تصير نسبة ضغوط.', sym: [['p^*(T)', 'ضغط البخار المشبع بنفس الحرارة (من جدول البخار Table 7)', 'kPa']], when: 'إذا معطيك RH وتريد الضغط الجزئي (مثال 1.24) أو العكس.', trick: 'Dew point = الحرارة اللي يصير بيها p* = p<sub>v</sub>.' })}
${E.eq(R`W = \frac{M_w}{M_a}\,\frac{p_v}{P - p_v} = 0.622\,\frac{p_v}{P - p_v}`, { name: '3) نسبة الرطوبة (Humidity ratio)', mean: 'كتلة البخار ÷ كتلة الهوا الجاف، من PV = nRT للغازين بنفس الحجم والحرارة.', sym: [['W', 'kg ماي لكل kg هوا جاف', 'kg/kg'], ['0.622', 'نسبة الأوزان الجزيئية 18.02 ÷ 28.97', '—']], when: 'تحويل بين الضغط الجزئي والمحور اليمين بالمخطط.' })}
${E.eq(R`\hat V = \frac{R_a T}{P}\,(1 + 1.608\,W),\qquad \rho = \frac{1 + W}{\hat V}`, { name: '4) الحجم النوعي (Humid volume) والكثافة', mean: 'حجم الهوا الرطب لكل kg هوا جاف، من قانون الغاز المثالي للخليط.', sym: [['R_a', 'ثابت الهوا الجاف = 0.287', 'kJ/(kg·K)'], ['T', 'بالكلفن!', 'K'], ['1.608', 'نسبة 28.97 ÷ 18.02', '—']], when: 'حجم الهوا اللي يحمل كمية ماي (آخر جزء بمثال 1.22)، أو تحويل التدفق الحجمي لكتلة هوا جاف.' })}
${E.eq(R`\hat h = 1.006\,T + W\,(2501 + 1.86\,T)`, { name: '5) الإنثالبي النوعي (Specific enthalpy)', mean: 'حرارة الهوا الجاف + حرارة البخار (حرارة التبخر 2501 + تسخين البخار).', sym: [['T', 'بالـ °C هنا (مو كلفن)', '°C'], [R`\hat h`, 'لكل kg هوا جاف', 'kJ/kg']], when: 'حمل التسخين أو التبريد بالعمليات (القسم الجاي).' })}
${E.m(R`\dot n = \frac{P\dot V}{RT}`)}
<p class="psy-note">وقانون الغاز المثالي نفسه يطلّع <b>التدفق المولي</b> من التدفق الحجمي (مثال 1.24 بصفحة ${'<a href="#/s16">1.5.3 – 1.6</a>'}).</p>
<div class="box warn"><strong>⚠️ بالامتحان</strong>الكتاب يطلب القراءة <b>من المخطط</b> (التعاريف ومثال 1.22 و 1.25)، والمعادلات فوق للفهم وللتأكد. الحاسبة تحسب <span class="ltr">p*</span> بمعادلة Hyland–Wexler، وبالورقة تاخذه من جدول البخار (Table 7)، والفرق صغير جداً.</div>

<h2 id="psy-apps">4) التطبيقات: العمليات على المخطط</h2>
${E.table(['العملية', 'شكلها على المخطط', 'W', 'وين تستعمل'], [
  ['<b>تسخين محسوس</b> (sensible heating)', 'خط أفقي لليمين', 'ثابتة، و RH تنزل', 'مسخن الهوا قبل المجفف'],
  ['<b>تبريد محسوس</b> (sensible cooling)', 'خط أفقي لليسار لحد منحنى التشبع (dew point)', 'ثابتة', 'تبريد بدون تكثف'],
  ['<b>تبريد + إزالة رطوبة</b>', 'يمشي على منحنى التشبع بعد نقطة الندى، والماي يتكثف', 'تقل', 'ملفات التبريد والتكييف'],
  ['<b>ترطيب adiabatic / تبريد تبخيري</b>', 'تقريباً على خط wet-bulb ثابت', 'تزيد، و T<sub>db</sub> تنزل', 'المجففات والمبردات التبخيرية'],
  ['<b>خلط تيارين</b>', 'النقطة على الخط المستقيم بين النقطتين حسب نسبة الكتل', 'بين الاثنين', 'خلط هوا راجع ويا هوا جديد'],
  ['<b>برج التبريد</b>', 'الهوا يطلع قريب من التشبع', 'تزيد', 'أبرد ماي يقرب من T<sub>wb</sub> للهوا الداخل']
])}
<p>حسابات سريعة (الكتلة دائماً <b>هوا جاف</b>):</p>
${E.m(R`\dot m_{w} = \dot m_a\,(W_2 - W_1),\qquad \dot Q = \dot m_a\,(\hat h_2 - \hat h_1),\qquad \dot m_a = \frac{\dot V}{\hat V}`)}
<p class="psy-note">مثال: مجفف يدخله هوا <span class="ltr">W₁ = 0.010</span> ويطلع <span class="ltr">W₂ = 0.020</span> بتدفق 2 kg/s هوا جاف، فالماي المتبخر = <span class="ltr">2 × (0.020 − 0.010) = 0.02 kg/s</span>.</p>

<h2 id="psy-ex">5) مثال 1.22 خطوة بخطوة على المخطط</h2>
<div class="statement">Humid air at 28°C has a dew point of 8°C. Using the psychrometric chart provided, determine the following: relative humidity, absolute humidity, wet-bulb temperature, dry-bulb temperature, humid volume, specific enthalpy, mass of air that contains 2 kg of water, and volume occupied by air that contains 2 kg of water.</div>
<div class="model psy-chart">
  <canvas data-ex aria-label="Example 1.22 on the chart"></canvas>
  <div class="row psy-steps"><button class="btn small ghost" type="button" data-step="-1">→ السابق</button><span data-stepn class="psy-stepn"></span><button class="btn small" type="button" data-step="1">التالي ←</button></div>
  <div class="psy-stepbox" data-steptext aria-live="polite"></div>
</div>
<div class="tblwrap"><table><thead><tr><th>الكمية</th><th>الكتاب (من المخطط)</th><th>بالمعادلات</th></tr></thead><tbody data-extbl></tbody></table></div>
<div class="box tip"><strong>ليش الأرقام مختلفة شوية؟</strong>الكتاب قرأ <span class="ltr">W ≈ 0.007</span> و <span class="ltr">RH ≈ 30%</span> من المخطط بالعين، والمعادلات تعطي <span class="ltr">0.00666</span> و <span class="ltr">28.4%</span>. لذلك كتلة الهوا طلعت بالكتاب 285.7 kg بدل 300. <b>بالامتحان اكتب أرقام الكتاب</b> (قراءة المخطط)، والفرق هذا طبيعي.</div>
<p><button class="btn ghost" type="button" data-exopen>افتح هالحالة بالحاسبة ↑</button></p>

<h2 id="psy-quiz">6) اختبر نفسك على المخطط</h2>
<p>أسئلة عشوائية مثل مثال 1.22: خاصيتين تحدد الحالة، وانت تطلع المجهول. القراءة من المخطط تقريبية، فالجواب يُقبل إذا قريب.</p>
<div class="row psy-modes"><button class="btn small" type="button" data-mode="0">اختيارات</button><button class="btn small ghost" type="button" data-mode="1">اكتب الجواب</button><button class="btn small ghost" type="button" data-new>أسئلة جديدة ⟳</button></div>
<div class="prog"><div class="bar"><i data-qbar style="width:0"></i></div></div>
<div data-qbox></div>
</div>
`
  });

  // ---------- interactive part ----------
  const EXT = [
    'المعطى: <span class="ltr">T<sub>db</sub> = 28°C</span> و <span class="ltr">dew point = 8°C</span>. خاصيتين مستقلتين تكفي لتحديد النقطة. اضغط التالي.',
    '1) Dry-bulb: لگّه 28°C على المحور الأفقي وارسم خط عمودي لفوق (الأحمر المنقط).',
    '2) Dew point: على منحنى التشبع (RH = 100%) لگّه 8°C، وامشِ أفقي لليمين لحد ما يلتقي بخط 28°C (البرتقالي). نقطة الالتقاء هي حالة الهوا.',
    '3) Absolute humidity: كمّل أفقي لحد المحور اليمين: <span class="ltr">W ≈ 0.0067</span> kg ماي / kg هوا جاف.',
    '4) Relative humidity: منحنى RH الأزرق اللي يمر بالنقطة بين 20% و 30%: <span class="ltr">RH ≈ 28%</span> (الكتاب قراها 30%).',
    '5) Wet-bulb: اتبع الخط الأخضر المايل من النقطة لفوق-يسار لحد منحنى التشبع: <span class="ltr">T<sub>wb</sub> ≈ 16°C</span>.',
    '6) Enthalpy: اتبع الخط البني (موازي لخطوط wet-bulb) لحد مقياس الإنثالبي: <span class="ltr">h ≈ 45</span> kJ/kg هوا جاف.',
    '7) Humid volume: الخط البنفسجي يمر بين 0.85 و 0.90: <span class="ltr">v ≈ 0.86</span> m³/kg هوا جاف. ✓ خلصت، قارن ويا الجدول.'
  ];
  const TG = { rh: ['relative humidity', '%', 1], w: ['absolute humidity (humidity ratio)', 'kg/kg dry air', 5], twb: ['wet-bulb temperature', '°C', 1], tdp: ['dew point', '°C', 1], h: ['specific enthalpy', 'kJ/kg dry air', 1], v: ['humid volume', 'm³/kg dry air', 3], mass: ['mass of dry air that contains #X kg of water', 'kg', 1], vol: ['volume occupied by air that contains #X kg of water', 'm³', 1] };
  const HOW = { rh: 'حدد النقطة (عمودي من T<sub>db</sub> يلتقي بالمعطى الثاني)، واقرا منحنى RH الأزرق اللي يمر بيها.', w: 'من النقطة امشِ أفقي لحد المحور اليمين.', twb: 'اتبع خط wet-bulb الأخضر من النقطة لحد منحنى التشبع واقرا الحرارة هناك.', tdp: 'من النقطة امشِ أفقي لليسار لحد منحنى التشبع واقرا الحرارة.', h: 'اتبع خط الإنثالبي البني من النقطة لحد مقياس الإنثالبي.', v: 'استوفِ بين خطوط الحجم النوعي البنفسجية اللي على جانبي النقطة.', mass: 'اقرا W من المحور اليمين، وبعدين كتلة الهوا الجاف = كتلة الماي ÷ W.', vol: 'اقرا W و v: كتلة الهوا الجاف = الماي ÷ W، والحجم = الكتلة × v.' };
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  function genQ() {
    const P = 101.325;
    for (let n = 0; n < 300; n++) {
      const T = rnd(10, 20) * 2, kd = rnd(0, 2); let k, x, q;
      if (kd === 0) { k = 'tdp'; x = T - rnd(4, 16); q = 'Humid air at ' + T + ' °C has a dew point of ' + x + ' °C.'; }
      else if (kd === 1) { k = 'rh'; x = rnd(2, 9) * 10; q = 'Humid air at ' + T + ' °C has a relative humidity of ' + x + ' %.'; }
      else { k = 'twb'; x = T - rnd(5, 12); q = 'Humid air has a dry-bulb temperature of ' + T + ' °C and a wet-bulb temperature of ' + x + ' °C.'; }
      const W = Wat(k, T, x, P); if (isNaN(W) || W <= 0) continue;
      const r = props(T, W, P), pool = ['rh', 'w', 'twb', 'tdp', 'h', 'v', 'mass', 'vol'].filter(a => a !== k), t = pool[rnd(0, pool.length - 1)], X = rnd(1, 5);
      const val = t === 'rh' ? r.rh : t === 'w' ? r.W : t === 'mass' ? X / r.W : t === 'vol' ? X / r.W * r.v : r[t];
      const d = TG[t][2], unit = TG[t][1], lab = TG[t][0].replace('#X', X), ans = val.toFixed(d), set = new Set([ans]); let gd = 0;
      while (set.size < 4 && gd++ < 80) { const sg = Math.random() < .5 ? -1 : 1, o = unit === '°C' ? val + sg * (2 + Math.random() * 5) : val * (1 + sg * (.12 + Math.random() * .3)); set.add(o.toFixed(d)); }
      return { T, W, r, t, q: q + ' Using the psychrometric chart, determine the ' + lab + '.', ans, unit, val, opts: [...set].sort(() => Math.random() - .5) };
    }
  }

  let live = null;
  addEventListener('resize', () => { if (live && live.root.isConnected) { live.draw(); live.drawEx(); } });

  E.model('psy', root => {
    const q = s => root.querySelector(s), qa = s => [...root.querySelectorAll(s)];
    const cv = q('[data-chart]'), cx = cv.getContext('2d');
    let st = { T: 30, W: Wp(.5 * pws(30), 101.325) }, z = 1;
    const css = () => { const c = getComputedStyle(document.documentElement); return { fg: c.getPropertyValue('--fg').trim() || '#222', gr: c.getPropertyValue('--line').trim() || '#ddd', ac: c.getPropertyValue('--accent').trim() || '#d33', cd: c.getPropertyValue('--card').trim() || '#fff' }; };
    const P = () => +q('[data-p]').value || 101.325;
    const unitOf = i => PR.find(x => x[0] === q(`[data-k="${i}"]`).value)[3];
    const units = () => [1, 2].forEach(i => { q(`[data-u="${i}"]`).textContent = unitOf(i); });

    // results
    function show() {
      const r = props(st.T, st.W, P());
      const L = [['T<sub>db</sub> الجافة', r.T.toFixed(2) + ' °C'], ['T<sub>wb</sub> الرطبة', r.twb.toFixed(2) + ' °C'], ['T<sub>dp</sub> الندى', r.tdp.toFixed(2) + ' °C'], ['RH الرطوبة النسبية', r.rh.toFixed(1) + ' %'], ['W نسبة الرطوبة', r.W.toFixed(5) + ' kg/kg'], ['h الإنثالبي', r.h.toFixed(2) + ' kJ/kg'], ['v الحجم النوعي', r.v.toFixed(4) + ' m³/kg'], ['ρ الكثافة', r.rho.toFixed(4) + ' kg/m³'], ['p<sub>v</sub> ضغط البخار', r.pv.toFixed(3) + ' kPa'], ['W<sub>s</sub> عند التشبع', r.Ws.toFixed(5)]];
      q('[data-res]').innerHTML = L.map(a => `<div><span>${a[0]}</span><b>${a[1]}</b></div>`).join('');
    }

    // chart (geometry and line families as in the original)
    const T0 = -10, T1 = 60, W1 = 0.03, ML = 12, MR = 52, MT = 10, MB = 26; let w, h;
    const X = t => ML + (t - T0) / (T1 - T0) * (w - ML - MR), Y = u => h - MB - u / W1 * (h - MT - MB);
    const iT = x => T0 + (x - ML) / (w - ML - MR) * (T1 - T0), iW = y => (h - MB - y) / (h - MT - MB) * W1;
    function draw() {
      const dpr = devicePixelRatio || 1; w = cv.clientWidth; if (!w) return; h = Math.round(w * 0.7);
      cv.width = w * dpr; cv.height = h * dpr; cv.style.height = h + 'px'; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const { fg, gr, ac, cd } = css(), p = P();
      cx.clearRect(0, 0, w, h); cx.font = '600 10px system-ui, sans-serif'; cx.strokeStyle = gr; cx.lineWidth = 1; cx.fillStyle = fg;
      for (let t = T0; t <= T1; t += 5) { cx.beginPath(); cx.moveTo(X(t), Y(0)); cx.lineTo(X(t), Y(W1)); cx.stroke(); cx.textAlign = 'center'; cx.fillText(t, X(t), h - MB + 12); }
      for (let u = 0; u <= W1 + 1e-9; u += 0.005) { cx.beginPath(); cx.moveTo(X(T0), Y(u)); cx.lineTo(X(T1), Y(u)); cx.stroke(); cx.textAlign = 'left'; cx.fillText(u.toFixed(3), X(T1) + 4, Y(u) + 3); }
      cx.textAlign = 'center'; cx.fillText('Tdb (°C)', (X(T0) + X(T1)) / 2, h - 2);
      cx.save(); cx.beginPath(); cx.rect(X(T0), Y(W1), X(T1) - X(T0), Y(0) - Y(W1)); cx.clip();
      cx.strokeStyle = '#9a3b1f'; cx.lineWidth = .8;
      for (let hh = -10; hh <= 140; hh += 10) { cx.beginPath(); let on = false; for (let t = T0; t <= T1; t += .5) { const u = (hh - 1.006 * t) / (2501 + 1.86 * t); if (u < 0 || u > Ws(t, p) + 1e-6) { on = false; continue; } on ? cx.lineTo(X(t), Y(u)) : cx.moveTo(X(t), Y(u)); on = true; } cx.stroke(); }
      cx.strokeStyle = '#2e8b3a';
      for (let tw = -10; tw <= 30; tw += 5) { cx.beginPath(); for (let t = tw; t <= T1; t += 2) { const u = Wtw(t, tw, p); if (u < 0) break; t === tw ? cx.moveTo(X(t), Y(u)) : cx.lineTo(X(t), Y(u)); } cx.stroke(); }
      for (let r = 10; r <= 100; r += 10) {
        cx.strokeStyle = r === 100 ? fg : '#2a7fc4'; cx.lineWidth = r === 100 ? 2.2 : .9; cx.beginPath(); let on = false;
        for (let t = T0; t <= T1; t += .5) { const pv = r / 100 * pws(t); if (pv >= p) continue; const u = Wp(pv, p); on ? cx.lineTo(X(t), Y(u)) : cx.moveTo(X(t), Y(u)); on = true; } cx.stroke();
        if (r < 100) { const t = 48, u = Wp(r / 100 * pws(t), p); cx.fillStyle = '#2a7fc4'; cx.textAlign = 'center'; cx.fillText(r + '%', X(t), Y(u) - 3); }
      }
      cx.strokeStyle = '#6a3fb0'; cx.lineWidth = 1.1;
      for (let v = .75; v <= .951; v += .05) { cx.beginPath(); let on = false; for (let t = T0; t <= T1; t += 1) { const u = (v * p / (0.287042 * (t + K)) - 1) / 1.607858; if (u < 0 || u > Ws(t, p)) { on = false; continue; } on ? cx.lineTo(X(t), Y(u)) : cx.moveTo(X(t), Y(u)); on = true; } cx.stroke(); }
      const r = props(st.T, st.W, p);
      cx.setLineDash([4, 3]); cx.strokeStyle = ac; cx.lineWidth = 1.2;
      cx.beginPath(); cx.moveTo(X(r.T), Y(0)); cx.lineTo(X(r.T), Y(r.W)); cx.lineTo(X(T1), Y(r.W)); cx.moveTo(X(r.tdp), Y(r.W)); cx.lineTo(X(r.T), Y(r.W)); cx.stroke(); cx.setLineDash([]);
      cx.strokeStyle = '#2e8b3a'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(X(r.twb), Y(Ws(r.twb, p))); cx.lineTo(X(r.T), Y(r.W)); cx.stroke();
      cx.fillStyle = ac; cx.beginPath(); cx.arc(X(r.T), Y(r.W), 5, 0, 7); cx.fill();
      cx.fillStyle = '#d98a1f'; cx.beginPath(); cx.arc(X(r.tdp), Y(r.W), 4, 0, 7); cx.fill();
      cx.restore();
      const L = ['Tdb = ' + r.T.toFixed(1) + ' °C   Twb = ' + r.twb.toFixed(1), 'RH = ' + r.rh.toFixed(1) + ' %   Tdp = ' + r.tdp.toFixed(1), 'W = ' + r.W.toFixed(5) + ' kg/kg', 'h = ' + r.h.toFixed(1) + ' kJ/kg', 'v = ' + r.v.toFixed(3) + ' m³/kg'];
      const bw = 170, bh = 70; let tx = X(r.T) + 12, ty = Y(r.W) - bh - 12; if (tx + bw > w - MR) tx = X(r.T) - bw - 12; tx = Math.max(2, Math.min(tx, w - bw - 2)); if (ty < MT) ty = Y(r.W) + 12; ty = Math.max(2, Math.min(ty, h - bh - 2));
      cx.fillStyle = cd; cx.strokeStyle = ac; cx.lineWidth = 1.2; cx.beginPath(); cx.roundRect ? cx.roundRect(tx, ty, bw, bh, 6) : cx.rect(tx, ty, bw, bh); cx.fill(); cx.stroke();
      cx.fillStyle = fg; cx.textAlign = 'left'; cx.font = '700 10px system-ui, sans-serif'; L.forEach((s, i) => cx.fillText(s, tx + 8, ty + 16 + i * 13));
    }
    const setInputs = () => {
      q('[data-k="1"]').value = 't'; q('[data-v="1"]').value = st.T.toFixed(2);
      q('[data-k="2"]').value = 'w'; q('[data-v="2"]').value = st.W.toFixed(5); units();
    };
    function go(quiet) {
      const k1 = q('[data-k="1"]').value, k2 = q('[data-k="2"]').value, e = q('[data-err]'); e.textContent = '';
      if (k1 === k2) { if (!quiet) e.textContent = 'اختار خاصيتين مختلفتين.'; return; }
      const s = solve(k1, +q('[data-v="1"]').value, k2, +q('[data-v="2"]').value, P());
      if (!s) { if (!quiet) e.textContent = 'ماكو حالة هوا صحيحة بهالأرقام.'; return; }
      st = s; show(); draw();
    }
    function pick(ev) {
      const b = cv.getBoundingClientRect(), p = P();
      const T = Math.min(T1, Math.max(T0, iT(ev.clientX - b.left))); let u = Math.max(0, iW(ev.clientY - b.top)); u = Math.min(u, Ws(T, p));
      st = { T, W: u }; setInputs(); show(); draw();
    }
    let dn = false;
    cv.addEventListener('pointerdown', ev => { dn = true; cv.setPointerCapture && cv.setPointerCapture(ev.pointerId); pick(ev); });
    cv.addEventListener('pointermove', ev => { if (dn) pick(ev); });
    cv.addEventListener('pointerup', () => { dn = false; });
    cv.addEventListener('pointercancel', () => { dn = false; });
    q('[data-go]').addEventListener('click', () => go(false));
    qa('[data-k]').forEach(s => s.addEventListener('change', () => { const i = s.dataset.k; q(`[data-v="${i}"]`).value = PR.find(x => x[0] === s.value)[4]; units(); go(true); }));
    qa('[data-v], [data-p]').forEach(i => i.addEventListener('input', () => go(true)));
    qa('[data-v], [data-p]').forEach(i => i.addEventListener('keydown', ev => { if (ev.key === 'Enter') go(false); }));
    qa('[data-zoom]').forEach(b => b.addEventListener('click', () => { const f = +b.dataset.zoom; z = f ? Math.min(4, Math.max(1, z * f)) : 1; cv.style.width = z * 100 + '%'; draw(); }));

    // Example 1.22 stepper
    let exS = 0; const ex = q('[data-ex]');
    function drawEx() {
      const Wd = ex.clientWidth; if (!Wd) return; const dpr = devicePixelRatio || 1, Hh = Math.round(Wd * .78), p = 101.325; ex.width = Wd * dpr; ex.height = Hh * dpr; ex.style.height = Hh + 'px';
      const g = ex.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, Wd, Hh);
      const L = 34, Rr = 46, Tp = 10, B = 26, mw = .02, x = t => L + t / 40 * (Wd - L - Rr), y = u => Hh - B - u / mw * (Hh - Tp - B);
      const { fg, gr } = css(); const W0 = Wp(pws(8), p), S = props(28, W0, p), s = exS;
      g.font = '700 10px system-ui, sans-serif'; g.lineWidth = 1; g.strokeStyle = gr; g.fillStyle = fg;
      for (let t = 0; t <= 40; t += 5) { g.beginPath(); g.moveTo(x(t), y(0)); g.lineTo(x(t), y(mw)); g.stroke(); g.textAlign = 'center'; g.fillText(t, x(t), Hh - B + 13); }
      for (let u = 0; u <= mw + 1e-9; u += .002) { g.beginPath(); g.moveTo(x(0), y(u)); g.lineTo(x(40), y(u)); g.stroke(); g.textAlign = 'left'; g.fillText(u.toFixed(3), x(40) + 4, y(u) + 3); }
      g.textAlign = 'center'; g.fillText('Dry-bulb temperature (°C)', (x(0) + x(40)) / 2, Hh - 2);
      const line = (fn, a, b, col, lw, dash) => { g.strokeStyle = col; g.lineWidth = lw; g.setLineDash(dash || []); g.beginPath(); let on = 0; for (let t = a; t <= b + 1e-9; t += .5) { const u = fn(t); if (!(u >= 0 && u <= mw * 1.02 && u <= Ws(t, p) + 1e-6)) { on = 0; continue; } on ? g.lineTo(x(t), y(u)) : g.moveTo(x(t), y(u)); on = 1; } g.stroke(); g.setLineDash([]); };
      g.save(); g.beginPath(); g.rect(x(0), y(mw), x(40) - x(0), y(0) - y(mw)); g.clip();
      for (let tw = 0; tw <= 30; tw += 2) line(t => t < tw ? NaN : Wtw(t, tw, p), tw, 40, 'rgba(46,139,58,.35)', .7);
      for (let hh = 5; hh <= 95; hh += 5) line(t => (hh - 1.006 * t) / (2501 + 1.86 * t), 0, 40, 'rgba(154,59,31,.35)', .7);
      for (let r = 10; r <= 90; r += 10) line(t => { const pv = r / 100 * pws(t); return pv < p ? Wp(pv, p) : NaN; }, 0, 40, 'rgba(42,127,196,.55)', .8);
      line(t => Ws(t, p), 0, 40, fg, 2.4);
      if (s >= 1) { g.strokeStyle = '#e11d48'; g.lineWidth = 1.8; g.setLineDash([5, 3]); g.beginPath(); g.moveTo(x(28), y(0)); g.lineTo(x(28), y(mw)); g.stroke(); g.setLineDash([]); }
      if (s >= 2) line(() => W0, 8, 28, '#d98a1f', 2.6);
      if (s >= 3) line(() => W0, 28, 40, '#e11d48', 1.8, [5, 3]);
      if (s >= 4) line(t => { const pv = S.rh / 100 * pws(t); return pv < p ? Wp(pv, p) : NaN; }, 0, 40, '#1d6fd1', 3);
      if (s >= 5) line(t => Wtw(t, S.twb, p), S.twb, 36, '#1f9d2e', 3);
      if (s >= 6) line(t => (S.h - 1.006 * t) / (2501 + 1.86 * t), 0, 40, '#9a3b1f', 3);
      if (s >= 7) line(t => (S.v * p / (0.287042 * (t + K)) - 1) / 1.607858, 0, 40, '#7c3aed', 3);
      g.restore();
      const dot = (t, u, col) => { g.fillStyle = col; g.beginPath(); g.arc(x(t), y(u), 5, 0, 7); g.fill(); };
      g.textAlign = 'left'; g.font = '800 11px system-ui, sans-serif';
      if (s >= 1) { g.fillStyle = '#e11d48'; g.fillText('28 °C', x(28) + 4, y(0) - 6); }
      if (s >= 2) { dot(8, Ws(8, p), '#d98a1f'); g.fillStyle = '#d98a1f'; g.fillText('Tdp 8 °C', x(8) + 7, y(Ws(8, p)) - 8); dot(28, W0, '#e11d48'); }
      if (s >= 3) { g.fillStyle = '#e11d48'; g.fillText('W ≈ ' + W0.toFixed(4), x(29), y(W0) - 8); }
      if (s >= 4) { g.fillStyle = '#1d6fd1'; g.fillText('RH ≈ ' + S.rh.toFixed(0) + '%', x(30), y(W0) + 20); }
      if (s >= 5) { dot(S.twb, Ws(S.twb, p), '#1f9d2e'); g.fillStyle = '#1f9d2e'; g.textAlign = 'right'; g.fillText('Twb ≈ ' + S.twb.toFixed(0) + ' °C', x(S.twb) - 8, y(Ws(S.twb, p)) - 4); }
      q('[data-steptext]').innerHTML = EXT[s];
      q('[data-stepn]').textContent = s + ' / 7';
    }
    qa('[data-step]').forEach(b => b.addEventListener('click', () => { exS = Math.min(7, Math.max(0, exS + +b.dataset.step)); drawEx(); E.bidi && E.bidi(q('[data-steptext]')); }));
    (function exTable() {
      const p = 101.325, W = Wp(pws(8), p), r = props(28, W, p), m = 2 / W;
      const rows = [['Dry-bulb temperature', '28 °C (given)', '28.0 °C'], ['Dew point', '8 °C (given)', '8.0 °C'], ['Absolute humidity W', '0.007 kg/kg', r.W.toFixed(5) + ' kg/kg'], ['Relative humidity', '30 %', r.rh.toFixed(1) + ' %'], ['Wet-bulb temperature', '16.5 °C', r.twb.toFixed(1) + ' °C'], ['Specific enthalpy', '45.7 kJ/kg', r.h.toFixed(1) + ' kJ/kg'], ['Humid volume', '0.86 m³/kg', r.v.toFixed(3) + ' m³/kg'], ['Dry air with 2 kg water', '285.7 kg', m.toFixed(1) + ' kg'], ['Volume of that air', '245.7 m³', (m * r.v).toFixed(1) + ' m³']];
      q('[data-extbl]').innerHTML = rows.map(a => `<tr><td class="ltr">${a[0]}</td><td class="ltr">${a[1]}</td><td class="ltr"><b>${a[2]}</b></td></tr>`).join('');
    })();
    q('[data-exopen]').addEventListener('click', () => { st = { T: 28, W: Wp(pws(8), 101.325) }; setInputs(); show(); draw(); q('#psy-calc') ? q('#psy-calc').scrollIntoView({ behavior: 'smooth' }) : document.getElementById('psy-calc').scrollIntoView({ behavior: 'smooth' }); });

    // quiz
    let Q = [], qi = 0, qs = 0, qm = 0, qd = false;
    const box = q('[data-qbox]');
    function renderQ() {
      q('[data-qbar]').style.width = (qi / Q.length * 100) + '%';
      if (qi >= Q.length) {
        const m = qs >= 7 ? 'ممتاز، تقرا المخطط مثل مهندس!' : qs >= 5 ? 'زين. راجع خطوات مثال 1.22 وجرب مرة ثانية.' : 'كمّل تدريب: أعد خطوات مثال 1.22 على المخطط.';
        box.innerHTML = `<div class="qcard"><b>النتيجة: <span class="ltr">${qs} / ${Q.length}</span></b><p>${m}</p></div>`; return;
      }
      const it = Q[qi]; qd = false;
      box.innerHTML = `<div class="qcard"><small class="qar">سؤال ${qi + 1} من ${Q.length} · الدرجة ${qs}</small><div class="qtext">${it.q}</div>` +
        (qm === 0 ? `<div class="choices">${it.opts.map((o, i) => `<button class="choice" type="button" data-pick="${i}">${o} ${it.unit}</button>`).join('')}</div>`
          : `<div class="blankin"><input data-qa type="number" step="any" placeholder="Your answer (${it.unit})"><button class="btn" type="button" data-chk>تحقق</button></div>`) +
        `<div data-fb></div></div>`;
      box.querySelectorAll('[data-pick]').forEach(b => b.addEventListener('click', () => {
        if (qd) return; const i = +b.dataset.pick;
        box.querySelectorAll('[data-pick]').forEach((c, j) => { if (it.opts[j] === it.ans) c.classList.add('right'); else if (j === i) c.classList.add('wrong'); });
        end(it.opts[i] === it.ans);
      }));
      const chk = box.querySelector('[data-chk]');
      if (chk) {
        const fire = () => { if (qd) return; const v = parseFloat(box.querySelector('[data-qa]').value); if (isNaN(v)) return; end(it.unit === '°C' ? Math.abs(v - it.val) <= .8 : Math.abs(v - it.val) <= .04 * Math.abs(it.val)); };
        chk.addEventListener('click', fire); box.querySelector('[data-qa]').addEventListener('keydown', ev => { if (ev.key === 'Enter') fire(); });
      }
    }
    function end(ok) {
      qd = true; const it = Q[qi], r = it.r; if (ok) qs++;
      const fb = box.querySelector('[data-fb]');
      fb.innerHTML = `<div class="feedback ${ok ? 'ok' : 'no'}"><b>${ok ? 'صح ✓' : 'مو بالضبط ✗'}</b> الجواب: <b class="ltr">${it.ans} ${it.unit}</b><br>${HOW[it.t]}<br><small class="ltr">Tdb ${it.T} °C · RH ${r.rh.toFixed(1)} % · W ${r.W.toFixed(5)} · Twb ${r.twb.toFixed(1)} °C · Tdp ${r.tdp.toFixed(1)} °C · h ${r.h.toFixed(1)} kJ/kg · v ${r.v.toFixed(3)} m³/kg</small></div>
<div class="row psy-steps"><button class="btn small ghost" type="button" data-show>شوفها على المخطط ↑</button><button class="btn small" type="button" data-next>${qi + 1 >= Q.length ? 'النتيجة' : 'التالي ←'}</button></div>`;
      fb.querySelector('[data-show]').addEventListener('click', () => { st = { T: it.T, W: it.W }; setInputs(); show(); draw(); document.getElementById('psy-calc').scrollIntoView({ behavior: 'smooth' }); });
      fb.querySelector('[data-next]').addEventListener('click', () => { qi++; renderQ(); });
    }
    function newQuiz() { Q = []; while (Q.length < 8) Q.push(genQ()); qi = 0; qs = 0; qd = false; renderQ(); }
    function setMode(m) { qm = m; qa('[data-mode]').forEach(b => b.classList.toggle('ghost', +b.dataset.mode !== m)); newQuiz(); }
    qa('[data-mode]').forEach(b => b.addEventListener('click', () => setMode(+b.dataset.mode)));
    q('[data-new]').addEventListener('click', newQuiz);

    live = { root, draw, drawEx };
    show(); requestAnimationFrame(() => { draw(); drawEx(); }); setMode(0);
  });
})();
