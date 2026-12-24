/* fx.js - tiny shared WebGL2 stage used by every effect in the library.
   Ondine compatibility build (PAGE SPEED): WebGL runs in a Web Worker on an OffscreenCanvas when the browser
   supports it (main-thread path otherwise, or with ?gl-main); stage.hold freezes the loop on the current frame;
   destroy() lets an editor re-run start clean.
   One fullscreen triangle, helpers for programs, textures and ping-pong targets.
   Pauses when off screen or tab hidden; honours prefers-reduced-motion. */
(function () {
  const VS = `#version 300 es
in vec2 p; out vec2 vUv;
void main(){ vUv = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;

  const COMMON = `#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y); }
float fbm(vec2 p){ float v = 0., a = .5; mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++){ v += a * noise(p); p = m * p; a *= .5; } return v; }
vec2 cover(vec2 uv, vec2 r, vec2 i){ float s = max(r.x / i.x, r.y / i.y); vec2 sz = i * s; return (uv * r - (r - sz) * .5) / sz; }
`;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* worker renderer: receives programs / textures / targets / draw lists, owns the WebGL2 context */
  function ondineWorker() {
    let gl = null, P = {}, T = {}, F = {}, VS = '', COMMON = '', floatOK = false;
    const post = (m) => postMessage(m);
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; };
    const reset = () => { for (const k in P) gl.deleteProgram(P[k].p); for (const k in T) gl.deleteTexture(T[k]); for (const k in F) gl.deleteFramebuffer(F[k].fb); P = {}; T = {}; F = {}; };
    const params = () => {
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); };
    const draw = (d) => {
      const pr = P[d.p]; gl.useProgram(pr.p);
      const f = d.t != null ? F[d.t] : null;
      gl.bindFramebuffer(gl.FRAMEBUFFER, f ? f.fb : null);
      gl.viewport(0, 0, f ? f.w : gl.canvas.width, f ? f.h : gl.canvas.height);
      let unit = 0;
      for (const k in d.U) {
        let loc = pr.u[k]; if (loc === undefined) loc = pr.u[k] = gl.getUniformLocation(pr.p, k);
        if (loc === null) continue; const v = d.U[k];
        if (typeof v === 'number') gl.uniform1f(loc, v);
        else if (v && v.t != null) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, T[v.t]); gl.uniform1i(loc, unit++); }
        else if (v.length === 2) gl.uniform2fv(loc, v);
        else if (v.length === 3) gl.uniform3fv(loc, v);
        else if (v.length === 4) gl.uniform4fv(loc, v);
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const H = {
      init(m) {
        if (m.canvas) {
          gl = m.canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
          if (gl) {
            floatOK = !!gl.getExtension('EXT_color_buffer_float');
            const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
            gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
          }
        } else if (gl) reset();
        if (!gl) { post({ op: 'nogl' }); return; }
        VS = m.VS; COMMON = m.COMMON;
        let soft = false;
        try { const ri = gl.getExtension('WEBGL_debug_renderer_info'); soft = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(ri ? gl.getParameter(ri.UNMASKED_RENDERER_WEBGL) : ''); } catch (e) { soft = false; }
        post({ op: 'init', soft });
      },
      resize(m) { gl.canvas.width = m.w; gl.canvas.height = m.h; },
      program(m) {
        const p = gl.createProgram(), vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, COMMON + m.fs);
        gl.attachShader(p, vs); gl.attachShader(p, fs); gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p);
        P[m.id] = { p, u: {}, fs };
      },
      ready(m) {
        for (const id of m.ids) { const pr = P[id];
          if (!gl.getProgramParameter(pr.p, gl.LINK_STATUS)) throw new Error(gl.getShaderInfoLog(pr.fs) || gl.getProgramInfoLog(pr.p)); }
        post({ op: 'ok', rid: m.rid });
      },
      texture(m) {
        fetch(m.url).then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + m.url); return r.blob(); })
          .then((b) => createImageBitmap(b, { imageOrientation: 'flipY' }))
          .then((bm) => {
            const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bm);
            gl.generateMipmap(gl.TEXTURE_2D);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); params();
            T[m.id] = tex; post({ op: 'ok', rid: m.rid, w: bm.width, h: bm.height }); bm.close && bm.close();
          }).catch((e) => post({ op: 'err', rid: m.rid, msg: String(e && e.message || e) }));
      },
      target(m) {
        const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
        if (floatOK) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, m.w, m.h, 0, gl.RGBA, gl.HALF_FLOAT, null);
        else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, m.w, m.h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); params();
        const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        T[m.id] = tex; F[m.id] = { fb, w: m.w, h: m.h };
      },
      free(m) { if (T[m.id]) gl.deleteTexture(T[m.id]); if (F[m.id]) gl.deleteFramebuffer(F[m.id].fb); delete T[m.id]; delete F[m.id]; },
      frame(m) { for (const d of m.draws) draw(d); }
    };
    onmessage = (e) => { const m = e.data; try { if (gl || m.op === 'init') H[m.op](m); } catch (err) { post({ op: 'err', rid: m.rid, msg: String(err && err.message || err) }); } };
  }

  const Remote = {
    can(c) {
      if (c.__ondineR) return true;
      return typeof Worker === 'function' && typeof OffscreenCanvas === 'function' && typeof c.transferControlToOffscreen === 'function'
        && typeof createImageBitmap === 'function' && !/[?&]gl-main/.test(location.search);
    },
    attach(c, stage) {
      let R = c.__ondineR;
      if (!R) {
        const url = URL.createObjectURL(new Blob(['(' + ondineWorker.toString() + ')();'], { type: 'text/javascript' }));
        let w;
        try { w = new Worker(url); } finally { URL.revokeObjectURL(url); }
        try {
          const off = c.transferControlToOffscreen();
          R = c.__ondineR = { w, n: 0 };
          w.postMessage({ op: 'init', canvas: off, VS, COMMON }, [off]);
        } catch (err) { w.terminate(); throw err; }
      } else R.w.postMessage({ op: 'init', VS, COMMON });
      const w = R.w, pend = new Map(), id = () => ++R.n;
      let q = null;
      const fail = (msg) => { stage.ok = false; stage.section && stage.section.classList.add('no-gl'); pend.forEach(p => p.rej(new Error(msg))); pend.clear(); };
      w.onerror = e => { e.preventDefault(); fail('WebGL worker script could not start'); };
      w.onmessage = (e) => {
        const m = e.data;
        if (m.op === 'init') { stage.soft = m.soft; return; }
        if (m.op === 'nogl') { fail('WebGL2 unavailable'); pend.forEach((p) => p.rej(new Error('no WebGL2'))); pend.clear(); return; }
        const p = m.rid != null && pend.get(m.rid);
        if (m.op === 'err') { if (p) { pend.delete(m.rid); p.rej(new Error(m.msg)); } else fail(m.msg); return; }
        if (p) { pend.delete(m.rid); p.res(m); }
      };
      const ask = (msg) => new Promise((res, rej) => { const rid = id(); pend.set(rid, { res, rej }); w.postMessage(Object.assign(msg, { rid })); });
      const ser = (U) => { const o = {}; for (const k in U) { const v = U[k];
        o[k] = typeof v === 'number' ? v : (v && v.tex) ? { t: v.tex.rid } : Array.from(v); } return o; };
      return {
        program(fs) { const p = { rid: id() }; w.postMessage({ op: 'program', id: p.rid, fs }); return p; },
        ready(progs) { return ask({ op: 'ready', ids: progs.map((p) => p.rid) }); },
        texture(src) { const tid = id(); return ask({ op: 'texture', id: tid, url: new URL(src, location.href).href }).then((m) => ({ tex: { rid: tid }, w: m.w, h: m.h })); },
        target(tw, th) { const t = id(); w.postMessage({ op: 'target', id: t, w: tw, h: th });
          return { tex: { rid: t }, fb: { rid: t }, w: tw, h: th, free() { w.postMessage({ op: 'free', id: t }); } }; },
        draw(p, U, target) {
          if (!q) { q = []; queueMicrotask(() => { const draws = q; q = null; w.postMessage({ op: 'frame', draws }); }); }
          q.push({ p: p.rid, U: ser(U), t: target ? target.fb.rid : null });
        },
        resize(rw, rh) { w.postMessage({ op: 'resize', w: rw, h: rh }); },
        reset() { pend.clear(); w.onmessage = w.onerror = null; }
      };
    }
  };

  class Stage {
    constructor(canvas, { dpr = 1.5, forceMain = false } = {}) {
      this.c = canvas; this.dprMax = dpr; this.onResize = []; this.time = 0;
      this.section = canvas.closest('section');
      if (!forceMain && Remote.can(canvas)) { this.ok = true; this.worker = true; this.r = Remote.attach(canvas, this); } else {
      const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
      this.gl = gl; this.ok = !!gl;
      if (!gl) { this.section && this.section.classList.add('no-gl'); return; }
      this.floatOK = !!gl.getExtension('EXT_color_buffer_float');
      this.kpc = gl.getExtension('KHR_parallel_shader_compile');
      const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      }
      this.pointer = { x: .5, y: .5, inside: false };
      const sec = this.section;
      this._pm = (e) => {
        const r = canvas.getBoundingClientRect();
        this.pointer.x = (e.clientX - r.left) / r.width; this.pointer.y = 1 - (e.clientY - r.top) / r.height;
        this.pointer.inside = true; this.onPointer && this.onPointer(this.pointer, e);
      };
      this._pl = () => { this.pointer.inside = false; this.onLeave && this.onLeave(); };
      this._pd = (e) => { this.onDown && this.onDown(this.pointer, e); };
      sec.addEventListener('pointermove', this._pm); sec.addEventListener('pointerleave', this._pl); sec.addEventListener('pointerdown', this._pd);
      this.resize();
      this._ro = new ResizeObserver(() => this.resize()); this._ro.observe(canvas);
      this._io = new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; if (this.visible) this._kick(); }, { rootMargin: '80px' }); this._io.observe(canvas);
      this._vis = () => { if (!document.hidden) this._kick(); }; document.addEventListener('visibilitychange', this._vis);
    }
    resize() {
      const d = Math.min(window.devicePixelRatio || 1, this.dprMax);
      const w = Math.max(2, Math.round(this.c.clientWidth * d)), h = Math.max(2, Math.round(this.c.clientHeight * d));
      if (w === this.w && h === this.h) return;
      if (this.r) this.r.resize(w, h); else { this.c.width = w; this.c.height = h; } this.w = w; this.h = h; this.dpr = d;
      this.onResize.forEach((f) => f(w, h)); this._needsFrame = true; this._kick();
    }
    program(fs) {
      if (this.r) return this.r.program(fs);
      const gl = this.gl;
      const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; };
      const p = gl.createProgram();
      gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, COMMON + fs));
      gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p);
      gl.flush(); p._u = {}; return p;
    }
    ready(progs) {
      if (this.r) return this.r.ready(progs);
      const gl = this.gl, k = this.kpc;
      const check = () => progs.forEach((p) => { if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); });
      return new Promise((res, rej) => { const poll = () => { if (!k || progs.every((p) => gl.getProgramParameter(p, k.COMPLETION_STATUS_KHR))) { try { check(); res(); } catch (e) { rej(e); } } else setTimeout(poll, 16); }; poll(); });
    }
    _upload(tex, src) {
      const gl = this.gl; gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    }
    texture(src) {
      if (this.r) return this.r.texture(src);
      const make = (el) => { const tex = this.gl.createTexture(); this._upload(tex, el);
        return { tex, w: el.naturalWidth || el.width, h: el.naturalHeight || el.height, el }; };
      if (typeof src !== 'string') return Promise.resolve(make(src));
      return new Promise((res, rej) => { const im = new Image(); im.decoding = 'async';
        im.onload = () => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => res(make(im))); im.onerror = rej; im.src = src; });
    }
    update(t) { this._upload(t.tex, t.el); t.w = t.el.width; t.h = t.el.height; }
    target(w, h) {
      if (this.r) return this.r.target(w, h);
      const gl = this.gl, tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
      if (this.floatOK) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
      else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      return { tex, fb, w, h, free() { gl.deleteTexture(tex); gl.deleteFramebuffer(fb); } };
    }
    pingpong(w, h) {
      const pp = { read: this.target(w, h), write: this.target(w, h), w, h,
        swap() { const t = this.read; this.read = this.write; this.write = t; },
        free() { this.read.free(); this.write.free(); } };
      return pp;
    }
    draw(p, U, target) {
      if (this.r) return this.r.draw(p, U, target);
      const gl = this.gl; gl.useProgram(p);
      gl.bindFramebuffer(gl.FRAMEBUFFER, target ? target.fb : null);
      gl.viewport(0, 0, target ? target.w : this.w, target ? target.h : this.h);
      let unit = 0;
      for (const k in U) {
        let loc = p._u[k]; if (loc === undefined) loc = p._u[k] = gl.getUniformLocation(p, k);
        if (loc === null) continue; const v = U[k];
        if (typeof v === 'number') gl.uniform1f(loc, v);
        else if (v && v.tex) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, v.tex); gl.uniform1i(loc, unit++); }
        else if (v.length === 2) gl.uniform2fv(loc, v);
        else if (v.length === 3) gl.uniform3fv(loc, v);
        else if (v.length === 4) gl.uniform4fv(loc, v);
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    destroy() {
      this.r && this.r.reset();
      this.frame = null; if (this._raf) cancelAnimationFrame(this._raf); this._raf = 0;
      this._ro && this._ro.disconnect(); this._io && this._io.disconnect(); this._vis && document.removeEventListener('visibilitychange', this._vis);
      const sc = this.section; if (sc && this._pm) { sc.removeEventListener('pointermove', this._pm); sc.removeEventListener('pointerleave', this._pl); sc.removeEventListener('pointerdown', this._pd); }
    }
    start(frame) { this.frame = frame; this._needsFrame = true; this._kick(); }
    _kick() {
      if (this._raf || !this.frame || !this.ok) return;
      const loop = (ts) => {
        this._raf = 0;
        if (!this.frame || !this.visible || document.hidden || (this.hold && !this._needsFrame)) { this._last = null; return; }
        const held = !!this.hold;
        const dt = held ? 0 : (this._last ? Math.min((ts - this._last) / 1000, 0.05) : 1 / 60); this._last = held ? null : ts;
        if (!reduce) this.time += dt;
        this.frame(this.time, dt); this._needsFrame = false;
        if (!reduce && !held) this._raf = requestAnimationFrame(loop);
      };
      this._raf = requestAnimationFrame(loop);
    }
  }
  window.FX = { Stage, reduce };
})();
