(function () {
  const R = String.raw, E = window.EB;
  E.page({
    id: 'home', group: 'البداية', title: 'الرئيسية', scope: 'quiz',
    render: () => R`
<section class="arc-hero sci-hero home-hero" style="--arc:#2457d6;--u-c:#2457d6"><figure class="sci-fig">${E.figure(1)}</figure>
<div class="arc-in"><span class="arc-k">CHAPTER 1 · FINAL</span><h1>موازنة الطاقة<small>Energy Balance · Chapter 1 (to p. 58)</small></h1>
<div class="math">\[Q - W_s = \Delta\dot H + \Delta KE + \Delta PE\]</div>
<p>دليل دراسي للفصل الأول كامل: شرح عربي، وكل أمثلة الكتاب محلولة خطوة خطوة، وأسئلة السنين، وبنك أسئلة تفاعلي. المادة مقسمة لـ <b>3 وحدات</b>، وقبل كل موضوع استراتيجية: الهدف، وشلون تعرفه بالسؤال، والخطوات، والفخاخ.</p>
<div class="row" style="gap:8px"><a class="btn" href="#/arc1" style="text-decoration:none">ابدأ الوحدة 1 ←</a><a class="btn ghost" href="#/plan3" style="text-decoration:none">خطة الثلاث أيام</a><a class="btn ghost" href="#/final" style="text-decoration:none">خطة الفاينل</a></div></div></section>

<div class="arcs">
${(E.ARCS || []).map(a => { const pr = E.arcProgress ? E.arcProgress(a.n) : { d: 0, t: 0 }; return `<a class="arccard" href="#/arc${a.n}" style="--arc:${a.color}"><span class="arc-k">UNIT ${a.key}</span><b>${a.name}</b><small class="ltr en-sub">${a.en}</small><small>${a.sub}</small><span class="arc-bar"><i style="width:${pr.t ? pr.d / pr.t * 100 : 0}%"></i></span><small>${a.missions.length} مواضيع · ${pr.d}/${pr.t} أمثلة</small></a>`; }).join('')}
</div>
<div class="card"><div id="homeProgress"></div></div>

<h2>أي معادلة؟ وأي فرضيات؟ (مخطط القرار)</h2>
<div class="flow">
  <div class="q">س1: المادة تعبر حدود النظام؟</div>
  <div class="opts">
    <div class="opt"><b>لا → نظام مغلق</b> (سلندر، وعاء مسدود، طيارة)
      <div class="math">\[Q - W = \Delta U + \Delta KE + \Delta PE\]</div>
      غاز مثالي + isothermal؟ → \(W = nRT\ln\frac{P_1}{P_2}\) و ΔU = 0</div>
    <div class="opt"><b>نعم → نظام مفتوح</b>
      <div class="math">\[Q - W_s = \Delta\dot H + \Delta KE + \Delta PE\]</div></div>
  </div>
  <div class="q">س2 (للمفتوح): المائع سائل والسؤال عن مضخة/أنابيب وما بيه حرارة؟</div>
  <div class="opts">
    <div class="opt"><b>نعم → MEB</b><div class="math">\[-\frac{W_s}{\dot m} = \frac{\Delta P}{\rho}+\frac{\Delta\upsilon^2}{2}+g\Delta z+F\]</div>ماكو مضخة وماكو احتكاك؟ → <b>برنولي</b> (Ws = F = 0)</div>
    <div class="opt"><b>لا → المعادلة العامة</b> وطلع h من:
      <ul><li>جداول البخار (ماي/بخار)</li><li>\(\Delta h=\int C_p\,dT\) (مواد ثانية)</li><li>تغير طور → مسار افتراضي</li></ul></div>
  </div>
  <div class="q">س3: شنو يصير صفر؟</div>
  <div class="opts">
    <div class="opt"><b>Q = 0</b>: adiabatic / insulated / توربين عادةً</div>
    <div class="opt"><b>Ws = 0</b>: ماكو أجزاء متحركة (مبادل، بويلر، خلاط، صمام)</div>
    <div class="opt"><b>ΔKE = 0</b>: نفس القطر / ما معطي سرعات</div>
    <div class="opt"><b>ΔPE = 0</b>: نفس المستوى / ما معطي ارتفاعات</div>
  </div>
</div>

<div class="box tip"><strong>طريقة الدراسة المقترحة</strong>
<ol>
<li>اقرا الشرح العربي لكل قسم، وافهم "متى أستخدمه؟" تحت كل معادلة.</li>
<li>بكل مثال: غطي الحل وجرب بنفسك، بعدين اكشف الحل وقارن.</li>
<li>علّم ✓ "فهمته" — شريط التقدم فوق يتحدث.</li>
<li>حل أسئلة السنين، بعدين بنك الأسئلة لحد ما توصل 90%+.</li>
<li>ليلة الامتحان: ورقة القوانين + الفخاخ الشائعة.</li>
</ol></div>
`
  });
})();
