// Capy Quest: Year 5 maths question generators (England national curriculum, Year 5).
// Every generator takes a tier (1 easy, 2 medium, 3 hard) and returns a multiple-choice question
// with four options, the answer's key and a short worked explanation.
'use strict';
(function () {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const lcm = (a, b) => a / gcd(a, b) * b;
  const NUM = n => (n < 0 ? '−' : '') + Math.abs(n).toLocaleString('en-GB');
  // Decimal with commas in the whole part and no floating-point noise.
  const D = x => { const v = Math.round(x * 1e6) / 1e6, s = String(Math.abs(v)), [w, f] = s.split('.'); return (v < 0 ? '−' : '') + Number(w).toLocaleString('en-GB') + (f ? '.' + f : ''); };
  const F = (n, d) => `<span class="fr"><span>${n}</span><span>${d}</span></span>`;
  const M = (w, n, d) => !n ? String(w) : !w ? F(n, d) : `<span class="mx">${w}${F(n, d)}</span>`;
  const red = ([n, d]) => { const g = gcd(n, d) || 1; return [n / g, d / g]; };
  const fkey = f => { const [n, d] = red(f); return n + '/' + d; };
  const fH = ([n, d]) => n % d === 0 ? String(n / d) : F(n, d);
  const fMix = ([n, d]) => n % d === 0 ? String(n / d) : n > d ? M(Math.floor(n / d), n % d, d) : F(n, d);
  const P = p => '£' + (p / 100).toFixed(2);
  const BOX = '<span class="bx">?</span>';
  const PLACE = {1: 'ones', 10: 'tens', 100: 'hundreds', 1000: 'thousands', 10000: 'ten thousands', 100000: 'hundred thousands', 1000000: 'millions'};
  const id = x => String(x);

  // Turns a generator's answer and wrong answers into four shuffled options.
  function build(topic, o) {
    const fmt = o.fmt || NUM, key = o.key || (v => String(fmt(v)));
    const ak = key(o.ans), seen = new Set([ak]), opts = [{h: fmt(o.ans), k: ak}];
    const add = v => {
      if (v == null || (typeof v === 'number' && (!isFinite(v) || (o.ans >= 0 && v < 0) || (Number.isInteger(o.ans) && !Number.isInteger(v) && !(T[topic] && T[topic]._dec))))) return;
      const k = key(v); if (seen.has(k)) return; seen.add(k); opts.push({h: fmt(v), k});
    };
    for (const w of o.wrong || []) { if (opts.length >= 4) break; add(w); }
    let g = 0;
    while (opts.length < 4 && g++ < 300) add(o.fill ? o.fill() : o.ans + pick([-1, 1]) * R(1, 9) * (g > 40 ? 10 : 1) * (Math.abs(o.ans) >= 1000 && g < 20 ? 10 : 1));
    return {topic, q: o.q, visual: o.visual || '', ans: ak, options: shuffle(opts), explain: o.explain || ''};
  }
  const distinctDigits = L => { let d; do { d = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, L); } while (!d[0]); return d; };
  const noCarryAdd = (a, b) => { let r = 0, m = 1; while (a || b) { r += ((a % 10 + b % 10) % 10) * m; a = Math.floor(a / 10); b = Math.floor(b / 10); m *= 10; } return r; };
  const noBorrowSub = (a, b) => { let r = 0, m = 1; while (a || b) { r += Math.abs(a % 10 - b % 10) * m; a = Math.floor(a / 10); b = Math.floor(b / 10); m *= 10; } return r; };
  const roundLead = x => { const p = 10 ** Math.max(0, String(x).length - 2); return Math.round(x / p) * p; };
  const ROMAN = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  const toRoman = n => { let s = ''; for (const [a, b] of ROMAN) while (n >= a) { s += b; n -= a; } return s; };
  const additiveRoman = n => { let s = ''; for (const [a, b] of ROMAN.filter(x => x[1].length === 1)) while (n >= a) { s += b; n -= a; } return s; };
  const misreadRoman = s => [...s].reduce((t, c) => t + {M: 1000, D: 500, C: 100, L: 50, X: 10, V: 5, I: 1}[c], 0);
  const romanParts = n => { const out = []; for (const [a, b] of ROMAN) { let c = 0; while (n >= a) { c++; n -= a; } if (c) out.push([b.repeat(c), a * c]); } return out; };
  const factorsOf = n => { const f = []; for (let i = 1; i <= n; i++) if (n % i === 0) f.push(i); return f; };
  const isPrime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  const smallFactor = n => { for (let i = 2; i * i <= n; i++) if (n % i === 0) return i; return n; };
  const hm = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
  const hm24 = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  const dur = m => m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ' ' + (m % 60) + ' min' : ''}` : `${m} min`;
  const countOn = (a, b) => {
    const nextH = Math.ceil(a / 60) * 60, parts = [];
    if (b <= nextH || b - a < 60) return `${hm24(a)} to ${hm24(b)} is ${dur(b - a)}.`;
    if (nextH > a) parts.push(`${hm24(a)} → ${hm24(nextH)} is ${nextH - a} min`);
    const lastH = Math.floor(b / 60) * 60;
    if (lastH > nextH) parts.push(`${hm24(nextH)} → ${hm24(lastH)} is ${dur(lastH - nextH)}`);
    if (b > lastH) parts.push(`${hm24(lastH)} → ${hm24(b)} is ${b - lastH} min`);
    return `Count on: ${parts.join(', ')}. Altogether ${dur(b - a)}.`;
  };

  // ---------- pictures for some questions ----------
  const SV = (w, h, body) => `<svg class="qv" viewBox="0 0 ${w} ${h}" role="img">${body}</svg>`;
  const lbl = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" class="ql">${t}</text>`;
  function shapeSVG(W, H, cw, ch, labels, unit) {
    // A rectangle (cw = 0) or an L-shape with the top-right corner cut away. labels: which sides to show.
    const s = Math.min(160 / W, 100 / H), x0 = 46, y0 = 18, X = v => x0 + v * s, Y = v => y0 + v * s;
    const pts = cw ? [[0, 0], [W - cw, 0], [W - cw, ch], [W, ch], [W, H], [0, H]] : [[0, 0], [W, 0], [W, H], [0, H]];
    let b = `<polygon points="${pts.map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}" class="qshape"/>`;
    const L = {
      bottom: [X(W / 2), Y(H) + 17, W], left: [X(0) - 6, Y(H / 2) + 5, H, 'end'],
      top: [X(cw ? (W - cw) / 2 : W / 2), Y(0) - 6, cw ? W - cw : W], right: [X(W) + 6, Y(cw ? (ch + H) / 2 : H / 2) + 5, cw ? H - ch : H, 'start'],
      innerDown: [X(W - cw) + 5, Y(ch / 2) + 2, ch, 'start'], innerAcross: [X(W - cw / 2), Y(ch) - 6, cw],
    };
    labels.forEach(k => { const l = L[k]; b += lbl(l[0], l[1], l[2] + ' ' + unit, l[3]); });
    return SV(X(W) + 50, Y(H) + 26, b);
  }
  function angleSVG(deg, label) {
    const cx = 110, cy = 85, r = 70, a = -deg * Math.PI / 180, x2 = cx + r * Math.cos(a), y2 = cy + r * Math.sin(a), ar = 24;
    const ax = cx + ar * Math.cos(a), ay = cy + ar * Math.sin(a);
    const arc = deg === 90 ? `<path d="M${cx + 16} ${cy} V${cy - 16} H${cx}" class="qarc"/>` : `<path d="M${cx + ar} ${cy} A${ar} ${ar} 0 ${deg > 180 ? 1 : 0} 0 ${ax} ${ay}" class="qarc"/>`;
    return SV(220, 170, `<line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" class="qline"/><line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" class="qline"/>${arc}<circle cx="${cx}" cy="${cy}" r="4" class="qdot"/>${label ? lbl(cx + 40 * Math.cos(a / 2), cy + 40 * Math.sin(a / 2) + 5, label) : ''}`);
  }
  function linePointSVG(rays) {
    // rays: [{deg, label}] measured anticlockwise from the right; the labels sit between rays.
    const cx = 120, cy = 90, r = 72, sorted = rays.slice().sort((a, b) => a.deg - b.deg);
    let b = '';
    sorted.forEach(x => { const a = -x.deg * Math.PI / 180; b += `<line x1="${cx}" y1="${cy}" x2="${cx + r * Math.cos(a)}" y2="${cy + r * Math.sin(a)}" class="qline"/>`; });
    sorted.forEach((x, i) => {
      if (!x.label) return;
      const nx = sorted[(i + 1) % sorted.length], end = i + 1 < sorted.length ? nx.deg : nx.deg + 360, mid = -(x.deg + end) / 2 * Math.PI / 180;
      b += lbl(cx + 38 * Math.cos(mid), cy + 38 * Math.sin(mid) + 5, x.label);
    });
    return SV(240, 175, b + `<circle cx="${cx}" cy="${cy}" r="4" class="qdot"/>`);
  }
  function gridSVG(points) {
    const s = 17, o = 26, n = 10;
    let b = '';
    for (let i = 0; i <= n; i++) {
      b += `<line x1="${o + i * s}" y1="${o}" x2="${o + i * s}" y2="${o + n * s}" class="qgrid"/><line x1="${o}" y1="${o + i * s}" x2="${o + n * s}" y2="${o + i * s}" class="qgrid"/>`;
      b += `<text x="${o + i * s}" y="${o + n * s + 14}" text-anchor="middle" class="qs">${i}</text><text x="${o - 7}" y="${o + (n - i) * s + 4}" text-anchor="end" class="qs">${i}</text>`;
    }
    b += `<line x1="${o}" y1="${o + n * s}" x2="${o + n * s}" y2="${o + n * s}" class="qline" style="stroke-width:2"/><line x1="${o}" y1="${o}" x2="${o}" y2="${o + n * s}" class="qline" style="stroke-width:2"/>`;
    points.forEach(p => { b += `<circle cx="${o + p.x * s}" cy="${o + (n - p.y) * s}" r="5.5" class="qpt" style="fill:${p.c || '#ff6b5b'}"/>${lbl(o + p.x * s + 9, o + (n - p.y) * s - 7, p.n, 'start')}`; });
    return SV(o * 2 + n * s, o * 2 + n * s, b);
  }
  function graphSVG(labels, vals, max) {
    const w = 260, h = 170, ox = 36, oy = 14, gw = 210, gh = 120, X = i => ox + 10 + i * (gw - 20) / (vals.length - 1), Y = v => oy + gh - v / max * gh;
    let b = '';
    for (let v = 0; v <= max; v += 5) b += `<line x1="${ox}" y1="${Y(v)}" x2="${ox + gw}" y2="${Y(v)}" class="${v % 10 ? 'qgrid' : 'qgrid2'}"/>${v % 10 ? '' : `<text x="${ox - 5}" y="${Y(v) + 4}" text-anchor="end" class="qs">${v}</text>`}`;
    labels.forEach((l, i) => { b += `<text x="${X(i)}" y="${oy + gh + 15}" text-anchor="middle" class="qs">${l}</text>`; });
    b += `<polyline points="${vals.map((v, i) => X(i) + ',' + Y(v)).join(' ')}" class="qgl"/>`;
    vals.forEach((v, i) => { b += `<circle cx="${X(i)}" cy="${Y(v)}" r="4" class="qpt"/>`; });
    b += `<line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy + gh}" class="qline" style="stroke-width:2"/><line x1="${ox}" y1="${oy + gh}" x2="${ox + gw}" y2="${oy + gh}" class="qline" style="stroke-width:2"/>`;
    b += `<text x="10" y="${oy + gh / 2}" transform="rotate(-90 10 ${oy + gh / 2})" text-anchor="middle" class="qs">°C</text>`;
    return SV(w, h, b);
  }
  function cuboidSVG(l, w, h) {
    // Isometric stack of 1 cm cubes.
    const s = Math.min(15, 120 / (l + w + h)), cx = 125, cy = 30 + h * s, c30 = Math.cos(Math.PI / 6), sn = 0.5;
    const pt = (x, y, z) => [cx + (x - y) * s * c30, cy + (x + y) * s * sn - z * s];
    const poly = (ps, cl) => `<polygon points="${ps.map(p => p.join(',')).join(' ')}" class="${cl}"/>`;
    let b = poly([pt(0, 0, h), pt(l, 0, h), pt(l, w, h), pt(0, w, h)], 'qtop') + poly([pt(0, w, 0), pt(l, w, 0), pt(l, w, h), pt(0, w, h)], 'qfront') + poly([pt(l, 0, 0), pt(l, w, 0), pt(l, w, h), pt(l, 0, h)], 'qside');
    const ln = (a, c) => `<line x1="${a[0]}" y1="${a[1]}" x2="${c[0]}" y2="${c[1]}" class="qcube"/>`;
    for (let i = 1; i < l; i++) { b += ln(pt(i, 0, h), pt(i, w, h)) + ln(pt(i, w, 0), pt(i, w, h)); }
    for (let j = 1; j < w; j++) { b += ln(pt(0, j, h), pt(l, j, h)) + ln(pt(l, j, 0), pt(l, j, h)); }
    for (let k = 1; k < h; k++) { b += ln(pt(0, w, k), pt(l, w, k)) + ln(pt(l, 0, k), pt(l, w, k)); }
    return SV(250, cy + (l + w) * s * sn + 12, b);
  }

  // ---------- the topics ----------
  const T = {};

  // ===== Number and place value =====
  T.pv = {name: 'Place value', strand: 'number', gen(t) {
    if (t === 3 && Math.random() < 0.5) {
      const d = [R(1, 9), R(1, 9), R(0, 9), R(1, 9), R(0, 9), R(1, 9)]; d[R(2, 4)] = 0;
      const n = Number(d.join('')), parts = d.map((x, i) => x * 10 ** (5 - i)).filter(x => x);
      const z = d.indexOf(0), sw = d.slice(); [sw[z], sw[z + 1]] = [sw[z + 1], sw[z]];
      return build('pv', {q: `Which number is <b>${parts.map(NUM).join(' + ')}</b>?`, ans: n,
        wrong: [Number(d.filter(x => x).join('')), Number(sw.join('')), n * 10, n + 10 ** (5 - z)],
        explain: `Put each part in its place and use 0 as a place holder where a place is empty: ${NUM(n)}.`});
    }
    const L = t + 3, d = distinctDigits(L), n = Number(d.join(''));
    const choices = d.map((x, i) => i).filter(i => d[i]), p = pick(choices.slice(t === 1 ? 0 : 1)), k = L - 1 - p, v = d[p] * 10 ** k;
    return build('pv', {q: `What is the value of the digit <b>${d[p]}</b> in <b>${NUM(n)}</b>?`, ans: v,
      wrong: [d[p] * 10 ** (k + 1), k ? d[p] * 10 ** (k - 1) : d[p] * 100, k > 1 ? d[p] : d[p] * 10 ** (k + 2), d[p] * 10 ** (k + 2)],
      explain: `The ${d[p]} is in the <b>${PLACE[10 ** k]}</b> place, so it is worth ${NUM(v)}.`});
  }};

  T.round = {name: 'Rounding', strand: 'number', gen(t) {
    let n, p;
    if (t === 1) { n = R(1001, 9999); p = pick([10, 100]); }
    else if (t === 2) { n = R(10001, 99999); p = pick([100, 1000]); }
    else { n = R(100001, 999999); p = pick([1000, 10000, 100000]); }
    if (n % p === 0) n += R(1, p - 1);
    const ans = Math.round(n / p) * p, down = Math.floor(n / p) * p, other = ans === down ? down + p : down;
    const q2 = p === 10 ? 100 : p / 10, dig = Math.floor(n / (p / 10)) % 10;
    return build('round', {q: `Round <b>${NUM(n)}</b> to the nearest <b>${NUM(p)}</b>.`, ans,
      wrong: [other, Math.round(n / q2) * q2, Math.round(n / (p * 10)) * p * 10, ans + p],
      explain: `Look at the ${PLACE[p / 10]} digit: it is <b>${dig}</b>. ${dig >= 5 ? '5 or more, so round up' : 'Less than 5, so round down'} to ${NUM(ans)}.`});
  }};

  T.neg = {name: 'Negative numbers', strand: 'number', gen(t) {
    const C = v => NUM(v) + '°C';
    if (t === 3 && Math.random() < 0.5) {
      const a = R(-15, -2), b = R(2, 15), ans = b - a;
      return build('neg', {q: `What is the difference between <b>${C(a)}</b> and <b>${C(b)}</b>?`, ans, fmt: v => NUM(v) + '°C', wrong: [b + a, Math.abs(b + a) + 1, ans + 1, ans - 2],
        explain: `From ${C(a)} up to 0°C is ${-a}°, then up to ${C(b)} is ${b}° more. ${-a} + ${b} = ${ans}°C.`});
    }
    let a, b, up;
    if (t === 1) { up = Math.random() < 0.5; a = up ? R(-9, -2) : R(-2, 6); b = R(2, 8); }
    else if (t === 2) { up = Math.random() < 0.6; a = up ? R(-14, -4) : R(2, 9); b = R(a < 0 ? -a + 2 : a + 2, a < 0 ? -a + 12 : a + 12); }
    else { up = false; a = R(-12, -3); b = R(5, 20); }
    const ans = up ? a + b : a - b;
    const why = up ? (a < 0 && ans > 0 ? `From ${C(a)} up to 0°C is ${-a}°, then ${b + a}° more takes you to ${C(ans)}.` : `Count up ${b} from ${C(a)} to reach ${C(ans)}.`)
      : (a > 0 && ans < 0 ? `From ${C(a)} down to 0°C is ${a}°, then ${b - a}° more takes you to ${C(ans)}.` : `Count down ${b} from ${C(a)} to reach ${C(ans)}.`);
    return build('neg', {q: `It is <b>${C(a)}</b> in the valley. The temperature ${up ? 'rises' : 'falls'} by <b>${b}°</b>. What is it now?`, ans, fmt: C,
      wrong: [-ans, up ? a - b : a + b, ans + (Math.random() < 0.5 ? 1 : -1), -a + (up ? b : -b)], explain: why});
  }};

  T.roman = {name: 'Roman numerals', strand: 'number', gen(t) {
    const year = t === 3 && Math.random() < 0.5, n = t === 1 ? pick([4, 9, 14, 19, R(4, 20)]) : t === 2 ? pick([R(21, 100), 40 + R(0, 9), 90 + R(0, 9)]) : year ? R(1950, 2026) : R(101, 1000);
    const r = toRoman(n), nf = v => year ? String(v) : NUM(v);
    const explain = `${r} = ${romanParts(n).map(p => `${p[0]} (${p[1]})`).join(' + ')} = ${nf(n)}. A smaller numeral <i>before</i> a bigger one is taken away: IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900.`;
    if (Math.random() < 0.5) return build('roman', {q: year ? `A sign says it was built in <b>${r}</b>. What year is that?` : `What number is <b>${r}</b>?`, ans: n, fmt: nf, wrong: [misreadRoman(r), n + 1, n - 1, n + 10, n - 10], explain});
    return build('roman', {q: `How do you write <b>${nf(n)}</b> in Roman numerals?`, ans: r, fmt: id, wrong: [additiveRoman(n), toRoman(n + 1), toRoman(n - 1), toRoman(n + 10), toRoman(n - 10)], explain});
  }};

  T.tenmore = {name: 'Powers of 10 more or less', strand: 'number', gen(t) {
    const [lo, hi, ps] = t === 1 ? [1000, 9999, [10, 100]] : t === 2 ? [10000, 99999, [1000, 100]] : [100000, 899999, [10000, 100000]];
    const p = pick(ps); let n = R(lo, hi), more = Math.random() < 0.5;
    if (Math.random() < 0.4) n = n - (Math.floor(n / p) % 10) * p + (more ? 9 : 0) * p;  // make it cross into the next place
    if (!more && n - p < 0) more = true;
    const ans = more ? n + p : n - p, crosses = Math.floor(n / (p * 10)) !== Math.floor(ans / (p * 10));
    return build('tenmore', {q: `What is <b>${NUM(p)} ${more ? 'more' : 'less'}</b> than <b>${NUM(n)}</b>?`, ans,
      wrong: [more ? n + p * 10 : n - p * 10, more ? n + p / 10 : n - p / 10, more ? n - p : n + p, ans + p * (more ? 1 : -1)],
      explain: crosses ? `The ${PLACE[p]} digit goes ${more ? 'past 9' : 'below 0'}, so the next place changes too: ${NUM(n)} ${more ? '+' : '−'} ${NUM(p)} = ${NUM(ans)}.` : `Only the ${PLACE[p]} digit changes: ${NUM(n)} ${more ? '+' : '−'} ${NUM(p)} = ${NUM(ans)}.`});
  }};

  T.compare = {name: 'Comparing numbers', strand: 'number', gen(t) {
    const L = t + 3, d = distinctDigits(L), set = new Set([Number(d.join(''))]);
    let g = 0;
    while (set.size < 4 && g++ < 100) {
      const e = d.slice(), i = R(1, L - 1), j = R(1, L - 1);
      if (Math.random() < 0.6) [e[i], e[j]] = [e[j], e[i]]; else e[i] = (e[i] + pick([1, 9])) % 10;
      set.add(Number(e.join('')));
    }
    const nums = [...set], big = Math.random() < 0.5, ans = big ? Math.max(...nums) : Math.min(...nums);
    return build('compare', {q: `Which number is the <b>${big ? 'greatest' : 'smallest'}</b>?`, ans, wrong: nums.filter(x => x !== ans),
      explain: `Compare the digits from the left. The first place where they are different decides it. In order: ${nums.sort((a, b) => a - b).map(NUM).join(' < ')}.`});
  }};

  // ===== Addition and subtraction =====
  const CONTEXT_ADD = [['visitors came to the hot spring on Saturday', 'on Sunday', 'How many visitors altogether?'], ['steps on the river path', 'steps on the hill path', 'How many steps altogether?'], ['yuzus were picked in June', 'in July', 'How many yuzus altogether?']];
  T.add = {name: 'Adding big numbers', strand: 'addsub', gen(t) {
    const [a, b] = t === 1 ? [R(120, 899), R(110, 899)] : t === 2 ? [R(1200, 8999), R(1100, 8999)] : [R(12000, 89999), R(11000, 59999)], ans = a + b;
    const c = pick(CONTEXT_ADD), word = t > 1 && Math.random() < 0.35;
    return build('add', {q: word ? `<b>${NUM(a)}</b> ${c[0]} and <b>${NUM(b)}</b> ${c[1]}. ${c[2]}` : `<b>${NUM(a)} + ${NUM(b)}</b> = ?`, ans,
      wrong: [noCarryAdd(a, b), ans + 10, ans - 10, ans + 100, ans - 100, ans + 1000],
      explain: `Add the columns from the right, carrying when a column makes 10 or more: ${NUM(a)} + ${NUM(b)} = ${NUM(ans)}. Check by estimating: about ${NUM(roundLead(a))} + ${NUM(roundLead(b))} = ${NUM(roundLead(a) + roundLead(b))}.`});
  }};

  T.sub = {name: 'Subtracting big numbers', strand: 'addsub', gen(t) {
    let a, b, g = 0;
    do {
      if (t === 1) { a = R(400, 999); b = R(105, a - 50); } else if (t === 2) { a = R(3000, 9999); b = R(1050, a - 500); } else { a = R(30000, 99999); b = R(10500, a - 2000); }
    } while (noBorrowSub(a, b) === a - b && g++ < 20);
    const ans = a - b, word = t > 1 && Math.random() < 0.35;
    return build('sub', {q: word ? `The Muddle hid <b>${NUM(b)}</b> of the valley's <b>${NUM(a)}</b> numbers. How many are still in place?` : `<b>${NUM(a)} − ${NUM(b)}</b> = ?`, ans,
      wrong: [noBorrowSub(a, b), ans + 10, ans - 10, ans + 100, ans - 100, ans + 1000],
      explain: `Subtract the columns from the right. If the top digit is smaller, exchange 1 from the next column. ${NUM(a)} − ${NUM(b)} = ${NUM(ans)}. Check with the inverse: ${NUM(ans)} + ${NUM(b)} = ${NUM(a)}.`});
  }};

  T.missing = {name: 'Missing numbers', strand: 'addsub', gen(t) {
    let total, a;
    if (t === 1) { total = R(3, 10) * 100; a = R(110, total - 40); }
    else if (t === 2) { total = R(2, 9) * 1000; a = R(1050, total - 100); }
    else { a = R(2050, 9999); total = a + R(10500, 49999); }
    const form = R(0, 2), ans = total - a;
    if (t === 3 && form === 2) {
      return build('missing', {q: `<b>${BOX} − ${NUM(a)} = ${NUM(ans)}</b>`, ans: total, wrong: [ans - a, total + 10, total - 100, total + 1000],
        explain: `Use the inverse: the missing number is ${NUM(ans)} + ${NUM(a)} = ${NUM(total)}.`});
    }
    const q = form === 0 ? `${BOX} + ${NUM(a)} = ${NUM(total)}` : form === 1 ? `${NUM(a)} + ${BOX} = ${NUM(total)}` : `${NUM(total)} − ${BOX} = ${NUM(a)}`;
    return build('missing', {q: `<b>${q}</b>`, ans, wrong: [total + a, ans + 10, ans - 10, ans + 100, ans - 100],
      explain: `Use the inverse: ${NUM(total)} − ${NUM(a)} = ${NUM(ans)}.`});
  }};

  // ===== Multiplication and division =====
  T.tables = {name: 'Times tables and mental maths', strand: 'muldiv', gen(t) {
    let a = R(3, 12), b = R(3, 12), za = 0, zb = 0;
    if (t === 2) { if (Math.random() < 0.5) za = 1; else { a = pick([11, 12]); } }
    if (t === 3) { if (Math.random() < 0.5) za = 2; else { za = 1; zb = 1; } a = R(2, 9); b = R(3, 9); }
    const A = a * 10 ** za, Bv = b * 10 ** zb, ans = A * Bv, z = za + zb;
    if (Math.random() < 0.3) {
      return build('tables', {q: `<b>${NUM(ans)} ÷ ${NUM(A)}</b> = ?`, ans: Bv, wrong: [Bv + 1, Bv - 1, Bv * 10, b + 2],
        explain: `Think of the times table fact: ${a} × ${b} = ${a * b}${z ? `, then sort out the zeros: ${NUM(A)} × ${NUM(Bv)} = ${NUM(ans)}` : ''}. So ${NUM(ans)} ÷ ${NUM(A)} = ${NUM(Bv)}.`});
    }
    return build('tables', {q: `<b>${NUM(A)} × ${NUM(Bv)}</b> = ?`, ans, wrong: [ans * 10, ans / 10, A * (Bv + 10 ** zb), (A + 10 ** za) * Bv, A * (Bv - 10 ** zb)],
      explain: z ? `Use the fact ${a} × ${b} = ${a * b}, then multiply by ${NUM(10 ** z)}: ${NUM(ans)}.` : `${a} × ${b} = ${ans}. Tip: ${a} × ${b} is the same as ${b} × ${a}.`});
  }};

  T.mult = {name: 'Written multiplication', strand: 'muldiv', gen(t) {
    let a, b;
    if (t === 1) { a = R(23, 98); b = R(3, 9); } else if (t === 2) { a = Math.random() < 0.6 ? R(123, 987) : R(1012, 2499); b = R(3, 8); } else { if (Math.random() < 0.6) { a = R(23, 89); b = R(13, 49); } else { a = R(112, 349); b = R(12, 29); } }
    const ans = a * b;
    let explain;
    if (b < 10) {
      const parts = String(a).split('').map((d, i, s) => Number(d) * 10 ** (s.length - 1 - i)).filter(x => x);
      explain = `Partition ${NUM(a)}: ${parts.map(p => `${NUM(p)} × ${b} = ${NUM(p * b)}`).join(', ')}. Add them: ${NUM(ans)}.`;
    } else {
      const tens = Math.floor(b / 10) * 10, ones = b % 10;
      explain = `Split ${b} into ${tens} and ${ones}: ${NUM(a)} × ${tens} = ${NUM(a * tens)} and ${NUM(a)} × ${ones} = ${NUM(a * ones)}. Add them: ${NUM(ans)}.`;
    }
    const wrong = b >= 10 ? [a * (b % 10) + a * Math.floor(b / 10), ans + 10 * a, ans - a, ans + 100] : [ans + 10, ans - 10, ans + a, ans - a, (a + 1) * b];
    return build('mult', {q: `<b>${NUM(a)} × ${b}</b> = ?`, ans, wrong, explain});
  }};

  T.div = {name: 'Division and remainders', strand: 'muldiv', gen(t) {
    const d = R(3, 9);
    if (t === 3 || (t === 2 && Math.random() < 0.3)) {
      const q = t === 3 ? R(25, Math.floor(9999 / d) - 5) : R(14, 99), r = R(1, d - 1), n = q * d + r, f = ([a, b]) => `${NUM(a)} r ${b}`;
      const word = Math.random() < 0.4;
      return build('div', {q: word ? `<b>${NUM(n)}</b> yuzus are shared equally between <b>${d}</b> capybaras. How many does each get, and how many are left over?` : `<b>${NUM(n)} ÷ ${d}</b> = ?`,
        ans: [q, r], fmt: f, key: f, wrong: [[q, r + 1 < d ? r + 1 : r - 1], [q + 1, r], [q - 1, r], [q, d - r], [q + 10, r]],
        explain: `${d} × ${NUM(q)} = ${NUM(q * d)}, and ${NUM(n)} − ${NUM(q * d)} = ${r} left over. So it's ${NUM(q)} remainder ${r}.`});
    }
    const q = t === 1 ? R(12, 30) : R(Math.ceil(100 / d) + 1, Math.floor(999 / d)), n = q * d;
    return build('div', {q: `<b>${NUM(n)} ÷ ${d}</b> = ?`, ans: q, wrong: [q + 1, q - 1, q + 10, q - 10, n - d],
      explain: `Short division: share each digit by ${d}, carrying any remainder into the next digit. Check: ${d} × ${NUM(q)} = ${NUM(n)}.`});
  }};

  T.x10 = {name: '× and ÷ by 10, 100, 1000', strand: 'muldiv', gen(t) {
    let n, k, times = Math.random() < 0.5;
    if (t === 1) { k = R(1, 2); n = times ? R(3, 99) : R(2, 90) * 10 ** k; }
    else if (t === 2) { if (times) { k = 3; n = R(2, 99); } else { k = R(1, 2); n = k === 1 ? R(11, 99) : R(101, 999); } }
    else { if (times) { k = R(2, 3); n = pick([R(11, 99) / 10, R(11, 99) / 100, R(1, 9) / 100]); } else { k = R(2, 3); n = pick([R(1, 9), R(11, 99), R(11, 99) / 10]); } }
    const p = 10 ** k, ans = times ? n * p : n / p;
    return build('x10', {q: `<b>${D(n)} ${times ? '×' : '÷'} ${NUM(p)}</b> = ?`, ans, fmt: D,
      wrong: [times ? n * p * 10 : n / p / 10, times ? n * p / 10 : n / p * 10, times ? n * p * 100 : n / p / 100, times ? n / p : n * p],
      explain: `${times ? 'Multiplying' : 'Dividing'} by ${NUM(p)} moves every digit <b>${k} place${k > 1 ? 's' : ''} to the ${times ? 'left' : 'right'}</b>: ${D(n)} ${times ? '×' : '÷'} ${NUM(p)} = ${D(ans)}.`});
  }};

  T.factors = {name: 'Factors', strand: 'muldiv', gen(t) {
    if (t === 1) {
      const n = pick([12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48]), fs = factorsOf(n).filter(f => f > 1 && f < n), f = pick(fs);
      const non = shuffle([...Array(14)].map((_, i) => i + 2).filter(x => n % x));
      return build('factors', {q: `Which number is a <b>factor</b> of <b>${n}</b>?`, ans: f, wrong: non, explain: `${f} × ${n / f} = ${n}, so ${f} is a factor of ${n}. A factor divides into a number exactly.`});
    }
    if (t === 2) {
      if (Math.random() < 0.5) {
        const n = pick([12, 16, 18, 20, 24, 28, 30, 36, 40, 48]), fs = factorsOf(n), pairs = fs.filter(f => f * f <= n).map(f => `${f} × ${n / f}`);
        return build('factors', {q: `How many <b>factors</b> does <b>${n}</b> have?`, ans: fs.length, wrong: [fs.length - 1, fs.length + 1, fs.length - 2, fs.length + 2],
          explain: `Find the factor pairs: ${pairs.join(', ')}. That gives ${fs.length} factors: ${fs.join(', ')}.`});
      }
      const n = pick([48, 54, 60, 64, 72, 84, 90, 96]), fs = factorsOf(n).filter(f => f > 1 && f < n), non = shuffle([7, 9, 11, 13, 14, 15, 16, 18, 21, 22, 25, 26, 28].filter(x => n % x && x < n))[0];
      return build('factors', {q: `Which number is <b>NOT</b> a factor of <b>${n}</b>?`, ans: non, wrong: shuffle(fs.filter(f => f > 2)),
        explain: `${n} ÷ ${non} doesn't divide exactly, so ${non} isn't a factor. The factors of ${n} are ${factorsOf(n).join(', ')}.`});
    }
    const [a, b] = pick([[12, 18], [16, 24], [18, 27], [20, 30], [24, 36], [28, 42], [30, 45], [36, 48], [40, 60], [18, 24]]);
    const common = factorsOf(a).filter(f => f > 1 && b % f === 0), c = pick(common);
    const onlyA = factorsOf(a).filter(f => f > 1 && b % f), onlyB = factorsOf(b).filter(f => f > 1 && a % f), neither = [5, 7, 11, 13].filter(x => a % x && b % x);
    return build('factors', {q: `Which number is a <b>common factor</b> of <b>${a}</b> and <b>${b}</b>?`, ans: c, wrong: [pick(onlyA), pick(onlyB), pick(neither), ...shuffle(onlyA.concat(onlyB))],
      explain: `${c} divides into both: ${a} ÷ ${c} = ${a / c} and ${b} ÷ ${c} = ${b / c}. The common factors of ${a} and ${b} are ${factorsOf(a).filter(f => b % f === 0).join(', ')}.`});
  }};

  T.multiples = {name: 'Multiples', strand: 'muldiv', gen(t) {
    if (t === 3) {
      const [a, b] = pick([[4, 6], [3, 4], [6, 8], [4, 10], [6, 9], [5, 6], [3, 8]]), l = lcm(a, b), c = l * R(1, 3);
      const onlyA = shuffle([...Array(12)].map((_, i) => a * (i + 1)).filter(x => x % b)), onlyB = shuffle([...Array(12)].map((_, i) => b * (i + 1)).filter(x => x % a));
      return build('multiples', {q: `Which number is a <b>common multiple</b> of <b>${a}</b> and <b>${b}</b>?`, ans: c, wrong: [onlyA[0], onlyB[0], a + b, onlyA[1], onlyB[1]],
        explain: `${c} is in both times tables: ${a} × ${c / a} = ${c} and ${b} × ${c / b} = ${c}.`});
    }
    const k = t === 1 ? R(3, 9) : pick([11, 12, 15, 20, 25]), m = k * R(t === 1 ? 3 : 4, 12);
    return build('multiples', {q: `Which number is a <b>multiple of ${k}</b>?`, ans: m,
      fill: () => { let x; do { x = m + pick([-1, 1]) * R(1, k + 6); } while (x % k === 0 || x < 2); return x; },
      explain: `${m} = ${k} × ${m / k}, so it's in the ${k} times table.`});
  }};

  T.primes = {name: 'Prime numbers', strand: 'muldiv', gen(t) {
    const lim = t === 1 ? 20 : t === 2 ? 50 : 100, ps = [...Array(lim)].map((_, i) => i + 1).filter(isPrime);
    const tricky = {1: [1, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20], 2: [9, 15, 21, 25, 27, 33, 35, 39, 45, 49, 1], 3: [51, 57, 63, 69, 77, 87, 91, 93, 49, 39, 81, 99]}[t];
    const why = c => c === 1 ? '1 has only one factor, so it isn\'t prime' : `${c} = ${smallFactor(c)} × ${c / smallFactor(c)}`;
    if (t > 1 && Math.random() < 0.45) {
      const c = pick(tricky.filter(x => x > 1));
      return build('primes', {q: `Which number is <b>NOT</b> prime?`, ans: c, wrong: shuffle(ps.filter(p => p > 10)),
        explain: `${why(c)}, so it isn't prime. A prime number has exactly two factors: 1 and itself.`});
    }
    const p = pick(ps.filter(x => t === 1 || x > 10)), wr = shuffle(tricky).slice(0, 3);
    return build('primes', {q: `Which is a <b>prime number</b>?`, ans: p, wrong: wr,
      explain: `${p} has exactly two factors: 1 and ${p}. The others aren't prime: ${wr.map(why).join('; ')}.`});
  }};

  T.squares = {name: 'Square and cube numbers', strand: 'muldiv', gen(t) {
    const sup = (n, e) => `${n}<sup>${e}</sup>`;
    if (t === 1) {
      const n = R(2, 10);
      return build('squares', {q: `What is <b>${sup(n, 2)}</b>${Math.random() < 0.5 ? ` (${n} squared)` : ''}?`, ans: n * n, wrong: [n * 2, n * n + n, (n + 1) * (n + 1), n * n - 1],
        explain: `${sup(n, 2)} means ${n} × ${n} = ${n * n}. It's a square number because ${n * n} dots make a ${n} by ${n} square.`});
    }
    if (t === 2) {
      if (Math.random() < 0.5) {
        const k = R(4, 12), s = k * k, non = shuffle([s - 1, s + 1, s + 2, s - 2, k * (k + 1), k * 10].filter(x => Math.sqrt(x) % 1));
        return build('squares', {q: `Which is a <b>square number</b>?`, ans: s, wrong: non, explain: `${s} = ${k} × ${k}, so it's a square number.`});
      }
      const n = R(2, 5);
      return build('squares', {q: `What is <b>${sup(n, 3)}</b> (${n} cubed)?`, ans: n ** 3, wrong: [n * 3, n * n, n ** 3 + n, (n + 1) ** 3],
        explain: `${sup(n, 3)} means ${n} × ${n} × ${n} = ${n * n} × ${n} = ${n ** 3}.`});
    }
    if (Math.random() < 0.5) {
      const a = R(2, 9), b = R(2, 4);
      return build('squares', {q: `What is <b>${sup(a, 2)} + ${sup(b, 3)}</b>?`, ans: a * a + b ** 3, wrong: [a * 2 + b * 3, a * a + b * b, a * a * b ** 3, a * a + b ** 3 + 2],
        explain: `${sup(a, 2)} = ${a * a} and ${sup(b, 3)} = ${b ** 3}. ${a * a} + ${b ** 3} = ${a * a + b ** 3}.`});
    }
    const c = pick([8, 27, 64, 125, 1000]);
    return build('squares', {q: `Which is a <b>cube number</b>?`, ans: c, wrong: shuffle([9, 16, 36, 49, 81, 30, 12, 100, 18]),
      explain: `${c} = ${Math.round(Math.cbrt(c))} × ${Math.round(Math.cbrt(c))} × ${Math.round(Math.cbrt(c))}, so it's a cube number.`});
  }};

  // ===== Fractions, decimals and percentages =====
  T.equiv = {name: 'Equivalent fractions', strand: 'fractions', gen(t) {
    if (t === 3) {
      let n, d; do { d = R(3, 10); n = R(1, d - 1); } while (gcd(n, d) !== 1);
      const k = R(2, 6), lit = ([a, b]) => a + '/' + b;
      return build('equiv', {q: `Write <b>${F(n * k, d * k)}</b> in its <b>simplest form</b>.`, ans: [n, d], fmt: ([a, b]) => F(a, b), key: lit,
        wrong: [[n + 1, d], [n, d + 1], [n * k, d], [n, d * k], [n * k - 1, d * k - 1]].filter(f => f[0] * d !== n * f[1]),
        fill: () => [R(1, 9), R(2, 12)], explain: `Divide the top and bottom by ${k}, the biggest number that goes into both: ${n * k} ÷ ${k} = ${n}, ${d * k} ÷ ${k} = ${d}.`});
    }
    const d = t === 1 ? R(2, 5) : R(3, 10), n = R(1, d - 1), k = t === 1 ? R(2, 4) : R(2, 6);
    if (t === 1 || Math.random() < 0.5) {
      return build('equiv', {q: `<b>${F(n, d)} = ${F(BOX, d * k)}</b>`, ans: n * k, wrong: [n + d * k - d, n * k + 1, n * (k + 1), n * k - 1],
        explain: `${d} × ${k} = ${d * k}, so multiply the top by ${k} too: ${n} × ${k} = ${n * k}. Whatever you do to the bottom, do to the top.`});
    }
    return build('equiv', {q: `<b>${F(n, d)} = ${F(n * k, BOX)}</b>`, ans: d * k, wrong: [d + n * k - n, d * k + 1, d * (k + 1), d * k - 1],
      explain: `${n} × ${k} = ${n * k}, so multiply the bottom by ${k} too: ${d} × ${k} = ${d * k}.`});
  }};

  T.fcomp = {name: 'Comparing fractions', strand: 'fractions', gen(t) {
    let fr = [], g = 0, mode = t === 1 ? pick(['same', 'unit']) : 'family';
    const fam = pick([[2, 4, 8], [3, 6, 12], [5, 10], [2, 4, 8, 16], [3, 9], [4, 8, 12]]);
    while (fr.length < 4 && g++ < 200) {
      let f;
      if (mode === 'same') { const d = fr[0] ? fr[0][1] : R(5, 12); f = [R(1, d - 1), d]; }
      else if (mode === 'unit') f = [1, R(2, 12)];
      else { const d = pick(fam); f = [R(1, t === 3 ? d * 2 + d - 1 : d - 1), d]; }
      if (!fr.some(x => fkey(x) === fkey(f))) fr.push(f);
    }
    const big = Math.random() < 0.6, sorted = fr.slice().sort((a, b) => a[0] / a[1] - b[0] / b[1]), ans = big ? sorted[3] : sorted[0];
    const L = fr.reduce((l, f) => lcm(l, f[1]), 1), show = t === 3 ? fMix : ([a, b]) => F(a, b);
    const explain = mode === 'unit' ? `With unit fractions, the <b>bigger</b> the denominator, the <b>smaller</b> each piece. So ${F(1, ans[1])} is the ${big ? 'biggest' : 'smallest'}.`
      : mode === 'same' ? `The denominators are the same, so compare the numerators. ${F(ans[0], ans[1])} is the ${big ? 'biggest' : 'smallest'}.`
        : `Change them all to ${L}ths: ${fr.map(f => `${show(f)} = ${F(f[0] * L / f[1], L)}`).join(', ')}. ${show(ans)} is the ${big ? 'biggest' : 'smallest'}.`;
    return build('fcomp', {q: `Which fraction is the <b>${big ? 'biggest' : 'smallest'}</b>?`, ans, fmt: show, key: fkey, wrong: fr.filter(f => f !== ans), explain});
  }};

  T.mixedimp = {name: 'Mixed numbers and improper fractions', strand: 'fractions', gen(t) {
    const d = t === 3 ? R(5, 12) : R(2, 6), w = t === 3 ? R(3, 9) : R(1, 3), n = R(1, d - 1), imp = w * d + n, lit = x => JSON.stringify(x);
    if (t === 1 || (t === 3 && Math.random() < 0.5)) {
      return build('mixedimp', {q: `Write <b>${F(imp, d)}</b> as a mixed number.`, ans: [w, n, d], fmt: ([a, b, c]) => M(a, b, c), key: lit,
        wrong: [[w + 1, n, d], n + 1 < d ? [w, n + 1, d] : [w, n - 1 || 1, d], w > 1 ? [w - 1, n, d] : [w + 2, n, d], [n, w < d ? w : 1, d], [w, d - n, d]].filter(x => x[1] > 0 && x[1] < x[2]),
        fill: () => [R(1, 9), R(1, d - 1), d],
        explain: `${imp} ÷ ${d} = ${w} remainder ${n}. That's ${w} whole${w > 1 ? 's' : ''} and ${F(n, d)} left: ${M(w, n, d)}.`});
    }
    return build('mixedimp', {q: `Write <b>${M(w, n, d)}</b> as an improper fraction.`, ans: [imp, d], fmt: ([a, b]) => F(a, b), key: lit,
      wrong: [[w * n + d, d], [w + n, d], [w * d, d], [imp + 1, d], [imp, d + 1]], fill: () => [imp + R(2, 9), d],
      explain: `${w} whole${w > 1 ? 's' : ''} = ${F(w * d, d)}. Add the ${F(n, d)}: ${w * d} + ${n} = ${imp}, so it's ${F(imp, d)}.`});
  }};

  T.fadd = {name: 'Adding and subtracting fractions', strand: 'fractions', gen(t) {
    const plus = Math.random() < 0.6;
    if (t === 1) {
      const d = R(5, 12); let a = R(1, d - 2), b = R(1, d - 1 - a); if (!plus && a <= b) [a, b] = [b + 1, a]; if (!plus && a >= d) a = d - 1;
      const ans = plus ? a + b : a - b;
      return build('fadd', {q: `<b>${F(a, d)} ${plus ? '+' : '−'} ${F(b, d)}</b> = ?`, ans: [ans, d], fmt: fH, key: fkey,
        wrong: [[ans, plus ? 2 * d : 0], [ans + 1, d], [ans - 1 || ans + 2, d], [plus ? a - b : a + b, d], [ans, d + 1]].filter(x => x[0] > 0 && x[1] > 0), fill: () => [R(1, 9), d],
        explain: `The denominators are the same, so just ${plus ? 'add' : 'subtract'} the numerators: ${a} ${plus ? '+' : '−'} ${b} = ${ans}. The denominator stays ${d}${plus ? ' (never add the denominators!)' : ''}.`});
    }
    const d1 = R(2, 6), k = R(2, 3), d2 = d1 * k;
    let a, b, g = 0;
    do { a = R(1, d1 - 1); b = R(1, d2 - 1); g++; } while (g < 50 && (t === 2 ? (plus ? a * k + b >= d2 : a * k <= b) : (plus ? a * k + b <= d2 : false)));
    if (t === 3 && !plus) {
      const w = R(1, 3), big = w * d2 + a * k, n2 = b + (b > a * k ? 0 : 0), ans = big - n2;
      return build('fadd', {q: `<b>${M(w, a, d1)} − ${F(n2, d2)}</b> = ?`, ans: [ans, d2], fmt: fMix, key: fkey,
        wrong: [[big - n2 + d2, d2], [w * d1 + a - n2 > 0 ? w * d1 + a - n2 : big, d1], [ans - 1, d2], [ans + 1, d2]].filter(x => x[0] > 0),
        fill: () => [ans + R(2, 6), d2],
        explain: `Change ${M(w, a, d1)} to ${d2}ths: ${M(w, a * k, d2)} = ${F(big, d2)}. Then ${big} − ${n2} = ${ans}, so ${F(ans, d2)} = ${fMix([ans, d2])}.`});
    }
    const ans = plus ? a * k + b : a * k - b;
    const show = t === 3 ? fMix : fH;
    return build('fadd', {q: `<b>${F(a, d1)} ${plus ? '+' : '−'} ${F(b, d2)}</b> = ?`, ans: [ans, d2], fmt: show, key: fkey,
      wrong: [[plus ? a + b : Math.abs(a - b) || 1, plus ? d1 + d2 : Math.abs(d2 - d1)], [plus ? a + b : Math.abs(a - b) || 1, d2], [ans + 1, d2], [ans - 1, d2]].filter(x => x[0] > 0 && x[1] > 0),
      fill: () => [R(1, 2 * d2), d2],
      explain: `Make the denominators the same: ${F(a, d1)} = ${F(a * k, d2)}. Then ${plus ? 'add' : 'subtract'} the numerators: ${a * k} ${plus ? '+' : '−'} ${b} = ${ans}, so the answer is ${show([ans, d2])}.`});
  }};

  T.fof = {name: 'Fractions of amounts', strand: 'fractions', gen(t) {
    if (t === 3) {
      let d, n, w; do { d = R(3, 8); n = R(1, d - 1); w = R(2, 7); } while ((n * w) % d === 0 || n * w < d);
      return build('fof', {q: `<b>${F(n, d)} × ${w}</b> = ?`, ans: [n * w, d], fmt: fMix, key: fkey,
        wrong: [[n * w, d * w], [n, d * w], [n + w, d], [Math.floor(n * w / d), 1], [n * w + 1, d]], fill: () => [R(d + 1, 4 * d), d],
        explain: `Multiply the numerator by ${w}: ${n} × ${w} = ${n * w}. So it's ${F(n * w, d)}, which is ${fMix([n * w, d])}.`});
    }
    const d = t === 1 ? R(2, 10) : R(3, 10), n = t === 1 ? 1 : R(2, d - 1), unit = R(t === 1 ? 2 : 3, 12), amt = d * unit, ans = n * unit;
    const word = Math.random() < 0.4;
    return build('fof', {q: word ? `There are <b>${amt}</b> lily pads on the pond. Frogs are sitting on <b>${F(n, d)}</b> of them. How many have frogs?` : `What is <b>${F(n, d)} of ${amt}</b>?`, ans,
      wrong: [unit, amt - ans, ans + 1, ans - 1, ans + d],
      explain: n === 1 ? `To find ${F(1, d)}, divide by ${d}: ${amt} ÷ ${d} = ${unit}.` : `Divide by the denominator, then multiply by the numerator: ${amt} ÷ ${d} = ${unit}, and ${unit} × ${n} = ${ans}.`});
  }};

  T.dpv = {name: 'Decimal place value', strand: 'fractions', gen(t) {
    const names = ['tenths', 'hundredths', 'thousandths'];
    if (t === 3) {
      const w = R(0, 9), ds = [R(0, 9), R(0, 9), R(1, 9)]; if (!ds.includes(0) && Math.random() < 0.6) ds[R(0, 1)] = 0;
      const val = (w * 1000 + ds[0] * 100 + ds[1] * 10 + ds[2]) / 1000, parts = [w, ...ds.map((x, i) => x / 10 ** (i + 1))].filter(x => x);
      const nz = ds.filter(x => x).join('');
      return build('dpv', {q: `<b>${parts.map(D).join(' + ')}</b> = ?`, ans: val, fmt: D,
        wrong: [w + Number('0.' + nz), w + Number('0.' + nz) / 10, Number(w + '' + nz) / 10, val + 0.1, val + 1],
        explain: `Put each part in its place, using 0 where a place is empty: ${D(w)} ones, ${ds[0]} tenths, ${ds[1]} hundredths, ${ds[2]} thousandths = ${D(val)}.`});
    }
    const dp = t === 1 ? 2 : 3, digits = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, dp + 1), x = Number(digits[0] + '.' + digits.slice(1).join(''));
    const i = t === 1 ? R(0, 1) : R(0, 2), dig = digits[i + 1], v = dig / 10 ** (i + 1);
    return build('dpv', {q: `What is the value of the digit <b>${dig}</b> in <b>${D(x)}</b>?`, ans: v, fmt: D, wrong: [dig / 10 ** (i + 2), dig / 10 ** (i || 2), dig, dig * 10, dig / 1000],
      explain: `The ${dig} is in the <b>${names[i]}</b> place, so it's worth ${dig} ${names[i]} = ${D(v)}.`});
  }};

  T.dfrac = {name: 'Decimals and fractions', strand: 'fractions', gen(t) {
    const lit = x => String(x), FR = ([a, b]) => F(a, b);
    const common = [[1, 2, 0.5], [1, 4, 0.25], [3, 4, 0.75], [1, 5, 0.2], [2, 5, 0.4], [3, 5, 0.6], [4, 5, 0.8], [1, 10, 0.1]];
    if (t === 2 && Math.random() < 0.5) {
      const [n, d, v] = pick(common.slice(0, 7));
      return build('dfrac', {q: `Write <b>${F(n, d)}</b> as a decimal.`, ans: v, fmt: D, wrong: [Number(`0.${d}`), n + d / 10, Number(`${n}.${d}`), v / 10, n / 10],
        explain: `${F(n, d)} = ${F(v * 100, 100)} = ${D(v)}. ${d === 4 ? 'A quarter is 25 hundredths.' : d === 5 ? 'One fifth is 2 tenths.' : 'A half is 5 tenths.'}`});
    }
    const dp = t, top = dp === 1 ? R(1, 9) : dp === 2 ? R(11, 99) : pick([R(1, 9), R(11, 99), R(101, 999)]);
    if (top % 10 === 0) return T.dfrac.gen(t);
    const den = 10 ** dp, v = top / den;
    if (Math.random() < 0.5) {
      return build('dfrac', {q: `Write <b>${D(v)}</b> as a fraction.`, ans: [top, den], fmt: FR, key: lit,
        wrong: [[top, den * 10], [top, den / 10 === 1 ? 100 : den / 10], [1, top], [top, 10 ** (dp + 2)]], fill: () => [top + R(1, 5), den],
        explain: `The last digit of ${D(v)} is in the <b>${['tenths', 'hundredths', 'thousandths'][dp - 1]}</b> place, so it's ${F(top, den)}.`});
    }
    return build('dfrac', {q: `Write <b>${F(top, den)}</b> as a decimal.`, ans: v, fmt: D, wrong: [v * 10, v / 10, top + den / 10000, Number(`${top}.${den}`), v * 100],
      explain: `${F(top, den)} means ${top} ${['tenths', 'hundredths', 'thousandths'][dp - 1]}. That's ${D(v)}.`});
  }};

  T.dround = {name: 'Rounding decimals', strand: 'fractions', gen(t) {
    let h, toWhole;
    if (t === 1) { h = R(11, 199) * 10; if (h % 100 === 0) h += 30; toWhole = true; }
    else { h = R(101, 1999); if (h % 10 === 0) h += 3; toWhole = t === 2 ? Math.random() < 0.5 : false; if (t === 3) { h = Math.floor(h / 100) * 100 + pick([95, 96, 97, 98, 99, 4, 3, 2]); } }
    const x = h / 100, f = toWhole ? 100 : 10, r = Math.round(h / f) * f, dp = toWhole ? 0 : 1, fmt = v => (v / 100).toFixed(dp);
    const look = toWhole ? Math.floor(h / 10) % 10 : h % 10, place = toWhole ? 'tenths' : 'hundredths';
    const down = Math.floor(h / f) * f, other = r === down ? down + f : down;
    return build('dround', {q: `Round <b>${D(x)}</b> to the nearest <b>${toWhole ? 'whole number' : 'tenth (1 decimal place)'}</b>.`, ans: r, fmt, key: fmt,
      wrong: [other, toWhole ? Math.round(h / 10) * 10 : Math.round(h / 100) * 100, other + (other > r ? f : -f), r + 2 * f].filter(v => v >= 0), fill: () => r + R(-5, 5) * f,
      explain: `Look at the ${place} digit: it's <b>${look}</b>. ${look >= 5 ? '5 or more, so round up' : 'Less than 5, so round down'}: ${fmt(r)}.`});
  }};

  T.dorder = {name: 'Ordering decimals', strand: 'fractions', gen(t) {
    const [a, b, c] = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]), w = t === 1 ? 0 : R(0, 9);
    const cands = t === 1 ? [a * 100, a * 100 + b * 10, b * 100 + a * 10, a * 10, b * 100] : t === 2 ? [a * 100, a * 100 + b * 10, a * 100 + b, a * 10 + b, b * 100 + a * 10, a * 100 + c * 10 + b] : [a * 100 + b * 10 + c, a * 100 + c * 10 + b, a * 100 + b * 10, a * 100 + b + 1, a * 100 + b * 10 + c + 1, a * 100 + c * 10];
    const set = [...new Set(shuffle(cands))].slice(0, 4).map(x => w * 1000 + x);
    const fmt = v => D(v / 1000), big = Math.random() < 0.5, sorted = set.slice().sort((p, q) => p - q), ans = big ? sorted[3] : sorted[0];
    return build('dorder', {q: `Which decimal is the <b>${big ? 'biggest' : 'smallest'}</b>?`, ans, fmt, wrong: set.filter(x => x !== ans),
      explain: `Line them up by the decimal point and compare tenths first, then hundredths, then thousandths. More digits doesn't mean bigger! In order: ${sorted.map(fmt).join(' < ')}.`});
  }};

  T.percent = {name: 'Percentages', strand: 'fractions', gen(t) {
    const pairs = [[50, 1, 2], [25, 1, 4], [75, 3, 4], [20, 1, 5], [40, 2, 5], [60, 3, 5], [80, 4, 5], [10, 1, 10], [30, 3, 10], [70, 7, 10]];
    const FR = ([a, b]) => F(a, b), lit = x => String(x), pc = v => v + '%';
    if (t === 1) {
      if (Math.random() < 0.4) {
        const p = R(11, 99);
        return build('percent', {q: `What does <b>${p}%</b> mean as a fraction?`, ans: [p, 100], fmt: FR, key: lit, wrong: [[p, 10], [1, p], [100, p], [p, 1000]],
          explain: `"Per cent" means "out of 100", so ${p}% = ${F(p, 100)}.`});
      }
      const [p, n, d] = pick(pairs.slice(0, 5));
      return build('percent', {q: `Which fraction is the same as <b>${p}%</b>?`, ans: [n, d], fmt: FR, key: lit, wrong: [[1, p], [p, 10], [n, d + 1], [1, d === 2 ? 3 : 2], [2, 5], [1, 4]].filter(f => fkey(f) !== fkey([n, d])),
        explain: `${p}% = ${F(p, 100)}. Divide top and bottom by ${100 / d}: ${F(n, d)}.`});
    }
    if (t === 2) {
      if (Math.random() < 0.5) {
        const [p, n, d] = pick(pairs);
        return build('percent', {q: `Write <b>${F(n, d)}</b> as a percentage.`, ans: p, fmt: pc, wrong: [n * 10 + d, n * 10, d * 10, 100 - p, n + d],
          explain: `Make the denominator 100: ${F(n, d)} = ${F(p, 100)} = ${p}%.`});
      }
      const p = R(11, 99), v = p / 100;
      return build('percent', {q: `Write <b>${D(v)}</b> as a percentage.`, ans: p, fmt: pc, wrong: [p / 10, p * 10, v, 100 - p].map(x => Math.round(x * 100) / 100), fill: () => p + R(-9, 9),
        explain: `${D(v)} = ${F(p, 100)}, which is ${p} out of 100: ${p}%.`});
    }
    const [p, n, d] = pick([[50, 1, 2], [25, 1, 4], [10, 1, 10], [20, 1, 5], [75, 3, 4], [40, 2, 5]]), amt = d * R(2, 20), ans = amt * p / 100;
    return build('percent', {q: `What is <b>${p}% of ${amt}</b>?`, ans, wrong: [amt - ans, ans * 2, p, amt / p, ans + d].filter(x => Number.isInteger(x)),
      explain: `${p}% = ${F(n, d)}. ${amt} ÷ ${d} = ${amt / d}${n > 1 ? `, × ${n} = ${ans}` : ''}.`});
  }};

  // ===== Measurement =====
  const UNITS = [['km', 'm', 1000], ['m', 'cm', 100], ['cm', 'mm', 10], ['kg', 'g', 1000], ['l', 'ml', 1000]];
  T.convert = {name: 'Converting units', strand: 'measure', gen(t) {
    const [big, small, f] = pick(UNITS), down = Math.random() < 0.5;
    if (t === 3 && f > 10 && Math.random() < 0.35) {
      const a = R(2, 9), b = R(5, f - 5), ans = a * f + b;
      return build('convert', {q: `<b>${a} ${big} ${b} ${small}</b> = ? ${small}`, ans, fmt: v => NUM(v) + ' ' + small, wrong: [a * 10 + b, Number(`${a}${b}`), a * f * 10 + b, a * f, a + b * f].filter(v => v !== ans),
        explain: `${a} ${big} = ${NUM(a * f)} ${small}. Add the ${b} ${small}: ${NUM(ans)} ${small}.`});
    }
    let v = t === 1 ? R(2, 9) : t === 2 ? R(11, 99) / 10 : pick([R(101, 999) / 100, R(1, 99) / 100, R(1001, 9999) / 1000]);
    if (f === 10 && t === 3) v = R(11, 99) / 10;
    const bigV = v, smallV = Math.round(v * f * 1000) / 1000;
    const [from, to, ans, fu, tu] = down ? [bigV, smallV, smallV, big, small] : [smallV, bigV, bigV, small, big];
    const fmt = x => D(x) + ' ' + tu;
    return build('convert', {q: `<b>${D(from)} ${fu}</b> = ? ${tu}`, ans, fmt, key: fmt,
      wrong: [ans * 10, ans / 10, ans * 100, ans / 100, down ? from / f : from * f],
      explain: `There are ${NUM(f)} ${small} in 1 ${big}, so ${down ? 'multiply' : 'divide'} by ${NUM(f)}: ${D(from)} ${down ? '×' : '÷'} ${NUM(f)} = ${D(ans)} ${tu}.`});
  }};
  // Unit conversions can be decimals even when an option is whole, so relax build's whole-number filter.
  T.convert._dec = true; T.x10._dec = true;

  T.perim = {name: 'Perimeter', strand: 'measure', gen(t) {
    const u = pick(['cm', 'm']);
    if (t === 1) {
      let W = R(3, 12), H = R(2, 9); if (W === H) W++;
      return build('perim', {q: `What is the <b>perimeter</b> of this rectangle?`, visual: shapeSVG(W, H, 0, 0, ['bottom', 'left'], u), ans: 2 * (W + H), fmt: v => v + ' ' + u,
        wrong: [W * H, W + H, 2 * W + H, 2 * (W + H) + 2], explain: `Perimeter is the distance all the way round. Opposite sides are equal: ${W} + ${H} + ${W} + ${H} = ${2 * (W + H)} ${u}.`});
    }
    const W = R(8, 16), H = R(7, 12), cw = R(3, W - 4), ch = R(3, H - 3), P = 2 * (W + H);
    if (t === 2) {
      return build('perim', {q: `What is the <b>perimeter</b> of this shape?`, visual: shapeSVG(W, H, cw, ch, ['bottom', 'left', 'top', 'right', 'innerDown', 'innerAcross'], u), ans: P, fmt: v => v + ' ' + u,
        wrong: [P - cw, P - ch, W * H - cw * ch, P + 2], explain: `Add all six sides: ${W} + ${H} + ${W - cw} + ${ch} + ${cw} + ${H - ch} = ${P} ${u}.`});
    }
    return build('perim', {q: `Some sides are missing. What is the <b>perimeter</b> of this shape?`, visual: shapeSVG(W, H, cw, ch, ['bottom', 'left', 'top', 'right'], u), ans: P, fmt: v => v + ' ' + u,
      wrong: [W + H + (W - cw) + (H - ch), P - cw, P - ch, W * H], explain: `Find the missing sides first: across is ${W} − ${W - cw} = ${cw}, down is ${H} − ${H - ch} = ${ch}. Then add all six: ${W} + ${H} + ${W - cw} + ${ch} + ${cw} + ${H - ch} = ${P} ${u}.`});
  }};

  T.area = {name: 'Area', strand: 'measure', gen(t) {
    const u = pick(['cm', 'm']), sq = v => `${v} ${u}<sup>2</sup>`;
    if (t < 3) {
      const square = t === 2 && Math.random() < 0.4;
      let W = t === 1 ? R(3, 9) : R(11, 25), H = square ? W : t === 1 ? R(2, 8) : R(3, 9); if (square) W = H = R(6, 12);
      return build('area', {q: square ? `A square has sides of <b>${W} ${u}</b>. What is its <b>area</b>?` : `What is the <b>area</b> of this rectangle?`, visual: square ? '' : shapeSVG(W, H, 0, 0, ['bottom', 'left'], u),
        ans: W * H, fmt: sq, wrong: [2 * (W + H), W + H, W * H + W, W * 2], explain: `Area = length × width = ${W} × ${H} = ${W * H} ${u}<sup>2</sup>.`});
    }
    const W = R(8, 14), H = R(6, 10), cw = R(3, W - 4), ch = R(3, H - 2), A = W * H - cw * ch;
    return build('area', {q: `What is the <b>area</b> of this shape?`, visual: shapeSVG(W, H, cw, ch, ['bottom', 'left', 'top', 'right', 'innerDown', 'innerAcross'], u), ans: A, fmt: sq,
      wrong: [W * H, 2 * (W + H), W * H - cw - ch, A + cw], explain: `Imagine the whole rectangle (${W} × ${H} = ${W * H}) and take away the missing corner (${cw} × ${ch} = ${cw * ch}): ${W * H} − ${cw * ch} = ${A} ${u}<sup>2</sup>.`});
  }};

  T.time = {name: 'Time', strand: 'measure', gen(t) {
    if (t === 1) {
      const [a, b, f] = pick([['hours', 'minutes', 60], ['minutes', 'seconds', 60], ['days', 'hours', 24], ['weeks', 'days', 7], ['years', 'months', 12]]), n = R(2, 6);
      return build('time', {q: `How many <b>${b}</b> are in <b>${n} ${a}</b>?`, ans: n * f, wrong: [n * 100, n * 10, n * f + f, n * (f === 60 ? 24 : 60)],
        explain: `There are ${f} ${b} in 1 ${a.slice(0, -1)}, so ${n} × ${f} = ${n * f} ${b}.`});
    }
    if (t === 2) {
      const r = Math.random();
      if (r < 0.35) {
        const m = R(13, 23) * 60 + pick([5, 15, 20, 30, 45, 50]), h12 = `${Math.floor(m / 60) - 12}:${String(m % 60).padStart(2, '0')} pm`;
        return build('time', {q: `What is <b>${h12}</b> in 24-hour time?`, ans: hm24(m), fmt: id, wrong: [hm24(m - 120), hm24(m - 720), hm24(m - 60), hm24(m + 60)],
          explain: `For pm times, add 12 to the hours: ${Math.floor(m / 60) - 12} + 12 = ${Math.floor(m / 60)}, so it's ${hm24(m)}.`});
      }
      if (r < 0.65) {
        const m = R(13, 21) * 60 + pick([10, 20, 25, 40, 55]), ans = `${Math.floor(m / 60) - 12}:${String(m % 60).padStart(2, '0')} pm`;
        return build('time', {q: `<b>${hm24(m)}</b> is the same as…`, ans, fmt: id, wrong: [`${Math.floor(m / 60) - 10}:${String(m % 60).padStart(2, '0')} pm`, `${Math.floor(m / 60) - 12}:${String(m % 60).padStart(2, '0')} am`, `${Math.floor(m / 60) - 11}:${String(m % 60).padStart(2, '0')} pm`, `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')} pm`],
          explain: `Take 12 away from the hours: ${Math.floor(m / 60)} − 12 = ${Math.floor(m / 60) - 12}. After midday it's pm.`});
      }
      const mins = R(7, 23) * 10 + pick([0, 5]);
      return build('time', {q: `How long is <b>${mins} minutes</b> in hours and minutes?`, ans: mins, fmt: dur, wrong: [mins - 20, mins + 20, Math.floor(mins / 100) * 60 + mins % 100, mins + 60].filter(v => v > 0),
        explain: `60 minutes make 1 hour. ${mins} = ${Math.floor(mins / 60)} × 60 + ${mins % 60}, so it's ${dur(mins)}.`});
    }
    const s = R(8, 16) * 60 + R(1, 11) * 5, d = R(5, 22) * 5, e = s + d + R(0, 1) * 60;
    return build('time', {q: `The boat ride starts at <b>${hm24(s)}</b> and ends at <b>${hm24(e)}</b>. How long is the ride?`, ans: e - s, fmt: dur,
      wrong: [e - s + 60, e - s - 10, e - s + 15, Math.abs((Math.floor(e / 60) * 100 + e % 60) - (Math.floor(s / 60) * 100 + s % 60))].filter(v => v > 0), explain: countOn(s, e)});
  }};

  T.money = {name: 'Money', strand: 'measure', gen(t) {
    if (t === 1) {
      const a = R(21, 99) * 5, b = R(21, 99) * 5;
      return build('money', {q: `A snorkel costs <b>${P(a)}</b> and a towel costs <b>${P(b)}</b>. How much altogether?`, ans: a + b, fmt: P, wrong: [noCarryAdd(a, b), a + b + 10, a + b - 100, a + b + 100],
        explain: `Add the pounds and pence: ${P(a)} + ${P(b)} = ${P(a + b)}. Remember 100p = £1.`});
    }
    if (t === 2) {
      const paid = pick([1000, 2000]), c = R(105, paid / 5 - 10) * 5;
      return build('money', {q: `Capy pays for a <b>${P(c)}</b> sun hat with a <b>${P(paid)}</b> note. How much change?`, ans: paid - c, fmt: P, wrong: [noBorrowSub(paid, c), paid - c + 10, paid - c - 100, paid - c + 100],
        explain: `Count up from ${P(c)} to ${P(paid)}: ${P(paid - c)}. Check: ${P(c)} + ${P(paid - c)} = ${P(paid)}.`});
    }
    const n = R(3, 5), each = R(21, Math.floor(1900 / n / 5)) * 5, tot = n * each;
    return build('money', {q: `Capy buys <b>${n}</b> bags of watermelon at <b>${P(each)}</b> each and pays with a <b>£20</b> note. How much change?`, ans: 2000 - tot, fmt: P,
      wrong: [tot, 2000 - each, 2000 - tot + 10, 2000 - tot - 100], explain: `First the cost: ${n} × ${P(each)} = ${P(tot)}. Then the change: £20.00 − ${P(tot)} = ${P(2000 - tot)}.`});
  }};

  T.volume = {name: 'Volume and capacity', strand: 'measure', gen(t) {
    if (t === 3 && Math.random() < 0.6) {
      const [jug, cup] = pick([[1500, 250], [2000, 250], [1000, 200], [3000, 500], [1200, 300], [2500, 500], [1000, 125]]);
      return build('volume', {q: `A jug holds <b>${D(jug / 1000)} l</b> of juice. How many <b>${cup} ml</b> cups can it fill?`, ans: jug / cup, wrong: [jug / cup + 1, jug / cup * 10, Math.round(jug / 1000 * 10 / cup * 100), jug / cup - 1],
        explain: `${D(jug / 1000)} l = ${NUM(jug)} ml. ${NUM(jug)} ÷ ${cup} = ${jug / cup} cups.`});
    }
    const l = t === 1 ? R(2, 4) : R(3, 6), w = t === 1 ? R(2, 3) : R(2, 5), h = t === 1 ? R(1, 3) : R(2, 4), v = l * w * h;
    return build('volume', {q: `This cuboid is made of 1 cm cubes. It is ${l} cm long, ${w} cm wide and ${h} cm tall. What is its <b>volume</b>?`, visual: cuboidSVG(l, w, h), ans: v, fmt: x => `${x} cm<sup>3</sup>`,
      wrong: [l + w + h, l * w, v + l * w, 2 * (l * w + w * h + l * h)], explain: `Volume = length × width × height = ${l} × ${w} × ${h} = ${v} cm<sup>3</sup>. That's ${l * w} cubes in each layer, and ${h} layer${h > 1 ? 's' : ''}.`});
  }};

  // ===== Geometry =====
  T.angles = {name: 'Angles', strand: 'geometry', gen(t) {
    if (t === 1) {
      const kind = R(0, 3), deg = [R(2, 8) * 10 + pick([0, 5]), 90, R(10, 17) * 10 + pick([0, 5]), R(20, 33) * 10 + pick([0, 5])][kind], names = ['Acute', 'Right angle', 'Obtuse', 'Reflex'];
      return build('angles', {q: `What type of angle is this?`, visual: angleSVG(deg), ans: names[kind], fmt: id, wrong: names.filter((_, i) => i !== kind),
        explain: `Acute is less than 90°, a right angle is exactly 90°, obtuse is between 90° and 180°, and reflex is more than 180°. This one is ${names[kind].toLowerCase()}.`});
    }
    if (t === 2) {
      if (Math.random() < 0.3) {
        const [n, d, name] = pick([[1, 4, 'a quarter turn'], [1, 2, 'a half turn'], [3, 4, 'three-quarters of a turn'], [1, 1, 'a whole turn']]), ans = 360 * n / d;
        return build('angles', {q: `How many degrees are in <b>${name}</b>?`, ans, fmt: v => v + '°', wrong: [100 * n / d, 180 * n / d, ans + 90, ans - 90].filter(v => v > 0),
          explain: `A whole turn is 360°. ${name[0].toUpperCase() + name.slice(1)} is ${n === d ? '' : `${n} × 360° ÷ ${d} = `}${ans}°.`});
      }
      const a = R(5, 31) * 5;
      return build('angles', {q: `Angles on a straight line add up to <b>180°</b>. What is the missing angle?`, visual: linePointSVG([{deg: 0, label: a + '°'}, {deg: a, label: '?'}, {deg: 180, label: ''}]),
        ans: 180 - a, fmt: v => v + '°', wrong: [360 - a, Math.abs(90 - a), 180 - a + 10, a], explain: `180° − ${a}° = ${180 - a}°.`});
    }
    if (Math.random() < 0.3) {
      const a = R(3, 15) * 5;
      return build('angles', {q: `A right angle is split into two. One part is <b>${a}°</b>. What is the other part?`, ans: 90 - a, fmt: v => v + '°', wrong: [180 - a, 90 + a, 90 - a + 10, 100 - a],
        explain: `A right angle is 90°. 90° − ${a}° = ${90 - a}°.`});
    }
    const a = R(8, 16) * 10, b = R(6, 13) * 10;
    return build('angles', {q: `Angles around a point add up to <b>360°</b>. What is the missing angle?`, visual: linePointSVG([{deg: 0, label: a + '°'}, {deg: a, label: b + '°'}, {deg: a + b, label: '?'}]),
      ans: 360 - a - b, fmt: v => v + '°', wrong: [180 - a - b, 360 - a, 360 - b, 360 - a - b + 10].filter(v => v > 0), explain: `${a}° + ${b}° = ${a + b}°. 360° − ${a + b}° = ${360 - a - b}°.`});
  }};

  const POLY = [['triangle', 3], ['square', 4], ['pentagon', 5], ['hexagon', 6], ['heptagon', 7], ['octagon', 8], ['nonagon', 9], ['decagon', 10]];
  T.shapes = {name: '2D and 3D shapes', strand: 'geometry', gen(t) {
    if (t === 1) {
      const [n, s] = pick(POLY.slice(2));
      return build('shapes', {q: `How many sides does a regular <b>${n}</b> have?`, ans: s, wrong: [s + 1, s - 1, s + 2, s - 2], explain: `A ${n} has ${s} sides. Regular means all the sides and angles are equal.`});
    }
    if (t === 2) {
      const [n, s] = pick(POLY.slice(1)), len = R(3, 12);
      return build('shapes', {q: `${n === 'square' ? 'A' : 'A regular'} <b>${n}</b> has sides of <b>${len} cm</b>. What is its perimeter?`, ans: s * len, fmt: v => v + ' cm', wrong: [len * (s + 1), len * (s - 1), len + s, len * len].filter(v => v !== s * len),
        explain: `A ${n} has ${s} equal sides: ${s} × ${len} = ${s * len} cm.`});
    }
    const [shape, f, e, v] = pick([['cube', 6, 12, 8], ['cuboid', 6, 12, 8], ['square-based pyramid', 5, 8, 5], ['triangular prism', 5, 9, 6], ['tetrahedron (triangle-based pyramid)', 4, 6, 4]]);
    const [what, ans] = pick([['faces', f], ['edges', e], ['vertices (corners)', v]]);
    return build('shapes', {q: `How many <b>${what}</b> does a <b>${shape}</b> have?`, ans, wrong: [f, e, v, ans + 1, ans - 1, ans + 2].filter(x => x !== ans),
      explain: `A ${shape.split(' (')[0]} has ${f} faces, ${e} edges and ${v} vertices.`});
  }};

  T.coords = {name: 'Coordinates and translation', strand: 'geometry', gen(t) {
    const C = ([x, y]) => `(${x}, ${y})`;
    if (t === 1) {
      const x = R(1, 9), y = R(1, 9); if (x === y) return T.coords.gen(t);
      return build('coords', {q: `What are the coordinates of point <b>A</b>?`, visual: gridSVG([{x, y, n: 'A'}]), ans: [x, y], fmt: C, wrong: [[y, x], [x + 1, y], [x, y - 1], [x - 1, y + 1]],
        explain: `Go across first, then up ("along the corridor, then up the stairs"): ${x} across, ${y} up, so A is ${C([x, y])}.`});
    }
    const x = R(2, 7), y = R(3, 8), dx = R(1, 3) * pick([1, -1]), dy = R(1, 4) * pick([1, -1]), nx = x + dx, ny = y + dy;
    if (nx < 0 || ny < 0 || nx > 10 || ny > 10 || dx === dy) return T.coords.gen(t);
    const desc = (a, b) => `${Math.abs(a)} ${a > 0 ? 'right' : 'left'}, ${Math.abs(b)} ${b > 0 ? 'up' : 'down'}`;
    if (t === 2) {
      return build('coords', {q: `Point <b>A</b> is at <b>${C([x, y])}</b>. It moves <b>${desc(dx, dy)}</b>. Where is it now?`, visual: gridSVG([{x, y, n: 'A'}]), ans: [nx, ny], fmt: C,
        wrong: [[x - dx, y - dy], [x + dy, y + dx], [x - dx, ny], [nx, y - dy]], explain: `Across: ${x} ${dx > 0 ? '+' : '−'} ${Math.abs(dx)} = ${nx}. Up/down: ${y} ${dy > 0 ? '+' : '−'} ${Math.abs(dy)} = ${ny}. So it's ${C([nx, ny])}.`});
    }
    return build('coords', {q: `Point <b>A</b> moves to point <b>B</b>. Which translation is it?`, visual: gridSVG([{x, y, n: 'A'}, {x: nx, y: ny, n: 'B', c: '#4fc36b'}]), ans: [dx, dy], fmt: ([a, b]) => desc(a, b), key: x => String(x),
      wrong: [[-dx, -dy], [dy, dx], [dx, -dy], [-dx, dy]].filter(p => p[0] && p[1]), explain: `From ${C([x, y])} to ${C([nx, ny])}: across ${nx} − ${x} = ${dx > 0 ? '+' : '−'}${Math.abs(dx)}, up ${ny} − ${y} = ${dy > 0 ? '+' : '−'}${Math.abs(dy)}. That's ${desc(dx, dy)}.`});
  }};

  // ===== Statistics =====
  T.graph = {name: 'Line graphs', strand: 'stats', gen(t) {
    const hrs = ['9am', '10am', '11am', '12pm', '1pm', '2pm'];
    let vals; do { vals = [R(4, 7) * 5]; for (let i = 1; i < 6; i++) vals.push(Math.max(10, Math.min(50, vals[i - 1] + pick([-10, -5, 0, 5, 5, 10, 15])))); } while (new Set(vals).size < 4);
    const visual = `<div class="qcap">Hot spring temperature (°C)</div>` + graphSVG(hrs, vals, 50);
    if (t === 1) {
      const i = R(0, 5);
      return build('graph', {q: `What was the temperature at <b>${hrs[i]}</b>?`, visual, ans: vals[i], fmt: v => v + '°C', wrong: [vals[i] + 5, vals[i] - 5, vals[(i + 1) % 6], vals[i] + 10],
        explain: `Find ${hrs[i]} on the bottom, go up to the line, then across to the scale: ${vals[i]}°C. Each gridline is 5°.`});
    }
    if (t === 2) {
      let i, j, g = 0; do { i = R(0, 5); j = R(0, 5); g++; } while ((vals[i] <= vals[j]) && g < 50);
      if (vals[i] <= vals[j]) return T.graph.gen(1);
      return build('graph', {q: `How much <b>warmer</b> was it at <b>${hrs[i]}</b> than at <b>${hrs[j]}</b>?`, visual, ans: vals[i] - vals[j], fmt: v => v + '°C', wrong: [vals[i] + vals[j], vals[i] - vals[j] + 5, vals[i], vals[j]],
        explain: `At ${hrs[i]} it was ${vals[i]}°C and at ${hrs[j]} it was ${vals[j]}°C. ${vals[i]} − ${vals[j]} = ${vals[i] - vals[j]}°C.`});
    }
    const rises = vals.slice(1).map((v, i) => v - vals[i]), best = Math.max(...rises);
    if (rises.filter(r => r === best).length > 1 || best <= 0) return T.graph.gen(t);
    const bi = rises.indexOf(best), lab = i => `${hrs[i]} to ${hrs[i + 1]}`;
    return build('graph', {q: `Between which two times did the temperature <b>rise the most</b>?`, visual, ans: lab(bi), fmt: id, wrong: shuffle([0, 1, 2, 3, 4].filter(i => i !== bi)).map(lab),
      explain: `Look for the steepest uphill part of the line: ${lab(bi)} it went from ${vals[bi]}°C to ${vals[bi + 1]}°C, a rise of ${best}°C.`});
  }};

  T.timetable = {name: 'Timetables', strand: 'stats', gen(t) {
    const stops = ['Lily Pad', 'Mango Tree', 'Hot Spring'], legs = [R(3, 7) * 5, R(3, 8) * 5], starts = [];
    let s = R(18, 22) * 30; for (let i = 0; i < 4; i++) { starts.push(s); s += R(5, 12) * 5; }
    const rows = starts.map((st, i) => { const slow = i === 2 ? 10 : 0; return [st, st + legs[0] + slow, st + legs[0] + legs[1] + slow]; });
    const visual = `<table class="qtab"><tr><th>Boat stop</th>${rows.map((_, i) => `<th>Boat ${i + 1}</th>`).join('')}</tr>${stops.map((n, si) => `<tr><th>${n}</th>${rows.map(r => `<td>${hm24(r[si])}</td>`).join('')}</tr>`).join('')}</table>`;
    const all = rows.flat().map(hm24);
    if (t === 1) {
      const i = R(0, 3);
      return build('timetable', {q: `The boat leaves <b>Lily Pad</b> at <b>${hm24(rows[i][0])}</b>. When does it reach <b>Hot Spring</b>?`, visual, ans: hm24(rows[i][2]), fmt: id, wrong: shuffle(all.filter(x => x !== hm24(rows[i][2]))),
        explain: `Find ${hm24(rows[i][0])} in the Lily Pad row, then go down that column to Hot Spring: ${hm24(rows[i][2])}.`});
    }
    if (t === 2) {
      const i = R(0, 3), d = rows[i][2] - rows[i][0];
      return build('timetable', {q: `How long does <b>Boat ${i + 1}</b> take from <b>Lily Pad</b> to <b>Hot Spring</b>?`, visual, ans: d, fmt: dur, wrong: [d + 10, d - 5, legs[0], legs[1], d + 5].filter(v => v > 0 && v !== d),
        explain: countOn(rows[i][0], rows[i][2])});
    }
    const k = R(1, 3), by = rows[k][2] + R(1, Math.min(9, rows[k + 1] ? rows[k + 1][2] - rows[k][2] - 1 : 9));
    const ok = rows.filter(r => r[2] <= by), ans = ok[ok.length - 1][0];
    return build('timetable', {q: `Capy must be at <b>Hot Spring</b> by <b>${hm24(by)}</b>. What is the <b>latest</b> boat Capy can catch from <b>Lily Pad</b>?`, visual, ans: hm24(ans), fmt: id,
      wrong: shuffle(rows.map(r => hm24(r[0])).filter(x => x !== hm24(ans))).concat([hm24(rows[k][2])]),
      explain: `Look along the Hot Spring row for times up to ${hm24(by)}. The last one is ${hm24(ok[ok.length - 1][2])}, which is the boat leaving Lily Pad at ${hm24(ans)}.`});
  }};

  const STRANDS = {
    number: {name: 'Number & place value', color: '#4fb3e8'},
    addsub: {name: 'Adding & subtracting', color: '#5cc96a'},
    muldiv: {name: 'Multiplying & dividing', color: '#ff9f43'},
    fractions: {name: 'Fractions, decimals & %', color: '#b679f2'},
    measure: {name: 'Measurement', color: '#ff6b81'},
    geometry: {name: 'Shapes & angles', color: '#ffcc33'},
    stats: {name: 'Graphs & tables', color: '#36c9c6'},
  };
  Object.keys(T).forEach(k => { T[k].id = k; });

  function make(topic, tier) {
    for (let i = 0; i < 6; i++) {
      try {
        const q = T[topic].gen(tier);
        if (q && q.options.length === 4 && q.options.some(o => o.k === q.ans)) return q;
      } catch (e) { if (i === 5) console.warn(topic, e); }
    }
    return T.tables.gen(1);
  }

  window.CapyMaths = {TOPICS: T, STRANDS, make, F, NUM};
})();
