// Scientific figures for the student edition (replaces the anime artwork): one schematic per study unit.
(function () {
  const E = window.EB;

  const css = `<style>
    .fg-ln{stroke:var(--fg);stroke-width:1.6;fill:none}
    .fg-mu{stroke:var(--muted);stroke-width:1;fill:none}
    .fg-gd{stroke:var(--line);stroke-width:1;fill:none}
    .fg-cv{stroke:var(--u-c);stroke-width:1.8;fill:color-mix(in srgb,var(--u-c) 8%,transparent);stroke-dasharray:7 5}
    .fg-q{stroke:var(--q);stroke-width:2.4;fill:none}
    .fg-w{stroke:var(--w);stroke-width:2.4;fill:none}
    .fg-c{stroke:var(--u-c);stroke-width:2.6;fill:none}
    .fg-t{font:600 12px "IBM Plex Mono",ui-monospace,Consolas,monospace;fill:var(--fg)}
    .fg-s{font:500 10.5px "IBM Plex Mono",ui-monospace,Consolas,monospace;fill:var(--muted)}
    .fg-qt{font:700 13px "IBM Plex Mono",ui-monospace,Consolas,monospace;fill:var(--q)}
    .fg-wt{font:700 13px "IBM Plex Mono",ui-monospace,Consolas,monospace;fill:var(--w)}
    .fg-ct{font:700 12px "IBM Plex Mono",ui-monospace,Consolas,monospace;fill:var(--u-c)}
  </style>`;
  const mk = (id, c, col) => `<marker id="fa${c}${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:${col}"/></marker>`;
  const head = id => `<defs>${mk(id, '', 'var(--fg)')}${mk(id, 'q', 'var(--q)')}${mk(id, 'w', 'var(--w)')}</defs>${css}`;
  let k = 0;

  // Unit 1: open-system control volume with streams, Q and Ws
  const openSystem = () => {
    const i = ++k;
    return `<svg viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg" direction="ltr" style="direction:ltr" role="img" aria-label="Open system control volume">${head(i)}
      <rect class="fg-cv" x="110" y="55" width="140" height="110" rx="10"/>
      <text class="fg-ct" x="180" y="113" text-anchor="middle">control</text><text class="fg-ct" x="180" y="128" text-anchor="middle">volume</text>
      <path class="fg-ln" d="M12 95 H106" marker-end="url(#fa${i})"/>
      <text class="fg-t" x="14" y="84">ṁ, h₁, υ₁</text><text class="fg-s" x="14" y="112">z₁ · P₁ · T₁</text>
      <path class="fg-ln" d="M254 130 H348" marker-end="url(#fa${i})"/>
      <text class="fg-t" x="262" y="119">ṁ, h₂, υ₂</text><text class="fg-s" x="262" y="147">z₂ · P₂ · T₂</text>
      <path class="fg-q" d="M150 222 V170" marker-end="url(#faq${i})"/><text class="fg-qt" x="122" y="210">Q</text>
      <path class="fg-w" d="M215 50 V6" marker-end="url(#faw${i})"/><text class="fg-wt" x="224" y="22">Wₛ</text>
      <text class="fg-s" x="172" y="200">steady state</text>
    </svg>`;
  };

  // Unit 2: heating curve of water (sensible → latent → sensible)
  const heatingCurve = () => {
    const i = ++k;
    const grid = [70, 120, 170, 220, 270, 320].map(x => `<path class="fg-gd" d="M${x} 20 V190"/>`).join('') + [60, 100, 140, 180].map(y => `<path class="fg-gd" d="M40 ${y} H340"/>`).join('');
    return `<svg viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg" direction="ltr" style="direction:ltr" role="img" aria-label="Heating curve">${head(i)}${grid}
      <path class="fg-ln" d="M40 195 V14" marker-end="url(#fa${i})"/><path class="fg-ln" d="M36 190 H350" marker-end="url(#fa${i})"/>
      <text class="fg-t" x="44" y="16">T</text><text class="fg-t" x="330" y="210">Δĥ</text>
      <path class="fg-c" d="M50 175 L120 115 L270 115 L335 40"/>
      <path class="fg-mu" d="M40 115 H120" stroke-dasharray="3 4"/><text class="fg-s" x="44" y="108">T_b</text>
      <text class="fg-s" x="58" y="160" transform="rotate(-40 58 160)">∫Cp(l) dT</text>
      <text class="fg-ct" x="195" y="106" text-anchor="middle">ΔĤ_v (latent)</text>
      <text class="fg-s" x="282" y="96" transform="rotate(-49 282 96)">∫Cp(g) dT</text>
      <circle cx="120" cy="115" r="3.5" fill="var(--u-c)"/><circle cx="270" cy="115" r="3.5" fill="var(--u-c)"/>
      <text class="fg-s" x="195" y="135" text-anchor="middle">liquid + vapor · x: 0 → 1</text>
    </svg>`;
  };

  // Unit 3: psychrometric chart sketch (saturation + RH curves)
  const psychro = () => {
    const i = ++k;
    const curve = f => { let d = ''; for (let t = 0; t <= 50; t += 2.5) { const ps = 0.6108 * Math.exp(17.27 * t / (t + 237.3)); const w = 0.622 * f * ps / (101.325 - f * ps); const x = 40 + t * 5.6, y = 190 - w * 5000; d += (d ? 'L' : 'M') + x.toFixed(1) + ' ' + Math.max(y, 22).toFixed(1); } return d; };
    const grid = [96, 152, 208, 264, 320].map(x => `<path class="fg-gd" d="M${x} 20 V190"/>`).join('') + [60, 100, 140].map(y => `<path class="fg-gd" d="M40 ${y} H330"/>`).join('');
    return `<svg viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg" direction="ltr" style="direction:ltr" role="img" aria-label="Psychrometric chart sketch">${head(i)}${grid}
      <path class="fg-ln" d="M40 195 V14" marker-end="url(#fa${i})"/><path class="fg-ln" d="M36 190 H346" marker-end="url(#fa${i})"/>
      <path class="fg-c" d="${curve(1)}"/>
      <path class="fg-mu" d="${curve(0.6)}"/><path class="fg-mu" d="${curve(0.3)}"/>
      <text class="fg-ct" x="150" y="62">100% RH</text><text class="fg-s" x="232" y="96">60%</text><text class="fg-s" x="268" y="150">30%</text>
      <circle cx="196.8" cy="155" r="4" fill="var(--q)"/><path class="fg-mu" d="M196.8 155 H330" stroke-dasharray="3 4"/><path class="fg-mu" d="M196.8 155 V190" stroke-dasharray="3 4"/>
      <text class="fg-t" x="210" y="210">T dry-bulb</text><text class="fg-t" x="46" y="16">ω</text><text class="fg-s" x="290" y="168">humidity ratio</text>
    </svg>`;
  };

  E.FIG = { 1: openSystem, 2: heatingCurve, 3: psychro };
  E.figure = n => (E.FIG[n] || openSystem)();
})();
