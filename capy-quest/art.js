// Capy Quest artwork: flat, rounded, chunky-outline SVG in the style of Kenney's cartoon packs.
'use strict';
(function () {
  const INK = '#2b2233';
  const sh = (cx = 60, rx = 40, y = 113) => `<ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="6" fill="#000" opacity=".18"/>`;
  const E = (x, y, s = 1) => `<ellipse cx="${x}" cy="${y}" rx="${4.6 * s}" ry="${5.6 * s}" fill="${INK}"/><circle cx="${x - 1.6 * s}" cy="${y - 2.1 * s}" r="${1.7 * s}" fill="#fff"/>`;
  const BE = (x, y, r, dx = -0.3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="2.5"/><circle cx="${x + r * dx}" cy="${y + r * 0.1}" r="${r * 0.52}" fill="${INK}"/><circle cx="${x + r * dx - r * 0.18}" cy="${y - r * 0.12}" r="${r * 0.17}" fill="#fff"/>`;
  const brow = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
  const smile = (x, y, w = 8, up = 1) => `<path d="M${x - w} ${y} q${w} ${7 * up} ${2 * w} 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const blush = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="3.8" fill="#ff7f8f" opacity=".45"/>`;
  const st = (c, w = 3.5) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const svg = (vb, body, cls = '') => `<svg viewBox="${vb}" class="${cls}" aria-hidden="true">${body}</svg>`;

  // ---------- Capy the capybara (faces right) ----------
  const HATS = {
    none: '',
    yuzu: `<circle cx="122" cy="10" r="12.5" fill="#ffc531" ${st('#c98a12', 3)}/><circle cx="117" cy="5.5" r="3.3" fill="#ffe58a"/><path d="M123 -2 q7 -8 15 -3 q-6 7 -15 3z" fill="#5cc96a" ${st('#2f8a3e', 2.2)}/>`,
    leaf: `<path d="M98 22 Q118 -16 154 16 Q126 4 98 22z" fill="#5cc96a" ${st('#2f8a3e', 3)}/><path d="M104 18 Q124 4 146 12" stroke="#9be58f" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M127 7 L127 24" ${st('#2f8a3e', 3)}/>`,
    flowers: [104, 115, 126, 137, 148].map((x, i) => `<g transform="translate(${x} ${20 - (i % 2) * 3})">${[0, 72, 144, 216, 288].map(a => `<circle cx="${5 * Math.cos(a * Math.PI / 180)}" cy="${5 * Math.sin(a * Math.PI / 180)}" r="3.6" fill="${['#ff7fa8', '#fff', '#b98cff', '#ffcc33', '#7fd6ff'][i]}" stroke="#c2577c" stroke-width="1.2"/>`).join('')}<circle r="2.6" fill="#ffcc33"/></g>`).join(''),
    wizard: `<path d="M104 24 L128 -16 L148 24 Z" fill="#7a5cff" ${st('#4630a8', 3)}/><path d="M97 24 h56" ${st('#4630a8', 7)}/><circle cx="128" cy="-16" r="4.5" fill="#ffd24a" ${st('#c98a12', 2)}/><path d="M124 6 l2 4 4 1 -3 3 1 4 -4 -2 -4 2 1 -4 -3 -3 4 -1z" fill="#ffd24a"/>`,
    crown: `<path d="M105 25 L107 3 L116 13 L125 -2 L134 13 L143 3 L145 25 Z" fill="#ffd24a" ${st('#c98a12', 3)}/><circle cx="125" cy="17" r="3.4" fill="#ff5b6e"/><circle cx="113" cy="19" r="2.4" fill="#5ce1e6"/><circle cx="137" cy="19" r="2.4" fill="#5ce1e6"/>`,
    party: `<path d="M110 24 L126 -14 L140 24 Z" fill="#ff6b81" ${st('#b02a4a', 3)}/><path d="M116 10 L136 14 M113 18 L139 22" stroke="#ffe066" stroke-width="4"/><circle cx="126" cy="-15" r="5.5" fill="#5ce1e6" ${st('#1d8f9a', 2)}/>`,
    duck: `<ellipse cx="122" cy="13" rx="13" ry="9.5" fill="#ffd93d" ${st('#c99a12', 3)}/><circle cx="132" cy="1" r="8" fill="#ffd93d" ${st('#c99a12', 3)}/><path d="M139 0 l8 2 -8 3z" fill="#ff9f2e" ${st('#c96a12', 1.8)}/><circle cx="134" cy="-1" r="1.8" fill="${INK}"/><path d="M114 12 q4 4 9 1" stroke="#c99a12" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
    cap: `<path d="M102 22 Q104 2 126 2 Q146 2 148 22 Z" fill="#4fb3e8" ${st('#1f6fa8', 3)}/><path d="M144 18 Q160 18 166 24 L146 25" fill="#2f8fd0" ${st('#1f6fa8', 3)}/><circle cx="125" cy="2" r="3.5" fill="#ffcc33"/>`,
  };
  function capy(hat = 'yuzu', cls = '') {
    const fur = '#bb8350', dark = '#8d5c34', line = '#5a3820', light = '#d6a36d';
    return svg('0 -24 172 154', `${sh(84, 64, 123)}
      <rect x="34" y="86" width="19" height="32" rx="9" fill="${dark}" ${st(line)}/>
      <rect x="96" y="86" width="19" height="32" rx="9" fill="${dark}" ${st(line)}/>
      <g class="c-body"><rect x="18" y="40" width="118" height="72" rx="36" fill="${fur}" ${st(line)}/>
      <path d="M36 56 Q62 44 100 47" stroke="${light}" stroke-width="7" stroke-linecap="round" fill="none"/></g>
      <rect x="52" y="90" width="20" height="30" rx="9" fill="${fur}" ${st(line)}/>
      <rect x="114" y="90" width="20" height="30" rx="9" fill="${fur}" ${st(line)}/>
      <g class="c-head">
        <ellipse cx="104" cy="25" rx="9" ry="8" fill="${dark}" ${st(line)}/><ellipse cx="104" cy="26" rx="4" ry="3.5" fill="#6e4426"/>
        <rect x="90" y="22" width="70" height="58" rx="27" fill="${fur}" ${st(line)}/>
        <path d="M100 34 Q114 27 132 28" stroke="${light}" stroke-width="5" stroke-linecap="round" fill="none"/>
        <rect x="146" y="34" width="13" height="14" rx="6" fill="#4a2c18"/>
        <g class="c-eye"><ellipse cx="121" cy="42" rx="4.8" ry="5.4" fill="${INK}"/><circle cx="119.4" cy="40" r="1.7" fill="#fff"/></g>
        ${blush(127, 60)}
        <path d="M152 64 q-5 6 -12 2" stroke="${line}" stroke-width="3" fill="none" stroke-linecap="round"/>
        <g class="c-hat">${HATS[hat] || ''}</g>
      </g>`, 'capy ' + cls);
  }
  // Capy soaking in a hot spring, for the title screen.
  function capySpring(hat = 'yuzu') {
    return svg('0 -30 240 170', `
      <ellipse cx="120" cy="118" rx="112" ry="26" fill="#6e5a8c"/><ellipse cx="120" cy="112" rx="104" ry="22" fill="#6fd0f0"/>
      <ellipse cx="88" cy="106" rx="30" ry="5" fill="#b8ecff" opacity=".8"/>
      <g class="t-capy"><g transform="translate(34 0)">${capy(hat).replace(/^<svg[^>]*>|<\/svg>$/g, '').replace(sh(84, 64, 123), '')}</g></g>
      <path d="M2 112 Q120 150 238 112 L240 140 L0 140Z" fill="#6fd0f0"/>
      <path d="M30 118 q15 -6 30 0 t30 0 M150 120 q15 -6 30 0 t30 0" stroke="#b8ecff" stroke-width="4" fill="none" stroke-linecap="round" class="t-wave"/>
      <circle cx="62" cy="122" r="11" fill="#ffc531" stroke="#c98a12" stroke-width="3" class="t-yuzu"/>
      <circle cx="196" cy="118" r="10" fill="#ffc531" stroke="#c98a12" stroke-width="3" class="t-yuzu" style="animation-delay:-1.2s"/>
      <g class="t-steam" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"><path d="M40 70 q-8 -12 0 -24 q8 -12 0 -24"/><path d="M205 76 q-8 -12 0 -24 q8 -12 0 -24" style="animation-delay:-1s"/></g>`, 'spring');
  }
  // Pip the little bird who gives hints.
  const pip = (cls = '') => svg('0 0 60 52', `<ellipse cx="30" cy="30" rx="20" ry="17" fill="#ffd93d" ${st('#c99a12', 3)}/><path d="M18 32 q8 10 18 2" fill="#ffc21a" ${st('#c99a12', 2.5)}/><path d="M48 26 l9 3 -9 4z" fill="#ff9f2e" ${st('#c96a12', 2)}/>${E(40, 24, 0.8)}${blush(41, 34)}<path d="M24 13 q2 -9 8 -10 q-1 6 -3 10" fill="#ffd93d" ${st('#c99a12', 2.2)}/><path d="M24 47 v4 M34 47 v4" ${st('#c96a12', 2.5)}/>`, 'pip ' + cls);

  // ---------- enemies (face left) ----------
  const MON = {
    slime: () => sh() + `<path d="M16 108 C16 60 34 34 60 34 C86 34 104 60 104 108 Z" fill="#59c3f5" ${st('#2a7fb8')}/><path d="M30 72 C32 56 42 46 54 43" stroke="#b4e9ff" stroke-width="6" stroke-linecap="round" fill="none"/>${E(46, 72)}${E(70, 72)}${blush(36, 86)}${blush(82, 86)}${smile(58, 88, 8)}<ellipse cx="90" cy="108" rx="9" ry="4" fill="#59c3f5" ${st('#2a7fb8', 2.5)}/>`,
    crab: () => sh() + `<path d="M36 92 L22 110 M44 96 L36 112 M84 92 L98 110 M76 96 L84 112" ${st('#c23b2e', 5)}/><path d="M34 76 L18 64 M86 76 L102 64" ${st('#c23b2e', 6)}/>
      <path d="M18 48 a14 14 0 1 0 13 20 L18 62 Z" fill="#ff6b57" ${st('#c23b2e')}/><path d="M102 48 a14 14 0 1 1 -13 20 L102 62 Z" fill="#ff6b57" ${st('#c23b2e')}/>
      <ellipse cx="60" cy="82" rx="36" ry="22" fill="#ff6b57" ${st('#c23b2e')}/><path d="M38 76 Q60 66 82 76" stroke="#ff9e8f" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M48 62 L46 46 M72 62 L74 46" ${st('#c23b2e', 4)}/>${BE(46, 42, 8)}${BE(74, 42, 8)}${smile(60, 90, 7, -1)}`,
    frog: () => sh() + `<ellipse cx="30" cy="106" rx="14" ry="6" fill="#5bbf57" ${st('#2f8a3e', 3)}/><ellipse cx="90" cy="106" rx="14" ry="6" fill="#5bbf57" ${st('#2f8a3e', 3)}/>
      <ellipse cx="60" cy="82" rx="42" ry="28" fill="#6fd36b" ${st('#2f8a3e')}/><circle cx="40" cy="54" r="15" fill="#6fd36b" ${st('#2f8a3e')}/><circle cx="80" cy="54" r="15" fill="#6fd36b" ${st('#2f8a3e')}/>
      <rect x="30" y="56" width="60" height="20" fill="#6fd36b"/><ellipse cx="58" cy="92" rx="24" ry="14" fill="#c8f2a6"/>${BE(40, 53, 9)}${BE(80, 53, 9)}${brow(30, 40, 46, 44)}${brow(90, 40, 74, 44)}
      <path d="M30 76 Q58 88 88 74" stroke="#2f8a3e" stroke-width="3.5" fill="none" stroke-linecap="round"/>${blush(30, 70)}`,
    turtle: () => sh(62, 46) + `<ellipse cx="34" cy="106" rx="11" ry="7" fill="#9ad06b" ${st('#3f6b23', 3)}/><ellipse cx="90" cy="106" rx="11" ry="7" fill="#9ad06b" ${st('#3f6b23', 3)}/>
      <circle cx="18" cy="80" r="15" fill="#9ad06b" ${st('#3f6b23')}/>${E(13, 76)}${brow(6, 67, 18, 71)}<path d="M4 86 l8 -2 -6 6" fill="#e9d37a" ${st('#3f6b23', 2)}/>
      <path d="M22 98 C22 46 102 46 102 98 Z" fill="#7fb54a" ${st('#3f6b23')}/><path d="M48 62 l14 -6 14 6 v14 l-14 6 -14 -6z M30 84 l12 -6 M94 84 l-12 -6 M62 82 v16" fill="#a3cf62" ${st('#3f6b23', 3)}/>
      <rect x="16" y="92" width="92" height="12" rx="6" fill="#d9c27a" ${st('#3f6b23', 3)}/><path d="M102 96 l10 4 -10 3" fill="#9ad06b" ${st('#3f6b23', 3)}/>`,
    caiman: () => sh(64, 52) + `<path d="M104 86 Q126 80 118 60 Q130 88 106 100" fill="#4caf6a" ${st('#23683a')}/>
      <rect x="36" y="56" width="78" height="46" rx="23" fill="#4caf6a" ${st('#23683a')}/><path d="M50 98 h56" stroke="#9ddc8a" stroke-width="6" stroke-linecap="round"/>
      <rect x="44" y="94" width="14" height="18" rx="6" fill="#3f9a5c" ${st('#23683a', 3)}/><rect x="88" y="94" width="14" height="18" rx="6" fill="#3f9a5c" ${st('#23683a', 3)}/>
      <rect x="2" y="60" width="62" height="26" rx="12" fill="#5cc27a" ${st('#23683a')}/><path d="M8 84 l5 6 5 -6 5 6 5 -6 5 6 5 -6 5 6 5 -6" fill="#fff" ${st('#23683a', 2)}/>
      <circle cx="10" cy="64" r="3" fill="#23683a"/><circle cx="52" cy="54" r="12" fill="#5cc27a" ${st('#23683a')}/>${BE(52, 54, 7.5)}${brow(42, 44, 58, 48)}
      <path d="M38 40 Q56 24 76 40 L80 46 L34 46 Z" fill="#2b3a67" ${st('#16203f', 3)}/><path d="M30 46 h54" ${st('#16203f', 6)}/><circle cx="57" cy="37" r="4" fill="#ffd24a"/>`,
    monkey: () => sh() + `<path d="M84 96 C112 92 114 58 96 60 C86 62 90 74 98 72" fill="none" ${st('#6e4426', 7)}/>
      <ellipse cx="60" cy="90" rx="26" ry="22" fill="#a0673a" ${st('#5a3820')}/><ellipse cx="56" cy="94" rx="14" ry="12" fill="#f3c9a0"/>
      <circle cx="30" cy="48" r="10" fill="#a0673a" ${st('#5a3820')}/><circle cx="30" cy="48" r="5" fill="#f3c9a0"/><circle cx="86" cy="48" r="10" fill="#a0673a" ${st('#5a3820')}/><circle cx="86" cy="48" r="5" fill="#f3c9a0"/>
      <circle cx="58" cy="52" r="27" fill="#a0673a" ${st('#5a3820')}/><path d="M38 56 Q38 38 50 42 Q58 46 66 42 Q78 38 78 56 Q78 74 58 74 Q38 74 38 56Z" fill="#f3c9a0"/>
      ${E(50, 52)}${E(66, 52)}<path d="M48 64 q10 8 20 0" stroke="${INK}" stroke-width="3" fill="#fff" stroke-linecap="round"/>
      <path d="M14 84 Q8 62 26 58 Q18 70 26 86 Z" fill="#ffe066" ${st('#c9a012', 3)}/>`,
    toucan: () => sh(66, 30) + `<path d="M60 104 v8 M72 104 v8" ${st('#ff9f2e', 4)}/><ellipse cx="66" cy="72" rx="28" ry="34" fill="#34344a" ${st('#16161f')}/>
      <path d="M78 52 Q100 70 86 100 Q78 80 70 70z" fill="#22222f"/><ellipse cx="56" cy="78" rx="14" ry="18" fill="#fff"/><path d="M48 94 q8 6 16 0" stroke="#ffcc33" stroke-width="4" fill="none"/>
      <path d="M46 44 C22 40 4 50 4 62 C20 66 38 62 48 58 Z" fill="#ff9f2e" ${st('#c96a12', 3)}/><path d="M4 62 C8 54 16 50 22 50 L20 62 Z" fill="#ff5b6e"/><path d="M8 58 C20 56 34 54 46 52" stroke="#c96a12" stroke-width="2.5" fill="none"/>
      <circle cx="56" cy="44" r="8" fill="#5ce1e6"/>${E(56, 44, 0.8)}${brow(48, 34, 62, 38)}`,
    piranha: () => `<g class="e-float"><path d="M14 64 C30 28 82 28 96 60 L114 42 L112 86 L96 70 C82 98 30 98 14 64 Z" fill="#9b6bf2" ${st('#5b38a8')}/>
      <path d="M22 72 C36 92 76 92 90 70 C70 80 40 80 22 72Z" fill="#ff8fa3"/><path d="M50 32 Q62 14 78 34" fill="#7b4fd6" ${st('#5b38a8', 3)}/>
      <path d="M14 64 l6 6 4 -7 5 7 4 -7 5 7 4 -6" fill="#fff" ${st('#5b38a8', 2)}/>${BE(42, 52, 9)}${brow(32, 40, 50, 44)}<path d="M66 50 q6 8 0 16" stroke="#5b38a8" stroke-width="3" fill="none"/></g>`,
    snake: () => sh(62, 46) + `<ellipse cx="64" cy="100" rx="42" ry="12" fill="#66cc55" ${st('#2f7a2a')}/><ellipse cx="66" cy="86" rx="32" ry="11" fill="#77d866" ${st('#2f7a2a')}/><ellipse cx="66" cy="73" rx="22" ry="10" fill="#66cc55" ${st('#2f7a2a')}/>
      <path d="M34 98 h10 M60 102 h10 M86 98 h8 M52 86 h8 M76 86 h8" stroke="#ffe066" stroke-width="4" stroke-linecap="round"/>
      <path d="M58 70 Q46 64 46 48" fill="none" ${st('#2f7a2a', 15)}/><path d="M58 70 Q46 64 46 48" fill="none" stroke="#77d866" stroke-width="9" stroke-linecap="round"/>
      <ellipse cx="42" cy="42" rx="20" ry="15" fill="#77d866" ${st('#2f7a2a')}/>${E(36, 37)}${E(50, 37)}${brow(29, 29, 39, 31)}<path d="M24 48 L12 50 L6 46 M12 50 L6 54" stroke="#ff5b6e" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    jaguar: () => sh(64, 50) + `<path d="M100 90 Q128 82 116 52" fill="none" ${st('#a86a12', 12)}/><path d="M100 90 Q128 82 116 52" fill="none" stroke="#f2b33d" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="68" cy="88" rx="40" ry="24" fill="#f2b33d" ${st('#a86a12')}/><rect x="40" y="96" width="15" height="16" rx="7" fill="#f2b33d" ${st('#a86a12', 3)}/><rect x="84" y="96" width="15" height="16" rx="7" fill="#f2b33d" ${st('#a86a12', 3)}/>
      <g fill="none" stroke="#7a4a10" stroke-width="3"><circle cx="78" cy="80" r="5"/><circle cx="96" cy="88" r="4"/><circle cx="70" cy="96" r="4"/></g>
      <path d="M24 38 L22 18 L40 28 Z M60 28 L74 16 L74 38 Z" fill="#f2b33d" ${st('#a86a12')}/><circle cx="48" cy="56" r="30" fill="#f2b33d" ${st('#a86a12')}/>
      <g fill="#7a4a10"><circle cx="36" cy="38" r="3"/><circle cx="60" cy="36" r="3"/><circle cx="70" cy="56" r="3"/><circle cx="26" cy="58" r="2.5"/></g>
      <ellipse cx="44" cy="70" rx="15" ry="11" fill="#fff3d6"/><path d="M38 63 h10 l-5 5z" fill="#d9546a"/>
      <ellipse cx="36" cy="52" rx="6" ry="5" fill="#7bd36b" ${st(INK, 2)}/><ellipse cx="56" cy="52" rx="6" ry="5" fill="#7bd36b" ${st(INK, 2)}/><path d="M36 48 v8 M56 48 v8" stroke="${INK}" stroke-width="2.5"/>
      ${brow(28, 42, 40, 45)}${brow(64, 42, 52, 45)}<path d="M30 72 L14 70 M30 76 L16 79 M58 72 L72 70" stroke="#a86a12" stroke-width="2" stroke-linecap="round"/>`,
    bat: () => `<g class="e-float"><g class="e-flap"><path d="M48 58 C30 40 10 40 2 52 C12 54 12 64 4 70 C16 68 22 78 18 84 C30 76 40 76 48 72Z" fill="#6a4bb0" ${st('#3b2770')}/><path d="M72 58 C90 40 110 40 118 52 C108 54 108 64 116 70 C104 68 98 78 102 84 C90 76 80 76 72 72Z" fill="#6a4bb0" ${st('#3b2770')}/></g>
      <path d="M44 46 L40 26 L54 38 Z M76 46 L80 26 L66 38Z" fill="#8a6ad0" ${st('#3b2770')}/><circle cx="60" cy="62" r="24" fill="#8a6ad0" ${st('#3b2770')}/><ellipse cx="60" cy="70" rx="13" ry="11" fill="#b8a0ee"/>
      ${E(51, 58)}${E(69, 58)}<path d="M54 72 l2 6 2 -6 M62 72 l2 6 2 -6" fill="#fff" ${st('#3b2770', 1.5)}/>${blush(46, 68)}${blush(74, 68)}</g>`,
    mushroom: () => sh(60, 30) + `<rect x="40" y="62" width="40" height="48" rx="16" fill="#fff0dc" ${st('#c9a27a')}/>${E(52, 84)}${E(68, 84)}${smile(60, 96, 6)}${blush(45, 94)}${blush(75, 94)}
      <path d="M12 70 C12 22 108 22 108 70 Q60 82 12 70Z" fill="#ff5b6e" ${st('#b02a3d')}/><circle cx="40" cy="46" r="8" fill="#fff"/><circle cx="72" cy="40" r="6" fill="#fff"/><circle cx="90" cy="58" r="5" fill="#fff"/><circle cx="26" cy="62" r="4" fill="#fff"/><path d="M30 34 Q44 24 60 26" stroke="#ff9eab" stroke-width="5" fill="none" stroke-linecap="round"/>`,
    gem: () => sh(60, 28) + `<path d="M28 84 l-12 -14 4 22z M92 84 l12 -14 -4 22z" fill="#9cf0f3" ${st('#1d8f9a', 3)}/><path d="M60 14 L90 46 L80 106 L40 106 L30 46 Z" fill="#5ce1e6" ${st('#1d8f9a')}/>
      <path d="M60 14 L50 46 L60 106 M60 14 L70 46 M30 46 H90" stroke="#1d8f9a" stroke-width="2" fill="none" opacity=".5"/><path d="M60 14 L50 46 L30 46 Z" fill="#c2f7f9"/>${E(50, 66)}${E(70, 66)}${smile(60, 80, 6)}${blush(42, 76)}${blush(78, 76)}`,
    spider: () => sh(60, 46) + `<g fill="none" ${st('#3a1f5e', 5)}><path d="M40 70 Q20 50 8 66 M40 76 Q16 70 6 88 M44 82 Q24 92 18 110 M48 86 Q40 100 36 112 M80 70 Q100 50 112 66 M80 76 Q104 70 114 88 M76 82 Q96 92 102 110 M72 86 Q80 100 84 112"/></g>
      <circle cx="60" cy="72" r="30" fill="#6b3fa0" ${st('#3a1f5e')}/><path d="M60 84 l7 8 -7 8 -7 -8z" fill="#ff7fa8"/>${BE(48, 62, 8)}${BE(72, 62, 8)}${E(54, 48, 0.6)}${E(66, 48, 0.6)}${brow(40, 50, 52, 54)}${brow(80, 50, 68, 54)}
      <path d="M54 78 l2 6 2 -6 M62 78 l2 6 2 -6" fill="#fff" ${st('#3a1f5e', 1.5)}/>`,
    golem: () => sh(60, 52) + `<rect x="8" y="50" width="20" height="44" rx="9" fill="#8f8aa8" ${st('#4d4866')}/><rect x="92" y="50" width="20" height="44" rx="9" fill="#8f8aa8" ${st('#4d4866')}/>
      <rect x="34" y="94" width="18" height="18" rx="6" fill="#7a7594" ${st('#4d4866', 3)}/><rect x="68" y="94" width="18" height="18" rx="6" fill="#7a7594" ${st('#4d4866', 3)}/>
      <rect x="24" y="44" width="72" height="58" rx="14" fill="#a19cbd" ${st('#4d4866')}/><rect x="32" y="12" width="56" height="40" rx="12" fill="#b3aecb" ${st('#4d4866')}/>
      <path d="M44 26 h10 M66 26 h10" stroke="#4d4866" stroke-width="4" stroke-linecap="round"/><rect x="42" y="30" width="12" height="9" rx="3" fill="#ffe066" class="e-glow"/><rect x="66" y="30" width="12" height="9" rx="3" fill="#ffe066" class="e-glow"/>
      <path d="M50 44 h20" stroke="#4d4866" stroke-width="3.5" stroke-linecap="round"/><path d="M40 56 l6 -18 6 18z M70 60 l8 -22 8 22z" fill="#ff7fd0" ${st('#a8327c', 2.5)}/><path d="M50 84 l5 -14 5 14z" fill="#5ce1e6" ${st('#1d8f9a', 2.5)}/>`,
    cloud: () => `<g class="e-float"><g fill="none" stroke="#8ea4cf" stroke-width="7"><circle cx="34" cy="62" r="20"/><circle cx="58" cy="48" r="26"/><circle cx="86" cy="60" r="22"/><rect x="22" y="56" width="78" height="30" rx="15"/></g>
      <g fill="#fff"><circle cx="34" cy="62" r="20"/><circle cx="58" cy="48" r="26"/><circle cx="86" cy="60" r="22"/><rect x="22" y="56" width="78" height="30" rx="15"/></g>
      <path d="M40 40 Q50 30 64 32" stroke="#f0f6ff" stroke-width="5" fill="none" stroke-linecap="round"/>${E(48, 60)}${E(70, 60)}${brow(40, 50, 52, 54)}${brow(78, 50, 66, 54)}${smile(59, 76, 6, -1)}
      <path d="M58 92 l-8 12 h8 l-6 12 16 -16 h-8 l6 -8z" fill="#ffe066" ${st('#c99a12', 2.5)}/><path d="M34 94 v6 M84 94 v6" stroke="#59c3f5" stroke-width="4" stroke-linecap="round"/></g>`,
    bee: () => `<g class="e-float"><g class="e-flap"><ellipse cx="54" cy="36" rx="14" ry="20" fill="#dff6ff" opacity=".9" ${st('#7fb8d6', 2.5)} transform="rotate(-20 54 36)"/><ellipse cx="76" cy="36" rx="13" ry="18" fill="#dff6ff" opacity=".9" ${st('#7fb8d6', 2.5)} transform="rotate(20 76 36)"/></g>
      <path d="M96 68 l14 4 -14 4z" fill="${INK}"/><ellipse cx="62" cy="70" rx="36" ry="26" fill="#ffd33d" ${st('#b88a00')}/><path d="M60 46 Q56 70 60 94 M78 49 Q75 70 78 91" stroke="${INK}" stroke-width="9" fill="none"/>
      ${E(38, 64)}${smile(36, 78, 6)}${blush(46, 76)}<path d="M36 46 Q30 32 22 30 M44 46 Q44 32 38 26" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="22" cy="30" r="3.5" fill="${INK}"/><circle cx="38" cy="26" r="3.5" fill="${INK}"/></g>`,
    owl: () => sh(60, 34) + `<ellipse cx="60" cy="70" rx="36" ry="40" fill="#a47148" ${st('#5e3c22')}/><path d="M30 34 L28 16 L44 30 Z M90 34 L92 16 L76 30Z" fill="#a47148" ${st('#5e3c22')}/>
      <ellipse cx="60" cy="84" rx="22" ry="24" fill="#ecd3aa"/><path d="M50 78 l4 4 4 -4 M62 78 l4 4 4 -4 M54 90 l4 4 4 -4" stroke="#c4a378" stroke-width="2.5" fill="none"/>
      <ellipse cx="26" cy="72" rx="9" ry="22" fill="#8a5c38" ${st('#5e3c22', 3)}/><ellipse cx="94" cy="72" rx="9" ry="22" fill="#8a5c38" ${st('#5e3c22', 3)}/>
      ${BE(46, 52, 11)}${BE(74, 52, 11)}<g fill="none" stroke="${INK}" stroke-width="3"><circle cx="46" cy="52" r="14"/><circle cx="74" cy="52" r="14"/><path d="M60 50 h0"/></g><path d="M56 62 l4 8 4 -8z" fill="#ff9f2e" ${st('#c96a12', 2)}/>
      <path d="M36 26 L60 16 L84 26 L60 36 Z" fill="#2b3a67" ${st('#16203f', 3)}/><path d="M84 26 v12" stroke="#ffd24a" stroke-width="3"/><circle cx="84" cy="40" r="3" fill="#ffd24a"/>`,
    dragon: () => sh(64, 44) + `<path d="M92 90 Q120 96 112 70 l8 -4 -10 -6 -2 10" fill="#ff7a59" ${st('#b03a22')}/><path d="M74 54 Q92 30 108 46 Q96 50 90 62Z" fill="#b679f2" ${st('#6f3fb0')}/>
      <ellipse cx="66" cy="82" rx="30" ry="26" fill="#ff7a59" ${st('#b03a22')}/><ellipse cx="60" cy="88" rx="16" ry="16" fill="#ffd27a"/><rect x="46" y="98" width="14" height="14" rx="6" fill="#ff7a59" ${st('#b03a22', 3)}/><rect x="74" y="98" width="14" height="14" rx="6" fill="#ff7a59" ${st('#b03a22', 3)}/>
      <path d="M38 34 l-2 -14 10 10z M54 32 l4 -14 4 14z" fill="#ffd27a" ${st('#b03a22', 3)}/><circle cx="44" cy="52" r="22" fill="#ff7a59" ${st('#b03a22')}/>${E(38, 48)}${E(54, 48)}${brow(31, 40, 41, 42)}
      <ellipse cx="30" cy="62" rx="10" ry="7" fill="#ff9a7f"/><circle cx="26" cy="60" r="1.8" fill="${INK}"/><circle cx="32" cy="60" r="1.8" fill="${INK}"/><g class="e-smoke" fill="#d6d0e8"><circle cx="14" cy="56" r="5"/><circle cx="6" cy="50" r="4"/></g>`,
    muddle: () => `<g class="e-float"><path d="M16 96 C4 80 10 58 24 54 C20 34 40 20 56 28 C66 12 92 16 96 36 C114 38 118 62 106 74 C116 88 102 106 86 100 C76 112 52 112 44 102 C30 110 14 106 16 96Z" fill="#7d5fd6" ${st('#3a2475')}/>
      <path d="M30 56 C34 44 46 36 58 38" stroke="#a78bf0" stroke-width="6" fill="none" stroke-linecap="round"/>${BE(46, 62, 12)}${BE(76, 62, 12)}${brow(32, 46, 52, 52)}${brow(90, 46, 70, 52)}
      <path d="M40 86 l6 -6 6 6 6 -6 6 6 6 -6 6 6" fill="none" ${st('#fff', 4)}/><path d="M60 16 L64 4 L70 12 L76 2 L80 16 Z" fill="#ffd24a" ${st('#c98a12', 2.5)} transform="rotate(12 70 10)"/>
      <g class="e-digits" font-family="Lilita One,sans-serif" font-size="15" fill="#fff"><text x="2" y="40">7</text><text x="104" y="28">?</text><text x="108" y="104">÷</text><text x="0" y="112">½</text><text x="92" y="8">3</text></g></g>`,
  };
  const monster = (kind, cls = '') => svg('-6 -6 132 126', MON[kind] ? MON[kind]() : MON.slime(), 'mon ' + cls);

  // ---------- realm backgrounds ----------
  const tuft = (x, y, c) => `<path d="M${x} ${y} l3 -9 3 9 3 -7 3 7" fill="none" stroke="${c}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  const cloudS = (x, y, s, c = '#fff') => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="0" cy="0" r="14"/><circle cx="16" cy="-6" r="18"/><circle cx="34" cy="0" r="13"/><rect x="-6" y="0" width="46" height="12" rx="6"/></g>`;
  const BG = {
    river: () => `<defs><linearGradient id="bgr1" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7fd0ff"/><stop offset="1" stop-color="#d6f4ff"/></linearGradient></defs>
      <rect width="400" height="260" fill="url(#bgr1)"/><circle cx="330" cy="52" r="24" fill="#fff6b0"/><circle cx="330" cy="52" r="34" fill="#fff6b0" opacity=".3"/>
      <g class="bg-drift">${cloudS(40, 50, 1)}${cloudS(200, 34, 0.8)}${cloudS(390, 70, 0.9)}</g>
      <path d="M0 150 Q60 108 130 140 T260 132 T400 128 V260 H0Z" fill="#a7e08f"/><path d="M0 168 Q90 138 180 162 T400 150 V260 H0Z" fill="#8bd377"/>
      <path d="M0 170 H400 V194 H0Z" fill="#59b8ee"/><path d="M20 180 q12 -5 24 0 M120 186 q12 -5 24 0 M250 178 q12 -5 24 0 M340 186 q12 -5 24 0" stroke="#b4e9ff" stroke-width="3" fill="none" stroke-linecap="round" class="bg-wave"/>
      <rect y="192" width="400" height="68" fill="#7bc96a"/><rect y="192" width="400" height="6" fill="#62b257"/>
      ${tuft(30, 214, '#4f9f45')}${tuft(150, 236, '#4f9f45')}${tuft(260, 220, '#4f9f45')}${tuft(360, 240, '#4f9f45')}
      <g stroke="#4f8a3a" stroke-width="3" stroke-linecap="round"><path d="M12 196 V150 M20 196 V140 M388 196 V146 M378 196 V156"/></g><g fill="#8d5c34"><rect x="17" y="138" width="7" height="18" rx="3.5"/><rect x="385" y="144" width="7" height="18" rx="3.5"/></g>`,
    jungle: () => `<defs><linearGradient id="bgr2" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#a6e6a0"/><stop offset="1" stop-color="#e0f7c8"/></linearGradient></defs>
      <rect width="400" height="260" fill="url(#bgr2)"/><g fill="#5fb565"><circle cx="20" cy="140" r="50"/><circle cx="100" cy="130" r="44"/><circle cx="190" cy="146" r="52"/><circle cx="290" cy="128" r="48"/><circle cx="380" cy="140" r="50"/></g>
      <g fill="#3f9a52"><circle cx="60" cy="170" r="40"/><circle cx="160" cy="176" r="36"/><circle cx="250" cy="172" r="42"/><circle cx="350" cy="176" r="38"/></g>
      <g stroke="#2f7a40" stroke-width="4" fill="none" stroke-linecap="round" class="bg-sway"><path d="M70 0 Q64 40 74 70"/><path d="M300 0 Q306 50 296 86"/><path d="M190 0 Q186 26 192 44"/></g>
      <g fill="#5cc96a"><ellipse cx="74" cy="72" rx="7" ry="4"/><ellipse cx="296" cy="88" rx="7" ry="4"/><ellipse cx="192" cy="46" rx="6" ry="3.5"/></g>
      <rect y="192" width="400" height="68" fill="#6dbb4f"/><rect y="192" width="400" height="6" fill="#549f3d"/>
      <path d="M-10 260 Q10 180 60 196 Q30 210 20 260Z M410 260 Q392 176 340 194 Q372 208 382 260Z" fill="#2f8a3e"/>
      <g><circle cx="120" cy="222" r="5" fill="#ff7fa8"/><circle cx="300" cy="236" r="5" fill="#ffcc33"/><circle cx="210" cy="246" r="4" fill="#fff"/></g>${tuft(70, 240, '#3f8a30')}${tuft(250, 216, '#3f8a30')}`,
    cave: () => `<defs><linearGradient id="bgr3" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#1f1640"/><stop offset="1" stop-color="#3e2f74"/></linearGradient></defs>
      <rect width="400" height="260" fill="url(#bgr3)"/><path d="M0 0 H400 V20 L380 60 L366 22 L340 46 L322 18 L290 70 L270 20 L240 40 L220 16 L196 58 L176 18 L150 36 L130 14 L104 64 L86 20 L60 42 L40 16 L18 54 L0 24Z" fill="#2e2258"/>
      <path d="M0 150 L40 120 L90 146 L150 110 L210 140 L270 116 L330 144 L400 120 V260 H0Z" fill="#33276a"/>
      <g class="bg-glow"><circle cx="70" cy="150" r="26" fill="#5ce1e6" opacity=".18"/><circle cx="320" cy="140" r="30" fill="#ff7fd0" opacity=".16"/><circle cx="200" cy="120" r="20" fill="#ffe066" opacity=".12"/></g>
      <path d="M58 170 l8 -34 10 34z M70 172 l14 -24 4 24z" fill="#5ce1e6" stroke="#1d8f9a" stroke-width="2.5" stroke-linejoin="round"/><path d="M310 172 l10 -40 12 40z M300 174 l6 -20 8 20z" fill="#ff7fd0" stroke="#a8327c" stroke-width="2.5" stroke-linejoin="round"/>
      <rect y="190" width="400" height="70" fill="#4a3d86"/><rect y="190" width="400" height="6" fill="#5a4c9c"/><g fill="#3a2f6b"><ellipse cx="40" cy="232" rx="18" ry="7"/><ellipse cx="230" cy="244" rx="22" ry="8"/><ellipse cx="360" cy="222" rx="14" ry="6"/></g>
      <g fill="#fff" class="bg-twinkle"><circle cx="120" cy="90" r="1.5"/><circle cx="260" cy="70" r="1.5"/><circle cx="350" cy="96" r="1.2"/><circle cx="30" cy="96" r="1.2"/></g>`,
    sky: () => `<defs><linearGradient id="bgr4" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffb3c9"/><stop offset="1" stop-color="#ffe6ae"/></linearGradient></defs>
      <rect width="400" height="260" fill="url(#bgr4)"/><circle cx="200" cy="120" r="60" fill="#fff3c4" opacity=".7"/>
      <g class="bg-drift">${cloudS(30, 60, 1.1, '#fff4f7')}${cloudS(300, 40, 0.9, '#fff4f7')}${cloudS(160, 92, 0.6, '#fff4f7')}</g>
      <g transform="translate(70 120)" class="bg-bob"><path d="M-30 0 H30 L14 22 L0 30 L-12 22Z" fill="#b48a64"/><rect x="-30" y="-6" width="60" height="8" rx="4" fill="#7bc96a"/></g>
      <g transform="translate(330 104)" class="bg-bob" style="animation-delay:-1.6s"><path d="M-24 0 H24 L10 18 L0 24 L-10 18Z" fill="#b48a64"/><rect x="-24" y="-6" width="48" height="8" rx="4" fill="#7bc96a"/></g>
      <g fill="#fff8ee" stroke="#e2c7b8" stroke-width="2.5"><rect x="28" y="130" width="18" height="64"/><rect x="354" y="130" width="18" height="64"/><rect x="22" y="124" width="30" height="8" rx="2"/><rect x="348" y="124" width="30" height="8" rx="2"/></g>
      <path d="M0 196 Q30 182 60 194 Q100 180 140 194 Q180 182 220 194 Q260 180 300 194 Q340 182 400 192 V260 H0Z" fill="#fff"/><path d="M0 214 Q50 206 100 214 T200 214 T300 214 T400 214 V260 H0Z" fill="#f2e6ff"/>`,
  };
  const background = realm => `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMax slice" class="bgsvg" aria-hidden="true">${(BG[realm] || BG.river)()}</svg>`;

  // ---------- icons (40 × 40) ----------
  const I = {
    heart: `<path d="M20 34 C6 24 4 16 8 11 C12 6 18 8 20 13 C22 8 28 6 32 11 C36 16 34 24 20 34Z" fill="#ff5b6e" ${st('#b02a3d', 3)}/><path d="M11 14 q3 -3 6 0" stroke="#ffb3bd" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    shield: `<path d="M20 4 L33 9 V19 C33 27 27 33 20 36 C13 33 7 27 7 19 V9Z" fill="#59c3f5" ${st('#2a7fb8', 3)}/><path d="M20 9 V31" stroke="#b4e9ff" stroke-width="3" stroke-linecap="round"/>`,
    coin: `<circle cx="20" cy="20" r="14" fill="#ffd24a" ${st('#c98a12', 3)}/><circle cx="20" cy="20" r="8" fill="none" stroke="#e8a92a" stroke-width="2.5"/><path d="M15 14 q3 -3 7 -2" stroke="#fff0a8" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
    star: `<path d="M20 4 l4.8 10 11 1.4 -8 7.6 2 11 -9.8 -5.4 -9.8 5.4 2 -11 -8 -7.6 11 -1.4z" fill="#ffd24a" ${st('#c98a12', 3)}/>`,
    fire: `<path d="M20 36 C10 36 7 27 11 20 C13 24 15 25 16 24 C14 16 18 9 24 5 C23 12 30 15 30 24 C30 31 26 36 20 36Z" fill="#ff9f2e" ${st('#c9521a', 3)}/><path d="M20 33 C16 33 15 29 17 26 C18 28 20 28 21 26 C21 23 22 21 24 20 C25 25 25 33 20 33Z" fill="#ffe066"/>`,
    sword: `<path d="M8 32 L26 14 L32 8 L30 16 L12 34Z" fill="#dfe7ef" ${st('#6a7a8c', 3)}/><path d="M8 26 L14 32" ${st('#8d5c34', 5)}/>`,
    battle: `<circle cx="20" cy="20" r="16" fill="#ff8a65" ${st('#b84a2a', 3)}/><path d="M12 28 L26 12 M14 12 L28 28" ${st('#fff', 4)}/>`,
    elite: `<circle cx="20" cy="22" r="14" fill="#b679f2" ${st('#6f3fb0', 3)}/><path d="M9 14 L7 4 L15 10 M31 14 L33 4 L25 10" fill="#ffd24a" ${st('#6f3fb0', 2.5)}/><path d="M13 20 L18 22 M27 20 L22 22" ${st(INK, 3)}/><path d="M15 29 q5 -4 10 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    rest: `<ellipse cx="20" cy="28" rx="15" ry="7" fill="#6fd0f0" ${st('#2a7fb8', 3)}/><path d="M13 20 q-3 -4 0 -8 q3 -4 0 -8 M20 20 q-3 -4 0 -8 q3 -4 0 -8 M27 20 q-3 -4 0 -8 q3 -4 0 -8" stroke="#2a7fb8" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>`,
    shop: `<path d="M8 15 H32 L30 34 H10Z" fill="#ffcc33" ${st('#c98a12', 3)}/><path d="M14 15 V12 a6 6 0 0 1 12 0 V15" fill="none" ${st('#c98a12', 3)}/><circle cx="20" cy="24" r="4" fill="#fff8d6"/>`,
    mystery: `<circle cx="20" cy="20" r="16" fill="#5cc96a" ${st('#2f8a3e', 3)}/><text x="20" y="28" text-anchor="middle" font-family="Lilita One,sans-serif" font-size="22" fill="#fff">?</text>`,
    treasure: `<rect x="7" y="16" width="26" height="18" rx="3" fill="#c98a4b" ${st('#7a4a22', 3)}/><path d="M7 18 Q7 8 20 8 Q33 8 33 18Z" fill="#e0a25e" ${st('#7a4a22', 3)}/><rect x="17" y="16" width="6" height="8" rx="2" fill="#ffd24a" ${st('#7a4a22', 2)}/>`,
    boss: `<circle cx="20" cy="22" r="15" fill="#ff5b6e" ${st('#b02a3d', 3)}/><path d="M10 14 L11 4 L16 9 L20 2 L24 9 L29 4 L30 14Z" fill="#ffd24a" ${st('#c98a12', 2.5)}/><path d="M13 21 L18 23 M27 21 L22 23" ${st(INK, 3)}/><path d="M14 30 l3 -3 3 3 3 -3 3 3" fill="none" ${st('#fff', 2.5)}/>`,
    melon: `<path d="M5 14 A15 15 0 0 0 35 14 Z" fill="#ff5b6e" ${st('#2f8a3e', 3)}/><path d="M5 14 A15 15 0 0 0 35 14" fill="none" stroke="#5cc96a" stroke-width="5"/><g fill="${INK}"><ellipse cx="14" cy="18" rx="1.4" ry="2"/><ellipse cx="20" cy="22" rx="1.4" ry="2"/><ellipse cx="26" cy="18" rx="1.4" ry="2"/></g>`,
    orange: `<circle cx="20" cy="22" r="13" fill="#ff9f2e" ${st('#c96a12', 3)}/><circle cx="15" cy="17" r="3" fill="#ffd08a"/><path d="M20 9 q5 -7 12 -3 q-5 6 -12 3z" fill="#5cc96a" ${st('#2f8a3e', 2)}/>`,
    chili: `<path d="M10 12 C10 28 20 36 34 34 C24 30 18 22 18 12Z" fill="#ff4d4d" ${st('#a82222', 3)}/><path d="M12 12 q2 -6 8 -6 M14 11 h6" stroke="#2f8a3e" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
    feather: `<path d="M32 6 C14 8 6 22 8 32 C20 30 32 20 32 6Z" fill="#7fd6ff" ${st('#2a7fb8', 3)}/><path d="M8 34 L28 12" stroke="#2a7fb8" stroke-width="2.5" stroke-linecap="round"/>`,
    bubble: `<circle cx="20" cy="20" r="14" fill="#c8f0ff" opacity=".9" ${st('#59c3f5', 3)}/><circle cx="14" cy="14" r="4" fill="#fff"/><circle cx="32" cy="8" r="3.5" fill="#c8f0ff" ${st('#59c3f5', 2)}/>`,
    goldyuzu: `<circle cx="20" cy="22" r="13" fill="#ffd24a" ${st('#c98a12', 3)}/><circle cx="15" cy="17" r="3" fill="#fff6b8"/><path d="M20 9 q5 -7 12 -3 q-5 6 -12 3z" fill="#5cc96a" ${st('#2f8a3e', 2)}/><path d="M29 26 l2 4 4 1 -3 2 1 4 -4 -2" fill="#fff6b8"/>`,
    clover: `<g fill="#5cc96a" ${st('#2f8a3e', 2.5)}><circle cx="15" cy="14" r="7"/><circle cx="25" cy="14" r="7"/><circle cx="15" cy="24" r="7"/><circle cx="25" cy="24" r="7"/></g><path d="M20 26 Q22 32 28 36" stroke="#2f8a3e" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    towel: `<rect x="7" y="9" width="26" height="24" rx="4" fill="#ff9eb8" ${st('#c2577c', 3)}/><path d="M7 17 H33 M7 25 H33" stroke="#fff" stroke-width="3"/>`,
    carrot: `<path d="M12 12 L30 30 C24 34 10 22 12 12Z" fill="#ff9f2e" ${st('#c96a12', 3)}/><path d="M12 12 L6 4 M12 12 L4 10 M12 12 L10 2" stroke="#5cc96a" stroke-width="3" stroke-linecap="round"/><path d="M16 20 l3 -2 M21 25 l3 -2" stroke="#c96a12" stroke-width="2" stroke-linecap="round"/>`,
    wand: `<path d="M6 34 L20 20" ${st('#8d5c34', 4)}/><circle cx="25" cy="15" r="8" fill="none" ${st('#59c3f5', 3.5)}/><circle cx="34" cy="8" r="3" fill="#c8f0ff" ${st('#59c3f5', 1.5)}/><circle cx="33" cy="22" r="2.5" fill="#c8f0ff" ${st('#59c3f5', 1.5)}/>`,
    coconut: `<path d="M5 24 A15 15 0 0 1 35 24 Z" fill="#8d5c34" ${st('#5a3820', 3)}/><path d="M7 24 H33" stroke="#fff3d6" stroke-width="4"/><circle cx="15" cy="16" r="1.8" fill="#5a3820"/><circle cx="20" cy="13" r="1.8" fill="#5a3820"/><circle cx="25" cy="16" r="1.8" fill="#5a3820"/>`,
    jar: `<rect x="10" y="12" width="20" height="23" rx="6" fill="#fff6b0" opacity=".9" ${st('#c98a12', 3)}/><rect x="12" y="6" width="16" height="6" rx="2" fill="#8d5c34" ${st('#5a3820', 2.5)}/><circle cx="17" cy="22" r="3" fill="#ffcc33"/><circle cx="24" cy="27" r="2.5" fill="#ff9f2e"/>`,
    piggy: `<ellipse cx="20" cy="22" rx="14" ry="11" fill="#ff9eb8" ${st('#c2577c', 3)}/><path d="M12 13 l2 -6 4 5" fill="#ff9eb8" ${st('#c2577c', 2.5)}/><ellipse cx="33" cy="22" rx="3.5" ry="4" fill="#ffc4d4" ${st('#c2577c', 2)}/><circle cx="26" cy="18" r="1.8" fill="${INK}"/><rect x="16" y="11" width="8" height="2.5" rx="1" fill="#c2577c"/><path d="M12 32 v3 M26 32 v3" ${st('#c2577c', 3)}/>`,
    lilypad: `<path d="M20 20 L34 14 A15 15 0 1 1 30 9 Z" fill="#5cc96a" ${st('#2f8a3e', 3)}/><circle cx="16" cy="18" r="5" fill="#ff9eb8" ${st('#c2577c', 2)}/><circle cx="16" cy="18" r="2" fill="#ffcc33"/>`,
    cactus: `<rect x="15" y="6" width="10" height="30" rx="5" fill="#5cc96a" ${st('#2f8a3e', 3)}/><path d="M15 22 H9 V14 M25 18 H31 V11" fill="none" ${st('#2f8a3e', 3)}/><path d="M18 12 h1 M22 18 h1 M18 25 h1" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`,
    snail: `<path d="M4 33 H34 Q30 28 26 28" fill="#ffd27a" ${st('#c98a12', 3)}/><circle cx="20" cy="20" r="11" fill="#c98a4b" ${st('#7a4a22', 3)}/><path d="M20 20 m0 -5 a5 5 0 1 1 -5 5 a3 3 0 1 1 3 -3" fill="none" stroke="#7a4a22" stroke-width="2.5"/><path d="M32 28 L34 20 M30 28 L30 21" stroke="#c98a12" stroke-width="2" stroke-linecap="round"/>`,
    shell: `<path d="M20 34 L6 16 Q20 0 34 16 Z" fill="#ffb3c9" ${st('#c2577c', 3)}/><path d="M20 34 L14 10 M20 34 V8 M20 34 L26 10" stroke="#fff" stroke-width="2.5"/>`,
    lotus: `<path d="M20 30 C10 26 8 16 12 12 C16 18 18 22 20 30 C22 22 24 18 28 12 C32 16 30 26 20 30Z M20 30 C16 22 16 12 20 6 C24 12 24 22 20 30Z" fill="#ff9eb8" ${st('#c2577c', 2.5)}/><ellipse cx="20" cy="32" rx="14" ry="3" fill="#5cc96a"/>`,
    pouch: `<path d="M10 16 Q8 34 20 34 Q32 34 30 16Z" fill="#c98a4b" ${st('#7a4a22', 3)}/><path d="M12 16 Q20 8 28 16" fill="#e0a25e" ${st('#7a4a22', 3)}/><path d="M14 15 Q20 20 26 15" stroke="#ffd24a" stroke-width="2.5" fill="none"/>`,
    moon: `<path d="M26 6 A14 14 0 1 0 34 26 A11 11 0 1 1 26 6Z" fill="#fff6b0" ${st('#c98a12', 3)}/><text x="27" y="15" font-family="Lilita One,sans-serif" font-size="9" fill="#7a5cff">z</text>`,
    goldstar: `<path d="M20 4 l4.8 10 11 1.4 -8 7.6 2 11 -9.8 -5.4 -9.8 5.4 2 -11 -8 -7.6 11 -1.4z" fill="#ffd24a" ${st('#c98a12', 3)}/><circle cx="20" cy="20" r="4" fill="#fff6b8"/>`,
    owlfeather: `<path d="M30 4 C14 8 8 20 10 34 C22 30 32 20 30 4Z" fill="#c4a378" ${st('#7a4a22', 3)}/><path d="M10 34 L26 12" stroke="#7a4a22" stroke-width="2.5"/><path d="M16 22 l6 2 M14 27 l6 2" stroke="#fff3d6" stroke-width="2"/>`,
    magnet: `<path d="M10 8 V22 a10 10 0 0 0 20 0 V8 H24 V22 a4 4 0 0 1 -8 0 V8Z" fill="#ff5b6e" ${st('#b02a3d', 3)}/><rect x="10" y="6" width="6" height="6" fill="#dfe7ef"/><rect x="24" y="6" width="6" height="6" fill="#dfe7ef"/>`,
    book: `<path d="M6 8 Q14 5 20 10 Q26 5 34 8 V32 Q26 29 20 34 Q14 29 6 32Z" fill="#fff" ${st('#4630a8', 3)}/><path d="M20 10 V34" stroke="#4630a8" stroke-width="2.5"/><path d="M10 15 h6 M10 20 h6 M24 15 h6 M24 20 h6" stroke="#b679f2" stroke-width="2" stroke-linecap="round"/>`,
    tent: `<path d="M4 34 L20 6 L36 34Z" fill="#ff9f2e" ${st('#c96a12', 3)}/><path d="M20 6 L14 34 H26Z" fill="#ffd08a" ${st('#c96a12', 2.5)}/>`,
    gear: `<circle cx="20" cy="20" r="9" fill="#dfe7ef" ${st('#6a7a8c', 3)}/><g stroke="#6a7a8c" stroke-width="5" stroke-linecap="round"><path d="M20 4 v4 M20 32 v4 M4 20 h4 M32 20 h4 M9 9 l3 3 M28 28 l3 3 M9 31 l3 -3 M28 12 l3 -3"/></g><circle cx="20" cy="20" r="3.5" fill="#6a7a8c"/>`,
    sound: `<path d="M8 15 H14 L22 8 V32 L14 25 H8Z" fill="#ffcc33" ${st('#c98a12', 3)}/><path d="M27 14 q4 6 0 12 M31 10 q7 10 0 20" stroke="#c98a12" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    mute: `<path d="M8 15 H14 L22 8 V32 L14 25 H8Z" fill="#cfc6dc" ${st('#7a6e8c', 3)}/><path d="M27 15 L35 25 M35 15 L27 25" stroke="#7a6e8c" stroke-width="3" stroke-linecap="round"/>`,
    pause: `<rect x="10" y="8" width="7" height="24" rx="3" fill="#fff" ${st('#7a6e8c', 2.5)}/><rect x="23" y="8" width="7" height="24" rx="3" fill="#fff" ${st('#7a6e8c', 2.5)}/>`,
    grass: `<path d="M8 34 Q10 18 6 8 Q16 18 16 34 M16 34 Q18 14 20 4 Q24 16 24 34 M24 34 Q28 20 34 12 Q32 24 32 34" fill="#7bd36b" ${st('#2f8a3e', 2.5)}/><rect x="5" y="32" width="30" height="5" rx="2.5" fill="#8d5c34"/>`,
    drop: `<path d="M20 4 C26 14 32 20 32 26 A12 12 0 0 1 8 26 C8 20 14 14 20 4Z" fill="#59c3f5" ${st('#2a7fb8', 3)}/><path d="M14 26 a6 6 0 0 0 5 6" stroke="#c8f0ff" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    boom: `<path d="M20 2 l5 9 10 -3 -3 10 9 5 -9 4 3 10 -10 -3 -5 9 -5 -9 -10 3 3 -10 -9 -4 9 -5 -3 -10 10 3z" fill="#ffcc33" ${st('#d9731a', 2.5)}/><circle cx="20" cy="20" r="6" fill="#fff6b8"/>`,
    mud: `<ellipse cx="20" cy="26" rx="16" ry="9" fill="#8d5c34" ${st('#5a3820', 3)}/><ellipse cx="16" cy="24" rx="6" ry="2.5" fill="#b07a4f"/><circle cx="27" cy="14" r="4" fill="#c8f0ff" ${st('#59c3f5', 2)}/><circle cx="20" cy="8" r="2.5" fill="#c8f0ff" ${st('#59c3f5', 1.5)}/>`,
    trophy: `<path d="M12 6 H28 V16 a8 8 0 0 1 -16 0Z" fill="#ffd24a" ${st('#c98a12', 3)}/><path d="M12 9 H6 a5 5 0 0 0 6 8 M28 9 H34 a5 5 0 0 1 -6 8" fill="none" ${st('#c98a12', 3)}/><rect x="16" y="24" width="8" height="5" fill="#ffd24a" ${st('#c98a12', 2.5)}/><rect x="11" y="29" width="18" height="6" rx="2" fill="#c98a4b" ${st('#7a4a22', 2.5)}/>`,
  };
  const icon = (name, cls = '') => `<svg viewBox="0 0 40 40" class="ic ${cls}" aria-hidden="true">${I[name] || I.star}</svg>`;

  window.CapyArt = {capy, capySpring, pip, monster, background, icon, HATS, MONSTERS: Object.keys(MON)};
})();
