/* Energy Balance cover, adapted from Ondine Studio 16 Insights Silk (shaders, star and intro timeline unchanged).
   16 Insights Silk - three draped ribbons of light folding in 3D behind soft fluted glass.
   Pass 1 (half res): each ribbon is a wavy centreline with a twist; the twist narrows the
   ribbon where it turns edge-on (and brightens it), the cross-section gets a silk sheen and a
   chromatic hem. Back ribbons are partly occluded by front ones. Cursor pulls the nearest
   fold toward it and heats the colour.
   Pass 2 (full res): diagonal reeded glass whose refraction, streaks and rib lighting only
   appear where there is light, plus a soft bloom and film grain.
   Load: darkness, ribbons unfurl from the left behind a light sweep. */
(async function ondineInsights() {
  if (!document.querySelector('#insights') && document.readyState === 'loading') await new Promise(resolve => document.addEventListener('DOMContentLoaded', resolve, { once:true }));
  const section = document.querySelector('#insights');
  if (!section || section.dataset.ondineBound) return;
  section.dataset.ondineBound = 'true';
  /* Mobile navigation only; desktop remains as in the supplied section. */
  const mobileToggle = section.querySelector('.insights-burger');
  const mobileDialog = section.querySelector('.mobile-dialog');
  const mobileClose = section.querySelector('.insights-nav-close');
  const mobileMode = matchMedia('(max-width:768px)');
  const rootStyle = document.documentElement.style;
  let scrollBefore = '';
  function menuOpen(){
    if(!mobileMode.matches || mobileDialog.open) return;
    scrollBefore = rootStyle.overflow;
    rootStyle.overflow = 'hidden';
    mobileToggle.setAttribute('aria-expanded','true');
    mobileDialog.showModal();
    mobileClose.focus({preventScroll:true});
  }
  function menuClose(){ if(mobileDialog.open) mobileDialog.close(); }
  function menuReset(){
    rootStyle.overflow = scrollBefore;
    mobileToggle.setAttribute('aria-expanded','false');
    if(mobileMode.matches) mobileToggle.focus({preventScroll:true});
  }
  mobileToggle.addEventListener('click',menuOpen);
  mobileClose.addEventListener('click',menuClose);
  mobileDialog.addEventListener('close',menuReset);
  mobileDialog.addEventListener('cancel',e=>{e.preventDefault();menuClose();});
  mobileDialog.addEventListener('click',e=>{if(e.target.closest('a')){menuClose();return;}if(e.target===mobileDialog){const r=mobileDialog.getBoundingClientRect();if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)menuClose();}});
  mobileMode.addEventListener('change',()=>{if(!mobileMode.matches)menuClose();});

  /* Study-guide SPA: the cover is hidden on other routes; start the intro only once it is on screen. */
  if (getComputedStyle(section).display === 'none') await new Promise(r => addEventListener('silk:home', r, { once: true }));

  let n = 0;
  while ((!window.FX || !window.gsap) && n++ < 120) await new Promise(r=>setTimeout(r,25));
  let canvas = section.querySelector('canvas');
  const { Stage, reduce } = window.FX || {};
  if (!Stage || !window.gsap) { section.classList.add('no-gl'); section.dataset.ondineRender = 'dependency-missing'; console.error('[ondine] Dependencies did not initialize'); return; }
  const gsap = window.gsap;
  /* The native host supplies GSAP but not its optional SplitText plugin. For this
     plain-text title only, reproduce its character DOM and accessible label. */
  const splitTitle = (node) => {
    if (window.SplitText?.create) {
      gsap.registerPlugin(window.SplitText);
      return window.SplitText.create(node, { type: 'chars', charsClass: 'ch' });
    }
    const label = node.textContent;
    const glyphs = typeof Intl.Segmenter === 'function' ? [...new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(label)].map(x=>x.segment) : Array.from(label);
    const chars = glyphs.map(glyph => {
      const el = document.createElement('div'); el.className = 'ch'; el.setAttribute('aria-hidden','true');
      el.style.position = 'relative'; el.style.display = 'inline-block'; el.textContent = glyph;
      return el;
    });
    node.setAttribute('aria-label',label); node.replaceChildren(...chars);
    return { chars };
  };
  const direct = /[?&](?:uipb_canvas|skip-intro)\b/.test(location.search) || document.body.classList.contains('uichemy-frontend-editor');
  const wakes = ['pointermove','pointerdown','touchstart','wheel','keydown'];
  let stage = null, awake = reduce || direct;
  const wake = () => { if (awake) return; awake = true; wakes.forEach(t => removeEventListener(t,wake,true)); gsap.ticker.add(tickStar); if(stage){stage.hold=false;stage._needsFrame=true;stage._kick();} };
  if(!awake) wakes.forEach(t=>addEventListener(t,wake,{capture:true,passive:true}));

  /* ---------- asterisk: 6 arms, slow spin, arms stretch toward the cursor ---------- */
  const star = section.querySelector('.star');
  const arms = star.querySelector('.arms');
  const restStar = star.querySelector('.ondine-star-rest');
  const NS = 'http://www.w3.org/2000/svg';
  const ARM = 46, N = 6;
  const armEls = [], armLen = [];
  for (let i = 0; i < N; i++) {
    const l = document.createElementNS(NS, 'line');
    l.setAttribute('x1', 0); l.setAttribute('y1', 0);
    arms.appendChild(l); armEls.push(l); armLen.push(ARM);
  }
  const starState = { rot: -Math.PI / 2, spin: 0.16, kick: 0, cx: -1e4, cy: -1e4, inside: false, grow: 1 };
  const drawStar = () => {
    // Before input, the six equal-length arms can rotate and grow as one image.
    // Keep the exact same geometry and use individually bending SVG arms only
    // while responding to the pointer (including their original eased return).
    if (restStar && !starState.inside && armLen.every(x => Math.abs(x - ARM) < .03)) {
      star.removeAttribute('data-bending');
      restStar.style.transform = 'rotate(' + (starState.rot + Math.PI/2) + 'rad) scale(' + starState.grow + ')';
      return;
    }
    if (restStar) star.setAttribute('data-bending','');
    const r = star.getBoundingClientRect();
    const sx = r.left + r.width / 2, sy = r.top + r.height / 2, sc = r.width / 100;
    const dx = starState.cx - sx, dy = starState.cy - sy;
    const dist = Math.hypot(dx, dy), ang = Math.atan2(dy, dx);
    const reach = Math.max(innerWidth, innerHeight) * .75;
    const prox = starState.inside ? Math.max(0, 1 - dist / reach) : 0;
    for (let i = 0; i < N; i++) {
      const a = starState.rot + i * Math.PI * 2 / N;
      let d = a - ang; d = Math.atan2(Math.sin(d), Math.cos(d));
      const facing = Math.pow(Math.max(0, Math.cos(d)), 4);
      const near = Math.min(1, (dist / sc) / 160);               // don't overshoot the cursor when it's close
      const target = ARM * (1 + (.62 * near + .15) * facing * prox) * (1 - .07 * prox * (1 - facing));
      armLen[i] += (target - armLen[i]) * .12;
      const L = armLen[i] * starState.grow;
      armEls[i].setAttribute('x2', (Math.cos(a) * L).toFixed(2));
      armEls[i].setAttribute('y2', (Math.sin(a) * L).toFixed(2));
    }
  };
  drawStar();
  const tickStar = (t,dms) => {
    const dt = Math.min(dms / 1000, .05);
    starState.kick *= Math.pow(.04, dt);
    starState.rot += (starState.spin + starState.kick) * dt;
    drawStar();
  };
  if (!reduce) gsap.ticker.add(tickStar);
  else { starState.grow = 1; drawStar(); }
  let lastX = null, lastY = null;
  section.addEventListener('pointermove', (e) => {
    if (lastX !== null) starState.kick = Math.min(4, starState.kick + Math.hypot(e.clientX - lastX, e.clientY - lastY) * .004);
    lastX = e.clientX; lastY = e.clientY;
    starState.cx = e.clientX; starState.cy = e.clientY; starState.inside = true;
    if (reduce) drawStar();
  });
  section.addEventListener('pointerleave', () => { starState.inside = false; lastX = lastY = null; });

  /* ---------- text intro ---------- */
  const word = section.querySelector('.word');
  const U = { fade: reduce ? 1 : 0, reveal: reduce ? 1 : 0 };
  const introNodes=section.querySelectorAll('[data-in]'), arrow=section.querySelector('[data-arrow]'), description=section.querySelector('[data-para]');
  let introDone=reduce;
  section.dataset.ondineIntro = reduce ? 'reduced' : 'waiting';
  if (!reduce) gsap.set([...introNodes,arrow,description,word], { autoAlpha: 0 });
  const family = getComputedStyle(word).fontFamily.split(',')[0];
  (document.fonts ? document.fonts.load('700 20px ' + family).catch(() => []) : Promise.resolve()).then(() => {
    const split = splitTitle(word);
    if (reduce) return;
    section.dataset.ondineIntro = 'playing';
    gsap.set([...introNodes,arrow,description,word], { autoAlpha: 1 });
    const tl = gsap.timeline({ delay: .2, defaults: { ease: 'power3.out' }, onComplete(){introDone=true;section.dataset.ondineIntro='complete';if(!awake){gsap.ticker.remove(tickStar);if(stage){stage.hold=true;stage._needsFrame=true;stage._kick();}}} });
    tl.to(U, { fade: 1, duration: 1.6, ease: 'power2.inOut' }, 0)
      .to(U, { reveal: 1, duration: 3.8, ease: 'power1.inOut' }, .15)
      .from(starState, { grow: 0, duration: 1.6, ease: 'expo.out' }, .9)
      .from(introNodes, { y: -14, autoAlpha: 0, duration: 1, stagger: .06 }, 1.0)
      .from(split.chars, { yPercent: 112, duration: 1.15, stagger: .05, ease: 'expo.out' }, 1.35)
      .from(arrow, { x: -24, scaleX: .2, transformOrigin: '0 50%', autoAlpha: 0, duration: 1.1, ease: 'expo.out' }, 1.85)
      .from(description, { y: 16, autoAlpha: 0, filter: 'blur(6px)', duration: 1.4, ease: 'power2.out', clearProps: 'filter' }, 2.0);
  });
  if (reduce) starState.grow = 1;

  /* ---------- WebGL ---------- */
  const runStage=async(forceMain=false) => {
    let S;
    try { S = stage = new Stage(canvas, { dpr: 1.5, forceMain }); }
    catch (err) {
      if (forceMain) throw err;
      /* Worker construction may fail synchronously under CSP, before it returns a Stage. */
      const safeCanvas = canvas.cloneNode(false); canvas.replaceWith(safeCanvas); canvas = safeCanvas;
      return runStage(true);
    }
    if (!S.ok) { section.dataset.ondineRender = 'css-fallback'; return; }

    const fieldProg = S.program(`
uniform vec2 uMouse; uniform float uTime, uAsp, uHover, uPull, uFade, uReveal;
// per ribbon: (base, slope, amp1, freq1) (speed, phase, amp2, freq2) (width, twist, gain, occlusion)
const vec4 RA[3] = vec4[3](vec4(-.03, .30, .13, 2.1), vec4(-.13, .20, .15, 1.6), vec4(.07, .36, .10, 2.7));
const vec4 RB[3] = vec4[3](vec4(.34, 0., .05, 4.3),   vec4(.27, 2.1, .06, 3.6),   vec4(.41, 4.2, .04, 5.1));
const vec4 RC[3] = vec4[3](vec4(.19, 1.7, .62, .0),   vec4(.15, 2.3, 1.05, .3),   vec4(.075, 3.1, 1.0, .35));
const vec3 COL[3] = vec3[3](vec3(.50, .10, .95), vec3(1., .07, .34), vec3(1., .30, .56));
float T;
float center(int i, float x){
  vec4 a = RA[i], b = RB[i];
  return a.x + a.y * x + a.z * sin(x * a.w + T * b.x + b.y) + b.z * sin(x * b.w - T * b.x * .8 + b.y * 1.7)
       + .025 * sin(x * 6.1 + T * .7 + float(i) * 2.);
}
mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
vec2 toQ(vec2 uv){
  float k = smoothstep(.6, 1.3, uAsp);
  vec2 p = (uv - .5) * vec2(uAsp, 1.);
  p = rot((1. - k) * -.78) * p;
  return p / mix(.56, 1., k) + vec2(mix(-.04, .12, k), 0.);
}
void main(){
  T = uTime * .55;
  vec2 q = toQ(vUv);
  vec2 M = toQ(uMouse);

  // pull: only the ribbon nearest the cursor follows it
  float dd[3]; float wsum = 0.;
  for (int i = 0; i < 3; i++){ dd[i] = M.y - center(i, M.x); wsum += exp(-abs(dd[i]) * 14.); }
  float heat = exp(-dot(q - M, q - M) * 7.) * uHover;

  float edge0 = mix(-1.5, 1.7, uReveal);
  float nn = noise(vec2(vUv.y * 3., T * .3));
  vec3 col = vec3(0.);
  float halo = 0.;
  for (int i = 0; i < 3; i++){
    vec4 c = RC[i];
    float w = exp(-abs(dd[i]) * 14.) / wsum;
    float pull = dd[i] * w * uPull * .78 * exp(-dd[i] * dd[i] * 2.5);
    float x = q.x;
    float fx = exp(-pow((x - M.x) / .34, 2.));
    float y0 = center(i, x) + pull * fx;
    float y1 = center(i, x + .01) + pull * exp(-pow((x + .01 - M.x) / .34, 2.));
    float slope = (y1 - y0) / .01;
    float d = (q.y - y0) / sqrt(1. + slope * slope);

    // unfurl: the tip rolls (fast twist, narrow) as it sweeps in from the left
    float edge = edge0 - float(i) * .22 + (nn - .5) * .1;
    float tip = smoothstep(edge, edge - .45, x);
    float phi = x * c.y + T * .45 + 1.3 * sin(x * 1.2 - T * .3 + float(i)) + (1. - tip) * 7. + pull * fx * 3.;
    float f = abs(cos(phi));
    float hw = c.x * (.22 + .78 * f) * (.15 + .85 * tip) * (1. + .25 * heat);
    float v = d / hw;

    // silk cross-section: soft body, sheen sweeping across folds, chromatic hem
    float sr = .5 + .5 * cos(phi * 1.1 + v * 1.4 - T * .2);
    float sheen = .4 + .6 * sr * sr;
    float on = 1. / (.38 + .62 * f);
    vec3 I;
    for (int ch = 0; ch < 3; ch++){
      float vv = abs(v) * (1. + .085 * (float(ch) - 1.));
      float body = smoothstep(1.15, .2, vv) * .45 + exp(-vv * vv * 2.4) * .75;
      float hem = exp(-pow((vv - .92) / .17, 2.));
      I[ch] = body * .6 * sheen + hem * .3 * (.4 + .6 * sheen);
    }
    float bodyM = smoothstep(1., .5, abs(v));
    float g = c.z * on * tip * (.25 + .75 * smoothstep(-1.25, .05, x)) * (1. + .9 * heat);
    vec3 rc = mix(COL[i], vec3(1., .45, .26), heat * .65);
    float spec = pow(sr, 10.) * exp(-v * v * 1.6) * (.5 + .5 * (1. - f));
    col = col * (1. - c.w * bodyM * tip) + rc * I * g + vec3(1., .62, .6) * spec * g * .55;
    halo += exp(-d * d / (c.x * c.x) * .35) * tip * c.z;

    // light sweep riding the unfurling edge
    col += vec3(1., .55, .75) * exp(-pow((x - edge + .12) / .1, 2.)) * exp(-d * d * 40.) * .9 * (1. - uReveal * uReveal);
  }
  // deep plum ground + ambient bloom around the fabric
  vec2 sp = (vUv - .5) * vec2(uAsp, 1.);
  vec3 bg = mix(vec3(.085, .022, .10), vec3(.018, .006, .022), smoothstep(-.2, .7, -sp.y * .9 + sp.x * .3 + .2));
  bg += vec3(.30, .03, .16) * halo * .16;
  col = bg * (.35 + .65 * uFade) + col * 1.35;
  col = 1. - exp(-col * 1.45);                   // tonemap: dense light goes pink-white
  o = vec4(col * uFade, 1.);
}`);

    const glassProg = S.program(`
uniform sampler2D uField; uniform vec2 uRes; uniform float uTime, uW, uAng, uFade;
vec3 F(vec2 p){ return texture(uField, p).rgb; }
float L(vec3 c){ return dot(c, vec3(.45, .3, .25)); }
void main(){
  vec2 px = vUv * uRes;
  vec2 dir = vec2(cos(uAng), -sin(uAng));        // across the flutes
  vec2 along = vec2(sin(uAng), cos(uAng));       // along the flutes
  float s = dot(px, dir) / uW;
  float id = floor(s), u = fract(s) - .5;
  float h = hash(vec2(id, 7.3));
  vec2 ru = dir * uW / uRes;                     // one rib width in uv
  vec2 au = along / uRes;
  // where is the light? (blurred probe at the rib centre)
  vec2 cuv = vUv - u * ru;
  float lit = 0.;
  for (int k = -2; k <= 2; k++) lit += L(F(cuv + au * float(k) * 40.));
  lit = smoothstep(.06, .5, lit / 5.);
  // soft reeded refraction: magnify around the rib centre, a touch of dispersion
  float mag = (.5 + .7 * h) * lit;
  vec2 b = vUv - sin(u * 3.14159) / 3.14159 * ru * mag * 2.;
  vec2 ca = ru * u * .12 * lit;
  vec3 c = vec3(0.);
  for (int k = -2; k <= 2; k++){
    vec2 o2 = au * float(k) * 14. * lit;
    c += vec3(F(b + o2 + ca).r, F(b + o2).g, F(b + o2 - ca).b);
  }
  c /= 5.;
  c = mix(F(vUv), c, lit);
  // rib light: highlight on one shoulder, soft shade at the joins, only on lit glass
  float hl = exp(-pow((u + .16) / .16, 2.)) * .07 + exp(-pow((u - .44) / .05, 2.)) * .04;
  float sh = smoothstep(.15, .5, abs(u)) * .11;
  c = c * (1. - sh * lit) + vec3(1., .82, .9) * hl * lit * (.4 + L(c));
  // bloom
  vec3 g = vec3(0.);
  for (int k = 0; k < 8; k++){
    float a = float(k) * .785 + .39;
    g += F(vUv + vec2(cos(a), sin(a) * uRes.x / uRes.y) * .045);
  }
  c += g / 8. * .45 * (vec3(1., .5, .72));
  // vignette + grain
  vec2 q = vUv - .5;
  c *= 1. - .28 * dot(q, q) * 1.6;
  c += (hash(gl_FragCoord.xy + fract(uTime * 7.1) * 311.) - .5) * .055 * (.6 + .4 * uFade);
  o = vec4(clamp(c, 0., 1.), 1.);
}`);

    const timeout=new Promise((_,rej)=>setTimeout(()=>rej(new Error('Shader readiness timeout')),4500));
    await Promise.race([S.ready([fieldProg,glassProg]),timeout]);
    if (!S.ok) throw new Error('WebGL worker did not become ready');
    let field = null;
    const rebuild = () => {
      field && field.free();
      field = S.target(Math.max(2, Math.round(S.w / 2)), Math.max(2, Math.round(S.h / 2)));
    };
    S.onResize.push(rebuild); rebuild();

    // eased pointer (smooth spring toward the cursor) + pull strength with a fabric-like overshoot
    const P = { x: .62, y: .45, hover: 0, pull: 0 };
    const qx = gsap.quickTo(P, 'x', { duration: 1.1, ease: 'power3.out' });
    const qy = gsap.quickTo(P, 'y', { duration: 1.1, ease: 'power3.out' });
    S.onPointer = (p) => {
      qx(p.x); qy(p.y);
      gsap.to(P, { hover: 1, duration: .8, ease: 'power2.out', overwrite: 'auto' });
      if (P._on) return; P._on = true;
      gsap.to(P, { pull: 1, duration: 1.8, ease: 'elastic.out(1, .45)', overwrite: 'auto' });
    };
    S.onLeave = () => {
      P._on = false;
      gsap.to(P, { pull: 0, duration: 2.2, ease: 'elastic.out(1, .4)', overwrite: 'auto' });
      gsap.to(P, { hover: 0, duration: 1.4, ease: 'power2.out', overwrite: 'auto' });
    };

    section.classList.remove('no-gl');section.classList.add('gl-on');
    section.dataset.ondineRender = S.worker ? 'worker-webgl2' : 'main-webgl2';
    // Keep the original finite intro; hold only post-intro idle until real input.
    if(introDone&&!awake) S.hold=true;
    S.start((t) => {
      const asp = S.w / S.h;
      S.draw(fieldProg, { uMouse: [P.x, P.y], uTime: t, uAsp: asp, uHover: P.hover, uPull: P.pull, uFade: U.fade, uReveal: U.reveal }, field);
      const mob = S.w / S.dpr < 760;
      S.draw(glassProg, { uField: field, uRes: [S.w, S.h], uTime: t, uW: (mob ? 30 : 46) * S.dpr, uAng: .3, uFade: U.fade });
    });
  };
  try { await runStage(); } catch (e) {
    if(!stage?.worker) { console.error(e);section.classList.add('no-gl');section.dataset.ondineRender='css-fallback';return; }
    stage.destroy(); const fresh=canvas.cloneNode(false);canvas.replaceWith(fresh);canvas=fresh;
    try{await runStage(true);}catch(err){console.error(err);section.classList.add('no-gl');section.dataset.ondineRender='css-fallback';}
  }
})().catch(e=>{console.error(e);document.querySelector('#insights')?.classList.add('no-gl');});
