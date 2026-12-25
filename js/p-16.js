// 1.5.3 Bioprocesses + 1.6 Psychrometric chart (the "theory" sections that show up as blanks/MCQ in every final)
(function () {
  const R = String.raw, E = window.EB;

  E.page({
    id: 's16', group: 'ARC III', title: '1.5.3 – 1.6 العمليات الحيوية والرطوبة', scope: 'mid', prio: 'hot',
    render: () => R`
<h1>1.5.3 العمليات الحيوية + 1.6 مخطط الرطوبة + 1.7 الخلاصة والواجبات</h1>
<p>هذا القسم <b>مسائله قليلة</b>، بس <b>جمله تجي فراغات و MCQ بكل فاينل</b> (2023 و 2024 و 2025). فاحفظ الكلمات المفتاحية بالإنكليزي مثل ما هي.</p>

<h2>1.5.3 Energy Balance for Bioprocesses</h2>
<div class="cards">
${[
  ['ليش مو كثيفة الطاقة؟', 'Bioprocesses are <b>not particularly energy intensive</b>: fermentation و enzyme reactors تشتغل قريب من <b>ambient</b> temperature و pressure.'],
  ['ليش نقلل الطاقة بالـ downstream؟', 'Energy input for downstream processing is minimized <b>to avoid damaging heat-labile products</b> (منتجات تتلف بالحرارة).'],
  ['ليش الحرارة مهمة رغم هذا؟', 'Biological catalysts are <b>very sensitive to heat and changes in temperature</b>.'],
  ['شنو يصير إذا ما شلنا الحرارة؟', 'In large-scale processes, heat released during biochemical reactions can cause <b>cell death of enzymes</b>.'],
  ['شنو فايدة energy accounting؟', 'The <b>law of conservation of energy</b> → energy accounting system to determine the <b>amount of steam or cooling water</b> required to maintain <b>optimum process temperature</b>.']
].map(c => `<div class="card"><b>${c[0]}</b><p class="en" dir="ltr" style="margin:4px 0 0">${c[1]}</p></div>`).join('')}
</div>
<p>والمسألة الوحيدة بهالقسم هي <a href="#/s15">مثال 1.21 (تبريد الدهن)</a> = Final 2024 Q2.</p>

<h2>1.6 Psychrometric Chart — التعاريف (هذني يجن فراغات)</h2>
<p>المخطط يربط بين خواص الهوا الرطب. <b>إذا تعرف أي خاصيتين، تطلع الباقي</b>: تلگى نقطة التقاطع، وتمشي على الخطوط للخواص الثانية.</p>
${E.table(['الخاصية', 'التعريف (بالإنكليزي مثل الكتاب)', 'بالعربي'], [
  ['<b>Dry-bulb temperature</b>', 'Temperature of an air sample as determined by an <b>ordinary thermometer</b>, the bulb being dry. The <b>horizontal axis</b> of the chart. SI: °C, other unit °F.', 'حرارة الهوا بالمحرار العادي'],
  ['<b>Wet-bulb temperature</b>', 'Temperature after the air passes through a <b>constant-pressure, ideal, adiabatic saturation</b> process. In practice: a thermometer whose bulb is covered with a <b>wet sock evaporating into a rapid stream</b> of the air. Equals dry-bulb when the air is <b>saturated with water</b>.', 'محرار بقماشة مبللة'],
  ['<b>Dew point</b>', 'Temperature at which moist air at the same pressure would reach <b>water vapor saturation</b>; vapor begins to <b>condense into liquid water (fog)</b>.', 'حرارة الندى (يبدي التكثف)'],
  ['<b>Relative humidity</b>', 'Ratio of the <b>mole fraction of water vapor</b> to the mole fraction of saturated moist air at the <b>same temperature and pressure</b>. Dimensionless, usually %.', 'الرطوبة النسبية'],
  ['<b>Humidity ratio</b>', 'Also called <b>moisture content, mixing ratio, or specific humidity</b>: mass of water vapor per unit mass of <b>dry air</b>. For a given dry-bulb temperature there is a particular humidity ratio at <b>100% RH</b>. <b>Dimensionless</b>, sometimes in <b>grams of water per kg of dry air</b>.', 'kg ماي / kg هوا جاف'],
  ['<b>Specific enthalpy</b>', 'Also called <b>heat content per unit mass</b>: the sum of the internal (heat) energy of the moist air, including the heat of the <b>air and water vapor</b> within. In the approximation of ideal gases, lines of constant enthalpy are <b>parallel to lines of constant wet-bulb</b> temperature.', 'kJ/kg هوا جاف'],
  ['<b>Specific volume</b>', 'Also called <b>inverse density</b>: volume per unit <b>mass</b> of the air sample. SI: <b>m³ per kg</b> of air; other unit: <b>ft³ per pound</b> of dry air.', 'm³/kg هوا جاف']
])}
<div class="box info"><strong>📈 جرّب المخطط بنفسك</strong> بصفحة <a href="#/psy"><b>المخطط السايكرومتري التفاعلي</b></a>: حاسبة تطلع كل الخواص من أي خاصيتين، ومثال 1.22 خطوة بخطوة على المخطط، واستخدامات الغاز المثالي بالرطوبة، واختبار (من إعداد زميلنا محسن عباس).</div>
<div class="box tip"><strong>🧠 حيلة الحفظ</strong> <b>Wet = Dry</b> فقط إذا الهوا <b>saturated (100% RH)</b>. و <b>humidity ratio</b> إله 3 أسماء ثانية: <b>moisture content، mixing ratio، specific humidity</b>.</div>

<h2>أمثلة الكتاب</h2>
${E.ex({
  id: 'e1-22', scope: 'mid', title: 'Example 1.22 Psychrometric Chart', src: 'الكتاب ص 52',
  statement: 'Humid air at 28°C has a dew point of 8°C. Using the psychrometric chart provided, determine the following: relative humidity, absolute humidity, wet-bulb temperature, dry-bulb temperature, humid volume, specific enthalpy, mass of air that contains 2 kg of water, and volume occupied by air that contains 2 kg of water.',
  given: [['T (dry-bulb)', '28°C', ''], ['Dew point', '8°C', '']],
  find: 'RH, humidity, T_wb, humid volume, h, mass and volume of air holding 2 kg water',
  steps: [
    [R`\text{Point: dry-bulb } 28^\circ\text{C} \cap \text{dew point } 8^\circ\text{C} \Rightarrow RH = 30\%,\ \ H = 0.007\ \tfrac{\text{kg water}}{\text{kg dry air}}`, 'نقطة التقاطع على المخطط، ومنها نمشي يمين للرطوبة.'],
    [R`T_{wb} = 16.5^\circ\text{C},\quad \hat V = 0.86\ \tfrac{\text{m}^3}{\text{kg dry air}},\quad \hat h = 46 - 0.3 = 45.7\ \tfrac{\text{kJ}}{\text{kg}}`, 'نتبع خط الإنثالبي الثابت للـ wet-bulb.'],
    [R`m_{air} = \frac{2\ \text{kg water}}{0.007} = 285.7\ \text{kg dry air}`, ''],
    [R`V = 0.86 \times 285.7 = 245.7\ \text{m}^3`, '']
  ],
  answer: R`\[RH = 30\%,\ H = 0.007,\ T_{wb} = 16.5^\circ\text{C},\ \hat V = 0.86,\ \hat h = 45.7,\ 285.7\ \text{kg},\ 245.7\ \text{m}^3\]`,
  trap: 'humidity ratio بالـ kg ماي لكل kg <b>هوا جاف</b>: فالكتلة الهوا = كتلة الماي ÷ H.'
})}

${E.ex({
  id: 'e1-24', scope: 'mid', title: 'Example 1.24 Molar flow of humid air (ideal gas + RH)', src: 'الكتاب ص 56–57 (نص السؤال ناقص بالملزمة، مكتوب من الحل)',
  statement: 'Humid air at 25°C and 3 bar with a relative humidity of 80% enters a process at 0.8 m³/h. Calculate the molar flow rates of water, dry air, and oxygen entering the process. (Vapor pressure of water at 25°C = 0.03 bar.)',
  given: [['T', '25°C', '298 K'], ['P', '3 bar', ''], ['RH', '80%', '0.8'], ['V̇', '0.8 m³/h', ''], ['p*', '0.03 bar', '']],
  find: 'ṅ water, ṅ dry air, ṅ O₂',
  steps: [
    [R`RH = \frac{p_{H_2O}}{p^*_{H_2O}} \Rightarrow p_{H_2O} = 0.8 \times 0.03 = 0.024\ \text{bar}`, 'تعريف الرطوبة النسبية.'],
    [R`y_{H_2O} = \frac{p_{H_2O}}{P} = \frac{0.024}{3} = 0.008,\quad y_{air} = 0.992`, 'الضغط الجزئي = الكسر المولي × الضغط الكلي.'],
    [R`\dot n = \frac{P\dot V}{RT} = \frac{3 \times 0.8}{8.314\times10^{-5} \times 298} = 96.87\ \text{mol/h}`, 'قانون الغاز المثالي.'],
    [R`\dot n_{water} = 0.008 \times 96.87 = 0.78,\quad \dot n_{dry\,air} = 96.1,\quad \dot n_{O_2} = 0.21 \times 96.1 = 20.2\ \text{mol/h}`, 'الأوكسجين 21% من الهوا الجاف.']
  ],
  answer: R`\[\dot n_{H_2O} \approx 0.78,\quad \dot n_{dry\ air} \approx 96.1,\quad \dot n_{O_2} \approx 20.2\ \text{mol/h}\]`,
  trap: 'R بوحدة m³·bar/(mol·K) = 8.314×10⁻⁵ حتى تمشي ويا bar و m³.',
  note: 'الملزمة مقربة الضغط الجزئي لـ 0.025 bar (الصحيح 0.8 × 0.03 = 0.024)، بس الكسر المولي نفسه 0.008 بالحالتين. وما مكتوب بالملزمة نص السؤال (ولا مثال 1.23)، بس الحل.'
})}

${E.ex({
  id: 'e1-25', scope: 'mid', title: 'Example 1.25 Relative and Absolute Humidity', src: 'الكتاب ص 57',
  statement: 'The dry-bulb temperature is measured as 20°C and the wet-bulb temperature as 15°C. If the total pressure is 1 atm, what are the relative humidity and the absolute humidity? Use the humidity chart.',
  given: [['T dry-bulb', '20°C', ''], ['T wet-bulb', '15°C', ''], ['P', '1 atm', '']],
  find: 'RH and absolute humidity',
  steps: [[R`\text{Chart: } 20^\circ\text{C (dry)} \cap 15^\circ\text{C (wet)} \Rightarrow RH = 59\%,\ H = 0.0087\ \tfrac{\text{kg water}}{\text{kg dry air}}`, 'خاصيتين معلومتين ← نقطة واحدة على المخطط.']],
  answer: R`\[RH = 59\%,\qquad H = 0.0087\ \text{kg water/kg dry air}\]`
})}

<h2 id="t-sum17">1.7 Summary — خطوات حل أي موازنة طاقة (الكتاب ص 58)</h2>
<p>هاي آخر صفحة بالمادة. القانون للنظام المغلق: <span class="ltr">\(Q - W = \Delta U + \Delta KE + \Delta PE\)</span>. والخطوات التسع ممكن تجي سؤال كلامي ("list the procedure…")، وهي نفسها الهيكل اللي تمشي عليه بكل مسألة:</p>
<ol class="en" dir="ltr">
<li>Draw and completely label a <b>process flowchart</b>.</li>
<li>Perform all <b>material balance</b> calculations.</li>
<li>Write the appropriate form of the energy balance equation and <b>remove any negligible terms</b>.</li>
<li>Choose a <b>reference state</b> (phase, T, P) for each species. If using enthalpy tables, use the tables' reference state; if no tables, choose one inlet or outlet condition as the reference.</li>
<li>Construct an <b>inlet–outlet enthalpy table</b>.</li>
<li>Calculate all required values of \(\hat U_i\) or \(\hat H_i\) and insert them into the table.</li>
<li>Calculate \(\Delta U\) or \(\Delta H\) (\(\Delta H = \sum_{out} m_i\hat h_i - \sum_{in} m_i\hat h_i\)).</li>
<li>Calculate any other terms (W, ΔE<sub>k</sub>, ΔE<sub>p</sub>).</li>
<li><b>Solve</b> for the unknown quantity.</li>
</ol>

<h2>Homework Problems 1.1 – 1.5 (ص 58، أجوبتها مكتوبة بالكتاب)</h2>
<div class="box tip"><strong>ليش مهمة؟</strong> هاي آخر شي داخل بحدود المادة، وكل وحدة منها نسخة من مثال حليته: 1.1 = مثال 1.18، و 1.2 و 1.5 = مثال 1.19 (مبادل + بخار)، و 1.3 و 1.4 = صمام خنق. الجواب النهائي مكتوب بالكتاب بين قوسين، فتكدر تتأكد من حلك.</div>
${E.ex({
  id: 'hw1-1', scope: 'mid', title: 'Homework 1.1 Heating and vaporizing methanol', src: 'الكتاب ص 58 · جواب الكتاب 744 kJ/s',
  statement: 'Liquid methanol at 25°C is heated and vaporized for use in a chemical reaction. How much heat is required to heat and vaporize 10 mol/s of methanol to 600°C. (744 kJ/s)',
  given: [['ṅ', '10 mol/s', ''], ['T', '25°C (l) → 600°C (g)', ''], [R`\(\Delta\hat H_v\)`, '35.27 kJ/mol at 64.7°C', 'من الجدول'], ['Cp (l)', '75.86 + 16.83×10⁻²T', 'J/mol·°C'], ['Cp (g)', '42.93 + 8.301×10⁻²T − 1.87×10⁻⁵T² − 8.03×10⁻⁹T³', 'J/mol·°C']],
  find: 'Q (kJ/s)',
  assume: [[R`W_s = 0,\ \Delta KE = \Delta PE = 0`, 'مسخن.'], ['\\text{path}', 'سائل لحد نقطة الغليان ← تبخر ← غاز لحد 600 (نفس مسار مثال 1.18).']],
  steps: [
    [R`\Delta\hat h_1 = \int_{25}^{64.7}(75.86 + 0.1683T)\,dT = 75.86(39.7) + \tfrac{0.1683}{2}(64.7^2 - 25^2) = 3311\ \text{J/mol}`, 'تسخين السائل لحد 64.7°C.'],
    [R`\Delta\hat h_2 = \Delta\hat H_v = 35\,270\ \text{J/mol}`, 'التبخر عند نقطة الغليان.'],
    [R`\Delta\hat h_3 = \int_{64.7}^{600}C_{p,g}\,dT = 22\,980 + 14\,768 - 1345 - 260 = 36\,144\ \text{J/mol}`, 'الحدود الأربعة: a·ΔT، b/2·Δ(T²)، c/3·Δ(T³)، d/4·Δ(T⁴).'],
    [R`Q = \dot n\sum\Delta\hat h = 10(3311 + 35\,270 + 36\,144) = 7.47\times10^{5}\ \text{J/s} = 747\ \text{kJ/s}`, '']
  ],
  answer: R`\[Q \approx 747\ \text{kJ/s}\quad(\text{book: }744\ \text{kJ/s})\]`,
  check: 'الفرق الصغير (0.4%) من نسخة جدول C<sub>p</sub>. التبخر لحاله ياخذ ~47% من الحرارة ✓.',
  trap: 'لا تنسى مرحلة التبخر بالنص، ولا تستعمل C<sub>p</sub> السائل فوق 64.7°C.'
})}
${E.ex({
  id: 'hw1-2', scope: 'mid', title: 'Homework 1.2 Propane heated by condensing steam', src: 'الكتاب ص 58–59 · جواب الكتاب 0.86، 133.5°C',
  statement: 'Propane gas at 40°C and 250 kPa enters an adiabatic heat exchanger and exits the heat exchanger at 240°C. The flow rate of propane is 100 mol/min. The saturated steam with a flow rate of 6 kg/min at 5 bar (absolute) enters the heat exchanger. The discharge wet steam (contains vapor and liquid) is at 3 bar. Calculate the exit steam quality and temperature. (0.86, 133.5°C)',
  diagram: E.dev({ kind: 'hx', name: 'HX', ins: [['propane 100 mol/min', '40°C']], outs: [['propane', '240°C']], cold: { in: ['sat. steam 6 kg/min, 5 bar'], out: ['wet steam 3 bar'] } }),
  given: [['ṅ propane', '100 mol/min', ''], ['T', '40 → 240°C', ''], ['Cp propane (g)', '68.032 + 22.59×10⁻²T − 13.11×10⁻⁵T² + 31.71×10⁻⁹T³', 'J/mol·°C'], ['ṁ steam', '6 kg/min', ''], ['Steam in', 'sat. 5 bar', 'h_g = 2747.5'], ['Steam out', 'wet, 3 bar', 'h_f = 561.4, h_fg = 2163.2']],
  find: 'x and T of exit steam',
  assume: [['Q = 0', 'adiabatic: اللي يخسره البخار ياخذه البروبان.'], [R`W_s = 0,\ \Delta KE = \Delta PE = 0`, '']],
  steps: [
    [R`\Delta\hat h_{C_3H_8} = \int_{40}^{240}C_p\,dT = 13\,606 + 6325 - 601 + 26 = 19\,357\ \text{J/mol}`, 'التكامل بالـ °C.'],
    [R`\dot Q_{gain} = 100 \times 19\,357 = 1.936\times10^{6}\ \text{J/min} = 1936\ \text{kJ/min}`, ''],
    [R`h_{out} = h_g(5\ \text{bar}) - \frac{1936}{6} = 2747.5 - 322.6 = 2424.9\ \text{kJ/kg}`, 'Table 8 سطر 0.50 MN/m².'],
    [R`x = \frac{h - h_f}{h_{fg}} = \frac{2424.9 - 561.4}{2163.2} = 0.861`, 'Table 8 سطر 0.30 MN/m².'],
    [R`T = T_{sat}(3\ \text{bar}) = 133.5^\circ\text{C}`, 'البخار رطب ← حرارته = حرارة التشبع.']
  ],
  answer: R`\[x \approx 0.86,\qquad T = 133.5^\circ\text{C}\]`,
  check: 'نفس جواب الكتاب بالضبط ✓.',
  trap: 'الـ 250 kPa للبروبان ما تحتاجها (بس تأكد إنه غاز). والحرارة الطالعة = T<sub>sat</sub> لأن البخار رطب.'
})}
${E.ex({
  id: 'hw1-3', scope: 'mid', title: 'Homework 1.3 Throttling wet steam to 1 bar', src: 'الكتاب ص 59 · جواب الكتاب 132.25°C',
  statement: 'Wet steam at 20 bar with 97% quality is passed through a throttling valve and expands to 1 bar pressure. Calculate the temperature of the steam that departs from the adiabatic expansion valve. (132.25°C)',
  given: [['P₁', '20 bar', '2.0 MN/m²'], ['x₁', '0.97', ''], ['P₂', '1 bar', '0.1 MN/m²']],
  find: 'T₂',
  assume: [[R`h_1 = h_2`, 'صمام خنق: Q = 0، W = 0 ← الإنثالبي ثابت.']],
  steps: [
    [R`h_1 = h_f + x\,h_{fg} = 908.6 + 0.97(1888.6) = 2740.5\ \text{kJ/kg}`, 'Table 8 سطر 2.0 MN/m².'],
    [R`h_2 = 2740.5 > h_g(1\ \text{bar}) = 2675.4 \Rightarrow \text{superheated}`, 'أكبر من h<sub>g</sub> ← محمص.'],
    [R`\text{Table 9, 0.1 MN/m}^2:\ 125^\circ\text{C} \to 2726,\ \ 150^\circ\text{C} \to 2776`, 'h بين السطرين.'],
    [R`T_2 = 125 + 25\,\frac{2740.5 - 2726}{2776 - 2726} = 132.25^\circ\text{C}`, 'استيفاء.']
  ],
  answer: R`\[T_2 \approx 132.25^\circ\text{C}\ (\text{superheated})\]`,
  check: 'طابق جواب الكتاب بالضبط ✓. الخنق لضغط واطي حول البخار الرطب لمحمص.',
  trap: 'لا تفترض إنه يبقى رطب: قارن ويا h<sub>g</sub> عند الضغط الجديد.'
})}
${E.ex({
  id: 'hw1-4', scope: 'mid', title: 'Homework 1.4 Throttling wet steam to 10 bar', src: 'الكتاب ص 59 · جواب الكتاب 179.9°C، 0.982',
  statement: 'Hundred kilograms per hour of wet steam at 20 bar with 97% quality is passed through a throttling valve and expands to 10 bar pressure. Calculate the temperature of the steam that departs from the adiabatic expansion valve and the quality of steam. (179.9°C, 0.982)',
  given: [['ṁ', '100 kg/h', 'ما نحتاجه'], ['P₁, x₁', '20 bar, 0.97', 'h₁ = 2740.5'], ['P₂', '10 bar', '1.0 MN/m²']],
  find: 'T₂, x₂',
  assume: [[R`h_1 = h_2`, 'صمام خنق.']],
  steps: [
    [R`h_2 = 2740.5 < h_g(10\ \text{bar}) = 2776.2 \Rightarrow \text{still wet}`, 'Table 8 سطر 1.0 MN/m².'],
    [R`x_2 = \frac{2740.5 - 762.6}{2013.6} = 0.982`, ''],
    [R`T_2 = T_{sat}(10\ \text{bar}) = 179.9^\circ\text{C}`, 'رطب ← T = T<sub>sat</sub>.']
  ],
  answer: R`\[T_2 = 179.9^\circ\text{C},\qquad x_2 \approx 0.982\]`,
  check: 'الجودة زادت شوية (0.97 → 0.982) ✓.',
  trap: 'الـ 100 kg/h ما تأثر على الجواب (كل شي specific). نفس البخار بـ 1.3 طلع محمص، وهنا بقى رطب لأن الضغط النهائي أعلى.'
})}
${E.ex({
  id: 'hw1-5', scope: 'mid', title: 'Homework 1.5 Methanol heated by condensing steam', src: 'الكتاب ص 58–59 · جواب الكتاب 2.57 kg/s',
  statement: 'Methanol is heated by condensing steam in a concentric double pipe heat exchanger. Methanol flowing through the inner pipe at 64.0 kg/s enters at 20°C and exits at 60°C. Steam enters the outer pipe at 350°C and 80 bar (absolute) and leaves the heat exchanger as saturated water at 1.0 bar. Assume that the outer pipe is well insulated and no heat is lost to the surroundings. Determine the mass flow rate of the steam. (2.57 kg/s)',
  diagram: E.dev({ kind: 'hx', name: 'Double pipe', ins: [['methanol 64 kg/s', '20°C']], outs: [['methanol', '60°C']], cold: { in: ['steam 80 bar, 350°C'], out: ['sat. water 1 bar'] } }),
  given: [['ṁ methanol', '64.0 kg/s', 'ṅ = 64 000/32.04 = 1997.5 mol/s'], ['T', '20 → 60°C (liquid)', ''], ['Cp (l)', '75.86 + 16.83×10⁻²T', 'J/mol·°C'], ['Steam in', '80 bar, 350°C', 'Table 9: h = 2990'], ['Steam out', 'sat. water 1 bar', 'h_f = 417.5']],
  find: 'ṁ steam',
  assume: [['Q = 0', 'well insulated.'], [R`W_s = 0,\ \Delta KE = \Delta PE = 0`, '']],
  steps: [
    [R`\Delta\hat h_{MeOH} = 75.86(40) + \tfrac{0.1683}{2}(60^2 - 20^2) = 3034 + 269 = 3304\ \text{J/mol}`, 'سائل كله (60°C أقل من نقطة الغليان 64.7).'],
    [R`\dot Q = 1997.5 \times 3304 = 6.60\times10^{6}\ \text{W} = 6599\ \text{kW}`, 'kg/s → mol/s بالوزن الجزيئي.'],
    [R`\Delta h_s = 417.5 - 2990 = -2572.5\ \text{kJ/kg}`, 'Table 9 (8 MN/m², 350°C) و Table 8 (0.1 MN/m²).'],
    [R`\dot m_s = \frac{6599}{2572.5} = 2.57\ \text{kg/s}`, '']
  ],
  answer: R`\[\dot m_s \approx 2.57\ \text{kg/s}\]`,
  check: 'طابق جواب الكتاب ✓.',
  trap: 'C<sub>p</sub> بالمول، والتدفق بالـ kg: حول بالوزن الجزيئي 32.04. والبخار يطلع <b>سائل مشبع</b> ← h<sub>f</sub> مو h<sub>g</sub>.'
})}

<h2 id="t-ans">أجوبة كلاميات الفاينلات (من هالقسم)</h2>
${E.table(['الامتحان', 'السؤال', 'الجواب'], [
  ['Final 2023 MCQ 5', 'Wet-bulb temperature is determined by', '<b>b</b>: wet sock evaporating into a rapid stream (و a هو التعريف النظري، الاثنين بالكتاب)'],
  ['Final 2023 MCQ 6', 'Wet-bulb = dry-bulb when', '<b>a</b>: air saturated with water (نفس معنى c: 100% RH)'],
  ['Final 2023 MCQ 7', 'Humidity ratio is also known as', '<b>d</b>: mixing ratio'],
  ['Final 2023 MCQ 7′', 'Heat not removed in large bioprocesses', '<b>a</b>: cell death of enzymes'],
  ['Final 2023 MCQ 8', 'Why energy input minimized downstream', '<b>b</b>: prevent damage to heat-labile products'],
  ['Final 2023 MCQ 9', 'Why energy accounting is important', '<b>a</b>: (الكتاب: steam/cooling water to maintain optimum process temperature)'],
  ['Final 2024 Q5', 'الفراغات 1–10', '1 overheating · 2 conservation of energy · 3 temperature · 4 mixing ratio (moisture content), dry · 5 water vapor saturation, liquid water (fog) · 6 inverse, mass · 7 adiabatic · 8 driving, out of · 9 enters, absorbed · 10 water vapor, temperature'],
  ['Final 2025 Q4', 'الفراغات 1–6', '1 cubic meters, cubic feet · 2 temperature, higher, lower · 3 overheating (cell death) · 4 conservation of energy · 5 inverse, mass · 6 driving, out of']
])}
`
  });
})();
