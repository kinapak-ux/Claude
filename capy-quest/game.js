// Capy Quest: The Number Muddle. A maths rogue-lite for Year 5.
'use strict';
(function () {
  const A = window.CapyArt, MQ = window.CapyMaths, ic = A.icon;
  const $ = s => document.querySelector(s);
  const app = $('#app');
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const load = (k, d) => { try { const v = localStorage.getItem('capy-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem('capy-' + k, JSON.stringify(v)); } catch (e) {} };

  const META = Object.assign({stars: 0, earned: 0, up: {}, hats: ['yuzu', 'none'], hat: 'yuzu', best: 0, runs: 0, wins: 0, intro: false, tut: 0, bestRealm: 0}, load('meta', {}));
  const STATS = load('stats', {});
  const SET = Object.assign({sound: true, music: true, gentle: false, mix: false, strands: {}}, load('settings', {}));
  Object.keys(MQ.STRANDS).forEach(s => { if (SET.strands[s] === undefined) SET.strands[s] = true; });
  let RUN = load('run', null);
  const saveMeta = () => save('meta', META), saveRun = () => save('run', RUN), saveSet = () => save('settings', SET), saveStats = () => save('stats', STATS);

  // ---------- game data ----------
  const REALMS = [
    {id: 'river', name: 'Riverbank Reeds', strands: ['number', 'addsub'], foes: ['slime', 'crab', 'frog'], elite: 'turtle', boss: 'caiman', col: '#4fb3e8', ink: '#0f4f7a'},
    {id: 'jungle', name: 'Mango Jungle', strands: ['muldiv'], foes: ['monkey', 'toucan', 'piranha'], elite: 'snake', boss: 'jaguar', col: '#4caf50', ink: '#1d5a24'},
    {id: 'cave', name: 'Crystal Caves', strands: ['fractions'], foes: ['bat', 'mushroom', 'gem'], elite: 'spider', boss: 'golem', col: '#7d5fd6', ink: '#2e1f63'},
    {id: 'sky', name: 'Cloud Temple', strands: ['measure', 'geometry', 'stats'], foes: ['cloud', 'bee', 'owl'], elite: 'dragon', boss: 'muddle', col: '#ff8fab', ink: '#7a2846'},
  ];
  // a: attack (x: number of hits), d: shield, h: heal, c: power up (next attack doubled)
  const FOES = {
    slime: {name: 'Puddle Blob', hp: 12, p: [{a: 3}, {a: 3}, {d: 4}]},
    crab: {name: 'Snippy Crab', hp: 14, p: [{a: 2, x: 2}, {d: 4}, {a: 4}]},
    frog: {name: 'Grumpy Frog', hp: 11, p: [{a: 3}, {c: 1}, {a: 3}]},
    turtle: {name: 'Snappy Turtle', hp: 26, p: [{d: 6}, {a: 5}, {a: 2, x: 2}, {a: 4}]},
    caiman: {name: 'Captain Caiman', hp: 46, p: [{a: 4}, {d: 6}, {c: 1}, {a: 4}, {a: 2, x: 3}]},
    monkey: {name: 'Cheeky Monkey', hp: 16, p: [{a: 2, x: 2}, {a: 4}, {d: 5}]},
    toucan: {name: 'Tricky Toucan', hp: 15, p: [{a: 5}, {d: 5}, {a: 3}]},
    piranha: {name: 'Pesky Piranha', hp: 13, p: [{a: 2, x: 2}, {c: 1}, {a: 3}]},
    snake: {name: 'Hissy Python', hp: 34, p: [{c: 1}, {a: 3, x: 2}, {d: 7}, {a: 5}]},
    jaguar: {name: 'Jumble Jaguar', hp: 60, p: [{a: 5}, {a: 2, x: 3}, {d: 8}, {c: 1}, {a: 5}]},
    bat: {name: 'Batty Bat', hp: 18, p: [{a: 3, x: 2}, {a: 4}, {h: 4}]},
    mushroom: {name: 'Fungus Fred', hp: 20, p: [{d: 6}, {a: 5}, {h: 5}, {a: 4}]},
    gem: {name: 'Gemling', hp: 17, p: [{a: 6}, {d: 6}, {a: 3, x: 2}]},
    spider: {name: 'Webby Spider', hp: 40, p: [{a: 3, x: 2}, {c: 1}, {a: 5}, {d: 8}]},
    golem: {name: 'Geode Giant', hp: 74, p: [{d: 10}, {a: 6}, {c: 1}, {a: 5}, {a: 3, x: 3}, {h: 8}]},
    cloud: {name: 'Grumbly Cloud', hp: 22, p: [{a: 3, x: 2}, {c: 1}, {a: 4}]},
    bee: {name: 'Buzzy Bee', hp: 19, p: [{a: 2, x: 3}, {a: 5}, {d: 5}]},
    owl: {name: 'Professor Hoot', hp: 24, p: [{d: 8}, {a: 6}, {h: 6}, {a: 4}]},
    dragon: {name: 'Ember the Dragon', hp: 48, p: [{a: 4, x: 2}, {c: 1}, {a: 6}, {d: 8}]},
    muddle: {name: 'The Muddle', hp: 92, p: [{a: 6}, {a: 3, x: 3}, {d: 10}, {c: 1}, {a: 6}, {h: 10}]},
  };
  const MOVES = {
    nibble: {name: 'Nibble', tier: 1, icon: 'grass', kind: 'atk', base: 3, train: 2},
    splash: {name: 'Splash', tier: 2, icon: 'drop', kind: 'atk', base: 6, train: 2},
    bonk: {name: 'Mega Bonk', tier: 3, icon: 'boom', kind: 'atk', base: 10, train: 3},
    mud: {name: 'Mud Bath', tier: 1, icon: 'mud', kind: 'def', base: 6, train: 2},
  };
  const TIER = ['Easy', 'Medium', 'Hard'];
  const CHARMS = {
    goldyuzu: {name: 'Golden Yuzu', desc: '+8 max hearts, and heal 8.'},
    clover: {name: 'Lucky Clover', desc: 'Once each battle, a wrong answer gets a second try.'},
    towel: {name: 'Spa Towel', desc: 'Heal 3 more hearts after every battle.'},
    carrot: {name: 'Crunchy Carrot', desc: 'Nibble does +2 damage.'},
    wand: {name: 'Bubble Wand', desc: 'Splash does +3 damage.'},
    snail: {name: 'Big Brain Snail', desc: 'Mega Bonk does +5 damage.'},
    coconut: {name: 'Coconut Helmet', desc: 'Start every battle with 5 shield.'},
    lilypad: {name: 'Lily Pad', desc: 'Mud Bath gives 4 more shield.'},
    owlfeather: {name: 'Owl Feather', desc: '+1 Pip hint in every battle.'},
    jar: {name: 'Firefly Jar', desc: 'Your streak bonus is doubled.'},
    piggy: {name: 'Piggy Bank', desc: 'Win 50% more coins.'},
    cactus: {name: 'Prickly Cactus', desc: 'Enemies that hit you take 2 damage.'},
    shell: {name: 'Rainbow Shell', desc: 'Every right answer heals 1 heart.'},
    lotus: {name: 'Calm Lotus', desc: 'A wrong answer only lowers your streak by 1.'},
    pouch: {name: 'Snack Pouch', desc: 'Carry 5 snacks instead of 3. Comes with a watermelon.'},
    moon: {name: 'Sleepy Moon', desc: 'Enemies doze through their first turn.'},
    goldstar: {name: 'Gold Star', desc: '+25% score for the rest of the run.'},
    magnet: {name: 'Coin Magnet', desc: '+5 coins for every Hard question you get right.'},
  };
  const ITEMS = {
    melon: {name: 'Watermelon', desc: 'Heal 10 hearts.', price: 16},
    orange: {name: 'Orange Shield', desc: 'Gain 8 shield.', price: 14},
    chili: {name: 'Hot Chili', desc: 'Your next right answer does double.', price: 18},
    feather: {name: 'Pip Feather', desc: '+2 hints this battle.', price: 12},
    bubble: {name: 'Bubble Bomb', desc: 'Deal 8 damage straight away.', price: 18},
  };
  const UPS = {
    hp: {name: 'Big Heart', icon: 'heart', desc: '+4 max hearts on every run.', costs: [6, 12, 20]},
    hint: {name: "Pip's Hints", icon: 'feather', desc: '+1 hint in every battle.', costs: [10, 22]},
    coins: {name: 'Pocket Money', icon: 'coin', desc: 'Start each run with 25 more coins.', costs: [5, 12]},
    snack: {name: 'Packed Lunch', icon: 'melon', desc: 'Start each run with a watermelon.', costs: [8]},
    choice: {name: 'Charm Hunter', icon: 'clover', desc: 'Choose from 4 charms instead of 3.', costs: [16]},
    revive: {name: 'Second Wind', icon: 'star', desc: 'Once a run, get back up with half your hearts.', costs: [25]},
  };
  const HATS = {yuzu: ['Yuzu', 0], none: ['No hat', 0], leaf: ['Leaf umbrella', 6], flowers: ['Flower crown', 8], cap: ['Sun cap', 8], party: ['Party hat', 10], duck: ['Duckling buddy', 12], wizard: ['Wizard hat', 15], crown: ['Royal crown', 20]};

  // ---------- sound ----------
  const SND = (() => {
    let ctx, master, mus, timer, step = 0, nextT = 0, realm = 0;
    function init() {
      if (ctx) return ctx;
      try { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination); mus = ctx.createGain(); mus.gain.value = 0.1; mus.connect(master); } catch (e) { ctx = null; }
      return ctx;
    }
    function tone(f, t, d, type = 'sine', v = 0.3, dest, to) {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(dest || master); o.start(t); o.stop(t + d + 0.05);
    }
    function noise(t, d, v = 0.3) {
      const n = ctx.createBufferSource(), b = ctx.createBuffer(1, Math.floor(ctx.sampleRate * d), ctx.sampleRate), data = b.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
      const g = ctx.createGain(), f = ctx.createBiquadFilter(); n.buffer = b; g.gain.value = v; f.type = 'lowpass'; f.frequency.value = 1400; n.connect(f); f.connect(g); g.connect(master); n.start(t);
    }
    const FX = {
      click: t => tone(660, t, 0.06, 'triangle', 0.12),
      correct: t => { tone(784, t, 0.12, 'triangle', 0.22); tone(988, t + 0.09, 0.12, 'triangle', 0.22); tone(1319, t + 0.18, 0.22, 'triangle', 0.22); },
      wrong: t => { tone(330, t, 0.18, 'square', 0.07); tone(247, t + 0.14, 0.3, 'square', 0.07); },
      hit: t => { noise(t, 0.16, 0.35); tone(170, t, 0.15, 'sine', 0.4, null, 60); },
      hurt: t => { tone(220, t, 0.22, 'sawtooth', 0.08, null, 100); noise(t, 0.1, 0.15); },
      shield: t => tone(523, t, 0.25, 'sine', 0.15, null, 1046),
      heal: t => [523, 659, 784].forEach((f, i) => tone(f, t + i * 0.07, 0.18, 'sine', 0.16)),
      coin: t => { tone(1319, t, 0.07, 'square', 0.05); tone(1760, t + 0.07, 0.16, 'square', 0.05); },
      win: t => [523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone(f, t + i * 0.11, 0.2, 'triangle', 0.2)),
      lose: t => [392, 370, 349, 330].forEach((f, i) => tone(f, t + i * 0.22, 0.32, 'triangle', 0.16)),
      charge: t => tone(200, t, 0.4, 'sawtooth', 0.05, null, 600),
      pop: t => tone(900, t, 0.08, 'sine', 0.18, null, 300),
    };
    const play = n => { if (!SET.sound || !init()) return; if (ctx.state === 'suspended') ctx.resume(); try { FX[n] && FX[n](ctx.currentTime + 0.01); } catch (e) {} };
    const SC = [[0, 2, 4, 7, 9], [0, 3, 5, 7, 10], [0, 2, 3, 7, 8], [0, 2, 4, 7, 11]], ROOT = [60, 57, 55, 62];
    const PAT = [0, 2, 4, 2, 3, 1, 2, 4, 0, 2, 4, 5, 4, 2, 1, 0], BASS = [0, 3, 4, 0];
    const mtof = m => 440 * 2 ** ((m - 69) / 12);
    function tick() {
      if (!ctx) return;
      while (nextT < ctx.currentTime + 0.35) {
        const sc = SC[realm % 4], root = ROOT[realm % 4], d = PAT[step % 16], m = root + 12 + sc[d % 5] + (d >= 5 ? 12 : 0);
        if (step % 2 === 0 || Math.random() < 0.45) tone(mtof(m), nextT, 0.32, 'triangle', 0.5, mus);
        if (step % 8 === 0) tone(mtof(root - 12 + sc[BASS[Math.floor(step / 8) % 4]]), nextT, 1.3, 'sine', 0.8, mus);
        step++; nextT += 0.28;
      }
    }
    function music(on, r) {
      if (r != null) realm = r;
      if (!on || !SET.sound || !SET.music || document.hidden) { if (timer) { clearInterval(timer); timer = null; } return; }
      if (!init() || timer) return;
      if (ctx.state === 'suspended') ctx.resume();
      nextT = ctx.currentTime + 0.1; timer = setInterval(tick, 90);
    }
    return {play, music, init};
  })();
  let musicOn = false;
  const music = (on, realm) => { musicOn = on; SND.music(on, realm); };
  document.addEventListener('visibilitychange', () => SND.music(musicOn));

  // ---------- small UI helpers ----------
  function toast(html, ms = 2200) {
    const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = html; document.body.appendChild(t);
    setTimeout(() => t.classList.add('out'), ms); setTimeout(() => t.remove(), ms + 400);
  }
  function modal(html, cls = '') {
    closeModal();
    const m = document.createElement('div'); m.className = 'modal ' + cls; m.id = 'modal'; m.innerHTML = `<div class="mbox">${html}</div>`;
    m.addEventListener('click', e => { if (e.target === m) closeModal(); });
    document.body.appendChild(m);
  }
  const closeModal = () => { const m = $('#modal'); if (m) m.remove(); };
  const has = c => RUN && RUN.charms.includes(c);
  const bagMax = () => has('pouch') ? 5 : 3;
  function confetti() {
    if (RM) return;
    const box = document.createElement('div'); box.className = 'confetti';
    for (let i = 0; i < 60; i++) { const s = document.createElement('i'); s.style.left = Math.random() * 100 + '%'; s.style.background = pick(['#ffcc33', '#ff6b81', '#59c3f5', '#5cc96a', '#b679f2']); s.style.animationDelay = Math.random() * 0.6 + 's'; s.style.animationDuration = 1.6 + Math.random() * 1.4 + 's'; box.appendChild(s); }
    document.body.appendChild(box); setTimeout(() => box.remove(), 3800);
  }
  const hearts = () => `<div class="hpbox">${ic('heart')}<div class="bar"><i id="hpFill" style="width:${Math.max(0, 100 * RUN.hp / RUN.maxHp)}%"></i><span id="hpText">${Math.max(0, RUN.hp)} / ${RUN.maxHp}</span></div></div>`;
  const hud = (extra = '') => `<div class="hud">${hearts()}<div class="chip">${ic('coin')}<b id="coinText">${RUN.coins}</b></div>${extra}<button class="iconbtn" data-act="menu" aria-label="Menu">${ic('pause')}</button></div>`;
  const charmRow = () => RUN.charms.length ? `<div class="charms">${RUN.charms.map(c => `<button class="charm" data-act="charminfo" data-c="${c}" aria-label="${CHARMS[c].name}">${ic(c)}</button>`).join('')}</div>` : '';
  const bagRow = (inBattle) => `<div class="bag"><span class="baglabel">Snacks</span>${[...Array(bagMax())].map((_, i) => RUN.items[i] ? `<button class="item" data-act="item" data-i="${i}" aria-label="${ITEMS[RUN.items[i]].name}">${ic(RUN.items[i])}</button>` : `<span class="item empty"></span>`).join('')}${inBattle ? '' : ''}</div>`;
  const setHP = () => { const f = $('#hpFill'), t = $('#hpText'); if (f) f.style.width = Math.max(0, 100 * RUN.hp / RUN.maxHp) + '%'; if (t) t.textContent = `${Math.max(0, RUN.hp)} / ${RUN.maxHp}`; const c = $('#coinText'); if (c) c.textContent = RUN.coins; };
  const charmCard = (c, act, extra = '') => `<button class="card" data-act="${act}" data-c="${c}">${ic(c)}<b>${CHARMS[c].name}</b><span>${CHARMS[c].desc}</span>${extra}</button>`;
  const itemCard = (it, act, extra = '') => `<button class="card" data-act="${act}" data-it="${it}">${ic(it)}<b>${ITEMS[it].name}</b><span>${ITEMS[it].desc}</span>${extra}</button>`;
  const freeCharms = n => shuffle(Object.keys(CHARMS).filter(c => !RUN.charms.includes(c))).slice(0, n);
  function addCharm(c) {
    RUN.charms.push(c);
    if (c === 'goldyuzu') { RUN.maxHp += 8; RUN.hp += 8; }
    if (c === 'pouch' && RUN.items.length < 5) RUN.items.push('melon');
  }
  const addItem = it => { if (RUN.items.length >= bagMax()) return false; RUN.items.push(it); return true; };
  const realm = () => REALMS[RUN.realm];

  // ---------- picking questions (adapts to what each child finds hard) ----------
  const topicsOf = strands => Object.values(MQ.TOPICS).filter(t => strands.includes(t.strand) && SET.strands[t.strand]).map(t => t.id);
  function pickTopic() {
    const on = Object.keys(MQ.STRANDS).filter(s => SET.strands[s]);
    let pool = SET.mix || !RUN ? topicsOf(on) : topicsOf(realm().strands);
    if (RUN && !SET.mix) { const review = topicsOf(REALMS.slice(0, RUN.realm).flatMap(r => r.strands)); if (review.length && Math.random() < 0.25) pool = review; }
    if (!pool.length) pool = topicsOf(on);
    if (!pool.length) pool = Object.keys(MQ.TOPICS);
    const recent = (RUN && RUN.recent) || [];
    const choices = pool.filter(t => !recent.includes(t));
    const list = choices.length ? choices : pool;
    const w = list.map(t => { const s = STATS[t] || {r: 0, w: 0}; return 1 + 2.5 * (s.w + 1) / (s.r + s.w + 2) + (s.r + s.w === 0 ? 0.8 : 0); });
    let x = Math.random() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < list.length; i++) { x -= w[i]; if (x <= 0) return list[i]; }
    return list[0];
  }
  function noteAnswer(topic, ok) {
    const s = STATS[topic] = STATS[topic] || {r: 0, w: 0}; ok ? s.r++ : s.w++; saveStats();
    if (RUN) {
      const t = RUN.topics[topic] = RUN.topics[topic] || [0, 0]; ok ? t[0]++ : t[1]++;
      RUN.asked++; if (ok) RUN.right++;
      RUN.recent = [topic].concat(RUN.recent || []).slice(0, 3);
    }
  }

  // ---------- the map ----------
  const ROWS = 7, LANES = 4;
  function genMap() {
    const nodes = [], at = {}, node = (r, c) => { const k = r + ',' + c; if (!at[k]) { at[k] = {id: nodes.length, r, c, next: [], j: R(-6, 6)}; nodes.push(at[k]); } return at[k]; };
    const edges = [];
    const crosses = (r, c, nc) => edges.some(([er, ec, enc]) => er === r && ((ec < c && enc > nc) || (ec > c && enc < nc)));
    shuffle([0, 1, 2, 3]).slice(0, 3).concat([R(0, 3)]).forEach(start => {
      let c = start;
      for (let r = 0; r < ROWS; r++) {
        const n = node(r, c);
        if (r === ROWS - 1) break;
        const opts = shuffle([-1, 0, 1]).map(d => Math.max(0, Math.min(LANES - 1, c + d)));
        const nc = opts.find(o => !crosses(r, c, o)) ?? c;
        const m = node(r + 1, nc);
        if (!n.next.includes(m.id)) { n.next.push(m.id); edges.push([r, c, nc]); }
        c = nc;
      }
    });
    const boss = {id: nodes.length, r: ROWS, c: 1.5, next: [], j: 0, t: 'boss'}; nodes.push(boss);
    nodes.filter(n => n.r === ROWS - 1).forEach(n => n.next.push(boss.id));
    const parents = id => nodes.filter(n => n.next.includes(id));
    nodes.sort((a, b) => a.r - b.r).forEach(n => {
      if (n.t) return;
      if (n.r === 0) n.t = 'battle';
      else if (n.r === 3) n.t = 'treasure';
      else if (n.r === ROWS - 1) n.t = 'rest';
      else {
        for (let g = 0; g < 20; g++) {
          const t = pick(['battle', 'battle', 'battle', 'battle', 'mystery', 'mystery', 'elite', 'shop', 'rest'].filter(x => (x !== 'elite' || n.r >= 2) && (x !== 'rest' || (n.r >= 2 && n.r !== 5)) && (x !== 'shop' || n.r >= 1)));
          n.t = t;
          if (!['elite', 'shop', 'rest'].includes(t) || !parents(n.id).some(p => p.t === t)) break;
        }
      }
    });
    nodes.sort((a, b) => a.id - b.id);
    return nodes;
  }
  const NODE_NAME = {battle: 'Battle', elite: 'Tough battle', rest: 'Hot spring', shop: 'Shop', mystery: 'Mystery', treasure: 'Treasure', boss: 'Boss'};

  function newRun() {
    const maxHp = 36 + 4 * (META.up.hp || 0) + (SET.gentle ? 10 : 0);
    RUN = {realm: 0, hp: maxHp, maxHp, coins: 15 + 25 * (META.up.coins || 0), charms: [], items: META.up.snack ? ['melon'] : [], train: {nibble: 0, splash: 0, bonk: 0, mud: 0},
      score: 0, asked: 0, right: 0, streakBest: 0, topics: {}, map: genMap(), at: null, done: [], revived: false, recent: [], gentle: SET.gentle, kills: 0, lastFoe: null};
    META.runs++; saveMeta(); saveRun();
    if (!META.intro) introScreen(); else mapScreen();
  }

  function mapScreen() {
    if (!RUN) return title();
    battle = null; RUN.pending = null; saveRun();
    const rl = realm(), nodes = RUN.map, cur = RUN.at == null ? null : nodes[RUN.at];
    const reach = cur ? cur.next : nodes.filter(n => n.r === 0).map(n => n.id);
    const H = (ROWS + 1) * 92 + 60, Y = n => n.t === 'boss' ? 46 : H - 50 - n.r * 92, X = n => n.t === 'boss' ? 50 : (n.c + 0.5) / LANES * 100 + n.j;
    const lines = nodes.flatMap(n => n.next.map(id => { const m = nodes[id], done = RUN.done.includes(n.id) && RUN.done.includes(m.id); return `<line x1="${X(n)}" y1="${Y(n)}" x2="${X(m)}" y2="${Y(m)}" class="${done ? 'walked' : ''}"/>`; })).join('');
    const strands = rl.strands.map(s => MQ.STRANDS[s].name).join(' · ');
    app.innerHTML = `<div class="screen mapscreen" style="--rc:${rl.col};--ri:${rl.ink}">${hud()}
      <div class="maphead"><div><small>Realm ${RUN.realm + 1} of 4</small><h2>${rl.name}</h2><small class="strands">${SET.mix ? 'All topics mixed' : strands}</small></div></div>
      <div class="mapscroll" id="mapscroll"><div class="map" style="height:${H}px">
        <svg class="maplines" viewBox="0 0 100 ${H}" preserveAspectRatio="none">${lines}</svg>
        ${nodes.map(n => {
          const can = reach.includes(n.id), done = RUN.done.includes(n.id), here = cur && cur.id === n.id;
          return `<button class="node n-${n.t} ${can ? 'can' : ''} ${done ? 'done' : ''} ${here ? 'here' : ''}" style="left:${X(n)}%;top:${Y(n)}px" ${can ? `data-act="go" data-n="${n.id}"` : 'disabled'} aria-label="${NODE_NAME[n.t]}">${ic(n.t)}${here ? `<span class="me">${A.capy(META.hat)}</span>` : ''}</button>`;
        }).join('')}
      </div></div>
      <div class="mapfoot">${charmRow()}${bagRow(false)}<div class="legend">${['battle', 'elite', 'mystery', 'shop', 'rest', 'treasure'].map(t => `<span>${ic(t)}${NODE_NAME[t]}</span>`).join('')}</div></div>
    </div>`;
    const sc = $('#mapscroll'), target = cur ? Y(cur) : H;
    sc.scrollTop = Math.max(0, target - sc.clientHeight * 0.65);
    music(true, RUN.realm);
    if (META.tut < 1) { META.tut = 1; saveMeta(); setTimeout(() => pipSay('Tap a glowing circle to choose where Capy goes next. Each path is different!'), 400); }
  }
  function pipSay(text) { modal(`<div class="pipsay">${A.pip()}<p>${text}</p></div><button class="btn" data-act="close">OK!</button>`, 'tip'); }

  function enterNode(id) {
    const n = RUN.map[id]; RUN.at = id; RUN.done.push(id); RUN.pending = id; saveRun();
    SND.play('click');
    ({battle: () => startBattle('battle'), elite: () => startBattle('elite'), boss: () => startBattle('boss'), rest: restScreen, shop: shopScreen, mystery: eventScreen, treasure: treasureScreen})[n.t]();
  }

  // ---------- battles ----------
  let battle = null;
  const dmgOf = a => Math.max(1, Math.round(a * (RUN.gentle ? 0.55 : 0.75)));
  const streakBonus = s => Math.min(Math.max(0, s - 1), 3) * (has('jar') ? 2 : 1);
  function movePower(id, streak) {
    const m = MOVES[id]; let v = m.base + RUN.train[id] * m.train;
    if (id === 'nibble' && has('carrot')) v += 2;
    if (id === 'splash' && has('wand')) v += 3;
    if (id === 'bonk' && has('snail')) v += 5;
    if (id === 'mud' && has('lilypad')) v += 4;
    v += streakBonus(streak);
    if (m.kind === 'atk' && battle && battle.chili) v *= 2;
    return v;
  }
  function startBattle(type) {
    const rl = realm(), kind = type === 'boss' ? rl.boss : type === 'elite' ? rl.elite : pick(rl.foes.filter(f => f !== RUN.lastFoe));
    RUN.lastFoe = kind;
    const F = FOES[kind];
    battle = {type, kind, foe: {name: F.name, hp: F.hp, max: F.hp, shield: 0, step: 0, charged: false, sleep: has('moon')},
      shield: has('coconut') ? 5 : 0, streak: 0, hints: 1 + (META.up.hint || 0) + (has('owlfeather') ? 1 : 0), chili: false, clover: has('clover'), q: null, move: null, busy: false, turn: 0};
    renderBattle();
  }
  function intentHTML() {
    const e = battle.foe, m = FOES[battle.kind].p[e.step % FOES[battle.kind].p.length];
    if (e.sleep) return `${ic('moon')}<span>Zzz…</span>`;
    if (m.a) return `${ic('sword')}<b>${dmgOf(m.a) * (e.charged ? 2 : 1)}${m.x ? `<small>×${m.x}</small>` : ''}</b>`;
    if (m.d) return `${ic('shield')}<b>+${m.d}</b>`;
    if (m.h) return `${ic('heart')}<b>+${m.h}</b>`;
    return `${ic('fire')}<span>Powering up!</span>`;
  }
  const intentWords = () => {
    const e = battle.foe, m = FOES[battle.kind].p[e.step % FOES[battle.kind].p.length];
    if (e.sleep) return `${e.name} is dozing. Free turn!`;
    if (m.a) return `${e.name} will attack for ${dmgOf(m.a) * (e.charged ? 2 : 1)}${m.x ? `, ${m.x} times` : ''}.`;
    if (m.d) return `${e.name} will put up a shield.`;
    if (m.h) return `${e.name} will heal.`;
    return `${e.name} is powering up: its next attack does double!`;
  };
  function bars() {
    const e = battle.foe;
    return `<div class="fbar me"><b>Capy</b>${hearts()}${battle.shield ? `<span class="sh">${ic('shield')}${battle.shield}</span>` : ''}${battle.streak > 1 ? `<span class="streak">${ic('fire')}${battle.streak}</span>` : ''}</div>
      <div class="fbar foe"><b>${e.name}</b><div class="hpbox">${ic('heart')}<div class="bar foebar"><i style="width:${Math.max(0, 100 * e.hp / e.max)}%"></i><span>${Math.max(0, e.hp)} / ${e.max}</span></div></div>${e.shield ? `<span class="sh">${ic('shield')}${e.shield}</span>` : ''}</div>`;
  }
  const updBars = () => { const b = $('#bars'); if (b) b.innerHTML = bars(); const i = $('#intent'); if (i) i.innerHTML = intentHTML(); const s = $('#meShield'); if (s) s.classList.toggle('on', battle.shield > 0); };
  function renderBattle() {
    const rl = realm();
    app.innerHTML = `<div class="screen battle" style="--rc:${rl.col};--ri:${rl.ink}">
      <div class="stage" id="stage">${A.background(rl.id)}
        <div class="bars" id="bars">${bars()}</div>
        <div class="fighter me" id="me">${A.capy(META.hat)}<div class="bubble-shield ${battle.shield ? 'on' : ''}" id="meShield"></div></div>
        <div class="fighter foe ft-${battle.type}" id="foe"><div class="intent" id="intent">${intentHTML()}</div>${A.monster(battle.kind)}</div>
        <button class="iconbtn stagemenu" data-act="menu" aria-label="Menu">${ic('pause')}</button>
        ${battle.type !== 'battle' ? `<div class="banner">${battle.type === 'boss' ? 'BOSS BATTLE' : 'TOUGH BATTLE'}</div>` : ''}
      </div>
      <div class="panel" id="panel"></div></div>`;
    showMoves();
    placeGround();
    if (groundWatch) { groundWatch.disconnect(); groundWatch.observe($('#stage')); }
    music(true, RUN.realm);
    if (battle.type === 'boss') toast(`<b>${battle.foe.name}</b> blocks the way!`);
  }
  function placeGround() {
    const st = $('#stage'); if (!st) return;
    const w = st.clientWidth, h = st.clientHeight, s = Math.max(w / 400, h / 260);
    st.style.setProperty('--ground', Math.max(4, 68 * s - 34) + 'px');
  }
  window.addEventListener('resize', placeGround);
  const groundWatch = window.ResizeObserver ? new ResizeObserver(() => placeGround()) : null;

  function showMoves() {
    const p = $('#panel'); if (!p) return;
    battle.q = null;
    const tip = META.tut < 2 ? `<div class="tip">${A.pip()}<span>Pick a move! <b>Easy</b> questions do a little, <b>Hard</b> ones hit hardest. The bubble over the enemy shows what it will do next.</span></div>` : `<div class="tip small">${intentWords()}</div>`;
    p.innerHTML = `${tip}<div class="moves">${Object.keys(MOVES).map(id => {
      const m = MOVES[id], v = movePower(id, battle.streak + 1);
      return `<button class="move t${m.tier}" data-act="move" data-m="${id}"><span class="mi">${ic(m.icon)}</span><span class="mt"><b>${m.name}</b><small>${m.kind === 'atk' ? `${v} damage` : `+${v} shield`}</small></span><span class="tier">${TIER[m.tier - 1]}</span></button>`;
    }).join('')}</div>${bagRow(true)}`;
    battle.busy = false;
  }
  function askQuestion(move) {
    if (battle.busy) return;
    battle.move = move;
    const tier = MOVES[move].tier, q = MQ.make(pickTopic(), tier);
    battle.q = q; battle.tried = [];
    renderQuestion();
    SND.play('click');
  }
  function renderQuestion(p = $('#panel'), back = true) {
    const q = battle.q, tier = MOVES[battle.move] ? MOVES[battle.move].tier : battle.tier;
    p.innerHTML = `<div class="qcard">
      <div class="qhead"><span class="tier t${tier}">${TIER[tier - 1]}</span><span class="qtopic">${MQ.TOPICS[q.topic].name}</span>
        <button class="hintbtn" data-act="hint" ${battle.hints ? '' : 'disabled'} aria-label="Ask Pip for a hint">${A.pip()}<b>${battle.hints}</b></button></div>
      <div class="qtext">${q.q}</div>${q.visual ? `<div class="qvis">${q.visual}</div>` : ''}
      <div class="answers">${q.options.map((o, i) => `<button class="ans" data-act="ans" data-i="${i}"><span class="key">${i + 1}</span><span class="av">${o.h}</span></button>`).join('')}</div>
      <div id="fb"></div>
      ${back ? `<button class="linkbtn" data-act="back">← Pick a different move</button>` : ''}</div>`;
    p.scrollTop = 0;
  }
  function useHint() {
    const q = battle && battle.q; if (!q || !battle.hints || battle.answered) return;
    const btns = [...document.querySelectorAll('.ans')], wrong = btns.filter(b => q.options[b.dataset.i].k !== q.ans && !b.disabled);
    if (wrong.length < 2) return toast('Pip has no more clues for this one!');
    battle.hints--;
    shuffle(wrong).slice(0, 2).forEach(b => { b.disabled = true; b.classList.add('gone'); });
    const hb = $('.hintbtn b'); if (hb) hb.textContent = battle.hints; if (!battle.hints) $('.hintbtn').disabled = true;
    SND.play('pop'); toast(`${A.pip('mini')} Psst! It isn't those two.`);
  }

  async function answer(i) {
    const b = battle; if (!b || !b.q || b.busy) return;
    const q = b.q, o = q.options[i], ok = o.k === q.ans, btns = [...document.querySelectorAll('.ans')];
    if (b.mode === 'practice') return practiceAnswer(i);
    if (!ok && b.clover) {
      b.clover = false; btns[i].disabled = true; btns[i].classList.add('bad');
      SND.play('wrong'); toast(`${ic('clover')} Lucky Clover! Have another go.`); return;
    }
    b.busy = true; b.answered = true;
    const back = $('.linkbtn'); if (back) back.remove();
    btns.forEach(x => { x.disabled = true; if (q.options[x.dataset.i].k === q.ans) x.classList.add('good'); });
    noteAnswer(q.topic, ok);
    const m = MOVES[b.move], tier = m.tier;
    if (ok) {
      b.streak++; RUN.streakBest = Math.max(RUN.streakBest, b.streak);
      const pts = Math.round(([10, 20, 40][tier - 1] + 5 * Math.min(b.streak, 6)) * (has('goldstar') ? 1.25 : 1));
      RUN.score += pts;
      if (tier === 3 && has('magnet')) RUN.coins += 5;
      SND.play('correct');
      $('#fb').innerHTML = `<div class="yay">${pick(['Correct!', 'Brilliant!', 'Spot on!', 'Yes!', 'Super!', 'Nailed it!'])} <small>+${pts} points</small></div>`;
      await wait(650);
      const power = movePower(b.move, b.streak);
      b.chili = m.kind === 'atk' ? false : b.chili;
      if (has('shell') && RUN.hp < RUN.maxHp) { RUN.hp++; }
      if (m.kind === 'atk') await hitFoe(power, b.move); else { b.shield += power; SND.play('shield'); floatAt('#me', `+${power} ${ic('shield')}`, 'blue'); updBars(); await wait(500); }
    } else {
      b.streak = has('lotus') ? Math.max(0, b.streak - 1) : 0;
      SND.play('wrong'); btns[i].classList.add('bad');
      $('#fb').innerHTML = `<div class="explain"><b>Not quite! The answer is <span class="good">${q.options.find(x => x.k === q.ans).h}</span></b><p>${q.explain}</p><button class="btn" data-act="cont">Got it</button></div>`;
      $('#fb').scrollIntoView({block: 'nearest', behavior: RM ? 'auto' : 'smooth'});
      floatAt('#me', 'Missed!', 'grey');
      await new Promise(r => { b.cont = r; });
    }
    if (META.tut < 2) { META.tut = 2; saveMeta(); }
    if (b.foe.hp <= 0) return winBattle();
    await foeTurn();
    if (!battle) return;
    if (RUN.hp <= 0) return loseBattle();
    b.turn++; b.answered = false; saveRun();
    showMoves();
  }
  function floatAt(sel, html, cls = '') {
    const el = $(sel), st = $('#stage'); if (!el || !st) return;
    const r = el.getBoundingClientRect(), s = st.getBoundingClientRect(), f = document.createElement('div');
    f.className = 'float ' + cls; f.innerHTML = html; f.style.left = (r.left - s.left + r.width / 2) + 'px'; f.style.top = (r.top - s.top + r.height * 0.2) + 'px';
    st.appendChild(f); setTimeout(() => f.remove(), 1300);
  }
  const anim = (sel, cls, ms) => { const el = $(sel); if (!el || RM) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); setTimeout(() => el.classList.remove(cls), ms); };
  async function hitFoe(dmg, move) {
    const e = battle.foe;
    anim('#me', move === 'bonk' ? 'bonk' : 'lunge', 600);
    await wait(260);
    let d = dmg; const blocked = Math.min(e.shield, d); e.shield -= blocked; d -= blocked;
    e.hp -= d; SND.play('hit'); anim('#foe', 'hurt', 500);
    floatAt('#foe', blocked ? `−${d} <small>(${blocked} blocked)</small>` : `−${d}`, move === 'bonk' ? 'big' : '');
    if (move === 'splash') anim('#stage', 'splashfx', 600);
    if (move === 'bonk') anim('#stage', 'shake', 500);
    updBars(); await wait(550);
  }
  function hurtMe(d) {
    const blocked = Math.min(battle.shield, d); battle.shield -= blocked; d -= blocked;
    RUN.hp -= d; SND.play(d ? 'hurt' : 'shield'); if (d) anim('#me', 'hurt', 500);
    floatAt('#me', d ? `−${d}${blocked ? ` <small>(${blocked} blocked)</small>` : ''}` : `Blocked!`, d ? 'red' : 'blue');
    setHP(); updBars();
  }
  async function foeTurn() {
    const e = battle.foe, pat = FOES[battle.kind].p, m = pat[e.step % pat.length];
    await wait(250);
    if (e.sleep) { e.sleep = false; floatAt('#foe', 'Zzz…', 'grey'); updBars(); await wait(700); return; }
    e.step++;
    if (m.c) { e.charged = true; SND.play('charge'); anim('#foe', 'charge', 700); floatAt('#foe', 'Powering up!', 'orange'); }
    else if (m.d) { e.shield += m.d; SND.play('shield'); floatAt('#foe', `+${m.d} ${ic('shield')}`, 'blue'); }
    else if (m.h) { const h = Math.min(m.h, e.max - e.hp); e.hp += h; SND.play('heal'); floatAt('#foe', `+${h} ${ic('heart')}`, 'green'); }
    else {
      const dmg = dmgOf(m.a) * (e.charged ? 2 : 1); e.charged = false;
      for (let i = 0; i < (m.x || 1); i++) {
        anim('#foe', 'flunge', 500); await wait(220);
        hurtMe(dmg);
        if (has('cactus')) { e.hp -= 2; floatAt('#foe', '−2 🌵', 'small'); }
        await wait(420);
        if (RUN.hp <= 0 || e.hp <= 0) break;
      }
    }
    updBars(); await wait(450);
    if (e.hp <= 0) { winBattle(); battle = null; }
  }
  async function useItem(i) {
    const it = RUN.items[i]; if (!it) return;
    if (!battle) {
      if (it === 'melon') { if (RUN.hp >= RUN.maxHp) return toast('Capy is already full of hearts!'); RUN.items.splice(i, 1); RUN.hp = Math.min(RUN.maxHp, RUN.hp + 10); SND.play('heal'); saveRun(); mapScreen(); toast('Yum! +10 hearts'); return; }
      return toast(`<b>${ITEMS[it].name}</b>: ${ITEMS[it].desc} Use it in a battle.`);
    }
    if (battle.busy || battle.q) return toast('Use snacks before you pick a move.');
    RUN.items.splice(i, 1); saveRun();
    if (it === 'melon') { const h = Math.min(10, RUN.maxHp - RUN.hp); RUN.hp += h; SND.play('heal'); floatAt('#me', `+${h} ${ic('heart')}`, 'green'); setHP(); }
    if (it === 'orange') { battle.shield += 8; SND.play('shield'); floatAt('#me', `+8 ${ic('shield')}`, 'blue'); }
    if (it === 'chili') { battle.chili = true; SND.play('charge'); floatAt('#me', 'Spicy! Double damage', 'orange'); }
    if (it === 'feather') { battle.hints += 2; SND.play('pop'); floatAt('#me', '+2 hints', 'blue'); }
    if (it === 'bubble') { battle.busy = true; await hitFoe(8, 'splash'); battle.busy = false; if (battle.foe.hp <= 0) return winBattle(); }
    updBars(); showMoves();
  }

  function winBattle() {
    const b = battle; if (!b || b.won) return; b.won = true; b.busy = true;
    SND.play('win'); anim('#foe', 'poof', 900);
    const t = b.type, coins = Math.round((t === 'boss' ? 50 : t === 'elite' ? R(28, 36) : R(10, 16)) * (has('piggy') ? 1.5 : 1));
    const heal = Math.min(RUN.maxHp - RUN.hp, 4 + (has('towel') ? 3 : 0));
    RUN.coins += coins; RUN.hp += heal; RUN.kills++; RUN.pending = null;
    RUN.score += t === 'boss' ? 150 : t === 'elite' ? 60 : 25;
    let item = null;
    if (t === 'elite' || Math.random() < 0.35) { item = pick(Object.keys(ITEMS)); if (!addItem(item)) item = 'full'; }
    saveRun();
    setTimeout(() => {
      battle = null;
      if (t === 'boss') return realmClear(coins);
      const charms = t === 'elite' ? freeCharms(3 + (META.up.choice || 0)) : [];
      app.innerHTML = `<div class="screen reward" style="--rc:${realm().col};--ri:${realm().ink}">${hud()}<div class="rbox">
        <h2>You won!</h2><div class="rcapy">${A.capy(META.hat, 'happy')}</div>
        <div class="gains"><span>${ic('coin')} +${coins} coins</span>${heal ? `<span>${ic('heart')} +${heal} hearts</span>` : ''}${item && item !== 'full' ? `<span>${ic(item)} ${ITEMS[item].name}</span>` : ''}${item === 'full' ? `<span class="mut">Snack bag full!</span>` : ''}</div>
        ${charms.length ? `<h3>Pick a charm</h3><div class="cards">${charms.map(c => charmCard(c, 'takecharm')).join('')}</div><button class="linkbtn" data-act="tomap">Skip</button>` : `<button class="btn big" data-act="tomap">Onward!</button>`}
      </div></div>`;
    }, RM ? 300 : 1000);
  }
  function loseBattle() {
    if ((META.up.revive || 0) && !RUN.revived) {
      RUN.revived = true; RUN.hp = Math.ceil(RUN.maxHp / 2); setHP(); saveRun();
      SND.play('heal'); modal(`<div class="pipsay">${A.pip()}<p><b>Second Wind!</b> Capy gets back up with ${RUN.hp} hearts. Keep going!</p></div><button class="btn" data-act="close">Let's go!</button>`);
      battle.turn++; battle.answered = false; battle.busy = false; updBars(); showMoves(); return;
    }
    SND.play('lose'); battle = null; endRun(false);
  }
  function realmClear(coins) {
    const done = REALMS[RUN.realm];
    RUN.score += 100; META.bestRealm = Math.max(META.bestRealm, RUN.realm + 1); saveMeta();
    confetti();
    if (RUN.realm === REALMS.length - 1) { RUN.score += 500; return endRun(true); }
    const charms = freeCharms(3 + (META.up.choice || 0));
    app.innerHTML = `<div class="screen reward" style="--rc:${done.col};--ri:${done.ink}">${hud()}<div class="rbox">
      <h2>${done.name} is saved!</h2><div class="rcapy">${A.capy(META.hat, 'happy')}</div>
      <p>The numbers are back where they belong. Capy has a long soak and gets <b>all hearts back</b>.</p>
      <div class="gains"><span>${ic('coin')} +${coins} coins</span><span>${ic('star')} +250 points</span></div>
      <h3>Boss prize: pick a charm</h3><div class="cards">${charms.map(c => charmCard(c, 'takecharm')).join('')}</div></div></div>`;
    RUN.realm++; RUN.map = genMap(); RUN.at = null; RUN.done = []; RUN.hp = RUN.maxHp; RUN.lastFoe = null; saveRun();
  }

  // ---------- other places on the map ----------
  function placeScreen(title, art, text, body) {
    const rl = realm();
    app.innerHTML = `<div class="screen place" style="--rc:${rl.col};--ri:${rl.ink}">${hud()}<div class="rbox"><h2>${title}</h2><div class="placeart">${art}</div>${text ? `<p>${text}</p>` : ''}${body}</div></div>`;
    music(true, RUN.realm);
  }
  function restScreen() {
    const heal = Math.ceil(RUN.maxHp * 0.4);
    placeScreen('Hot spring', `<div class="soak">${A.capySpring(META.hat)}</div>`, 'Ahh, a warm hot spring. Capy can soak to heal, or practise a move to make it stronger.',
      `<div class="cards two"><button class="card" data-act="soak">${ic('heart')}<b>Soak</b><span>${RUN.hp >= RUN.maxHp ? 'Your hearts are already full.' : `Heal ${Math.min(heal, RUN.maxHp - RUN.hp)} hearts.`}</span></button>
       <button class="card" data-act="trainpick">${ic('boom')}<b>Train</b><span>Make one move stronger for the rest of this run.</span></button></div>`);
  }
  function trainPick() {
    placeScreen('Train a move', `<div class="soak">${A.capySpring(META.hat)}</div>`, 'Which move should Capy practise?',
      `<div class="cards">${Object.keys(MOVES).map(id => { const m = MOVES[id]; return `<button class="card" data-act="train" data-m="${id}">${ic(m.icon)}<b>${m.name}</b><span>${TIER[m.tier - 1]} · ${m.kind === 'atk' ? 'damage' : 'shield'} ${movePower(id, 0)} → ${movePower(id, 0) + m.train}</span></button>`; }).join('')}</div>`);
  }
  function shopScreen() {
    const n = RUN.map[RUN.at];
    if (!n.stock) { n.stock = {items: shuffle(Object.keys(ITEMS)).slice(0, 3), charms: freeCharms(2).map(c => [c, R(40, 58)]), heal: true}; saveRun(); }
    const s = n.stock, price = it => ITEMS[it].price;
    placeScreen('Mango Market', `<div class="shopkeep">${A.monster('monkey')}</div>`, 'Spend your coins! Tap something to buy it.',
      `<h3>Snacks</h3><div class="cards">${s.items.map((it, i) => it ? itemCard(it, 'buyitem', `<em>${ic('coin')} ${price(it)}</em>`).replace('data-it=', `data-i="${i}" data-it=`) : '<div class="card sold">Sold</div>').join('')}</div>
       <h3>Charms</h3><div class="cards">${s.charms.map(([c, p], i) => c ? charmCard(c, 'buycharm', `<em>${ic('coin')} ${p}</em>`).replace('data-c=', `data-i="${i}" data-c=`) : '<div class="card sold">Sold</div>').join('')}</div>
       ${s.heal ? `<div class="cards"><button class="card" data-act="buyheal">${ic('heart')}<b>Mango smoothie</b><span>Heal 12 hearts.</span><em>${ic('coin')} 15</em></button></div>` : ''}
       <button class="btn big" data-act="tomap">Leave the shop</button>`);
  }
  function treasureScreen() {
    const charms = freeCharms(3 + (META.up.choice || 0));
    SND.play('coin');
    placeScreen('Treasure!', `<div class="chest">${ic('treasure')}</div>`, 'A chest full of shiny things. Pick one charm to keep for this run.',
      `<div class="cards">${charms.map(c => charmCard(c, 'takecharm')).join('')}</div>`);
  }
  // Mystery events: little maths puzzles along the way.
  const EVENTS = ['tortoise', 'chest', 'mango', 'beaver', 'well'];
  function eventScreen() {
    const n = RUN.map[RUN.at]; if (!n.ev) { n.ev = pick(EVENTS); saveRun(); }
    const ev = n.ev;
    if (ev === 'tortoise') placeScreen('The Wise Tortoise', `<div class="evart">${A.monster('turtle')}</div>`, '"Answer my <b>3 questions in a row</b> and I\'ll give you a charm," says an old tortoise.',
      `<div class="cards two"><button class="card" data-act="ev" data-v="tortoise">${ic('clover')}<b>Let's do it!</b><span>3 Medium questions.</span></button><button class="card" data-act="tomap">${ic('tent')}<b>No thanks</b><span>Carry on walking.</span></button></div>`);
    if (ev === 'chest') placeScreen('A locked chest', `<div class="chest">${ic('treasure')}</div>`, 'The lock needs the answer to a maths question. Which lock will you try?',
      `<div class="cards two"><button class="card" data-act="ev" data-v="chest2">${ic('coin')}<b>Medium lock</b><span>30 coins inside.</span></button><button class="card" data-act="ev" data-v="chest3">${ic('goldstar')}<b>Hard lock</b><span>A charm inside!</span></button></div><button class="linkbtn" data-act="tomap">Leave it</button>`);
    if (ev === 'mango') placeScreen('A mango tree', `<div class="evart">${ic('orange')}</div>`, 'Ripe fruit everywhere! Eat now, or pack some for later?',
      `<div class="cards two"><button class="card" data-act="ev" data-v="eat">${ic('heart')}<b>Eat</b><span>Heal 10 hearts.</span></button><button class="card" data-act="ev" data-v="pack">${ic('melon')}<b>Pack a snack</b><span>Get a watermelon.</span></button></div>`);
    if (ev === 'beaver') placeScreen('Beaver Bridge', `<div class="evart">${ic('tent')}</div>`, 'The beavers are building a bridge but their sums got muddled. Help them out?',
      `<div class="cards two"><button class="card" data-act="ev" data-v="beaver">${ic('book')}<b>Help</b><span>1 Easy question. Win 20 coins and a snack.</span></button><button class="card" data-act="tomap">${ic('tent')}<b>Walk on</b><span>Maybe next time.</span></button></div>`);
    if (ev === 'well') placeScreen('Wishing well', `<div class="evart">${ic('star')}</div>`, 'Throw in 10 coins and make a wish?',
      `<div class="cards two"><button class="card" data-act="ev" data-v="well" ${RUN.coins < 10 ? 'disabled' : ''}>${ic('coin')}<b>Make a wish</b><span>Pay 10 coins for a mystery snack.</span></button><button class="card" data-act="tomap">${ic('tent')}<b>Keep my coins</b><span>Carry on.</span></button></div>`);
  }
  // A question outside battle (events). Calls done(ok).
  function eventQuestion(tier, title, done) {
    const rl = realm();
    battle = {mode: 'event', q: MQ.make(pickTopic(), tier), tier, hints: 0, busy: false, done, move: null};
    app.innerHTML = `<div class="screen place" style="--rc:${rl.col};--ri:${rl.ink}">${hud()}<div class="rbox"><h2>${title}</h2><div class="panel inline" id="panel"></div></div></div>`;
    renderQuestion($('#panel'), false);
  }
  async function eventAnswer(i) {
    const b = battle, q = b.q, ok = q.options[i].k === q.ans, btns = [...document.querySelectorAll('.ans')];
    b.busy = true; btns.forEach(x => { x.disabled = true; if (q.options[x.dataset.i].k === q.ans) x.classList.add('good'); });
    noteAnswer(q.topic, ok);
    if (ok) { RUN.score += [10, 20, 40][b.tier - 1]; SND.play('correct'); $('#fb').innerHTML = `<div class="yay">Correct!</div>`; await wait(700); }
    else { btns[i].classList.add('bad'); SND.play('wrong'); $('#fb').innerHTML = `<div class="explain"><b>The answer is <span class="good">${q.options.find(x => x.k === q.ans).h}</span></b><p>${q.explain}</p><button class="btn" data-act="cont">OK</button></div>`; await new Promise(r => { b.cont = r; }); }
    battle = null; saveRun(); b.done(ok);
  }
  function resultScreen(title, text, body = '') {
    placeScreen(title, `<div class="rcapy">${A.capy(META.hat)}</div>`, text, body + `<button class="btn big" data-act="tomap">Onward!</button>`);
  }
  function runEvent(v) {
    if (v === 'tortoise') {
      let got = 0;
      const next = () => eventQuestion(2, `Tortoise question ${got + 1} of 3`, ok => {
        if (!ok) { RUN.coins += 10; return resultScreen('Good try!', 'The tortoise smiles and gives you 10 coins for trying.'); }
        got++; if (got < 3) return next();
        const charms = freeCharms(3);
        placeScreen('Three in a row!', `<div class="evart">${A.monster('turtle')}</div>`, '"Very wise!" says the tortoise. Pick a charm.', `<div class="cards">${charms.map(c => charmCard(c, 'takecharm')).join('')}</div>`);
      });
      return next();
    }
    if (v === 'chest2' || v === 'chest3') return eventQuestion(v === 'chest2' ? 2 : 3, 'Crack the lock', ok => {
      if (!ok) return resultScreen('The lock jams', 'Never mind, the explanation will help next time!');
      if (v === 'chest2') { RUN.coins += 30; SND.play('coin'); return resultScreen('Click! It opens', `You found ${ic('coin')} 30 coins.`); }
      const c = freeCharms(1)[0]; addCharm(c); SND.play('coin'); saveRun();
      return resultScreen('Click! It opens', `You found the <b>${CHARMS[c].name}</b>: ${CHARMS[c].desc}`, `<div class="cards"><div class="card">${ic(c)}<b>${CHARMS[c].name}</b></div></div>`);
    });
    if (v === 'eat') { RUN.hp = Math.min(RUN.maxHp, RUN.hp + 10); SND.play('heal'); saveRun(); return resultScreen('Delicious!', 'Capy munches happily. +10 hearts.'); }
    if (v === 'pack') { const ok = addItem('melon'); saveRun(); return resultScreen(ok ? 'Packed!' : 'Bag full', ok ? 'A watermelon goes in the snack bag.' : 'Your snack bag is already full.'); }
    if (v === 'beaver') return eventQuestion(1, 'Help the beavers', ok => {
      if (!ok) return resultScreen('Oops!', 'The beavers laugh and say thanks for trying.');
      RUN.coins += 20; const it = pick(Object.keys(ITEMS)), got = addItem(it); SND.play('coin'); saveRun();
      return resultScreen('Thank you!', `The beavers give you ${ic('coin')} 20 coins${got ? ` and a <b>${ITEMS[it].name}</b>` : ''}.`);
    });
    if (v === 'well') { if (RUN.coins < 10) return; RUN.coins -= 10; const it = pick(Object.keys(ITEMS)), got = addItem(it); SND.play('pop'); saveRun(); return resultScreen('Plop!', got ? `A <b>${ITEMS[it].name}</b> floats up from the well!` : 'A snack floats up, but your bag is full.'); }
  }

  // ---------- end of a run ----------
  function endRun(won) {
    const r = RUN, stars = Math.max(1, Math.round(r.score / 100)), acc = r.asked ? Math.round(100 * r.right / r.asked) : 0;
    META.stars += stars; META.earned += stars; META.best = Math.max(META.best, r.score); if (won) META.wins++; saveMeta();
    const tps = Object.entries(r.topics).map(([t, [a, b]]) => ({t, a, b, n: a + b, p: a / (a + b)}));
    const strong = tps.filter(x => x.n >= 2 && x.p >= 0.8).sort((a, b) => b.a - a.a).slice(0, 3), weak = tps.filter(x => x.b > 0).sort((a, b) => a.p - b.p || b.b - a.b).slice(0, 3);
    const name = window.FamilyScores ? FamilyScores.name() : '';
    if (r.score > 0 && window.FamilyScores && name) FamilyScores.submit('capyquest', 'score', r.score, {player: name, detail: `${won ? 'beat The Muddle' : 'reached ' + REALMS[r.realm].name}, ${acc}% right`});
    RUN = null; save('run', null);
    if (won) confetti();
    music(false);
    app.innerHTML = `<div class="screen end ${won ? 'won' : ''}"><div class="rbox">
      <h1>${won ? 'Hot Spring Valley is saved!' : 'Capy needs a nap'}</h1>
      <div class="rcapy">${won ? A.capySpring(META.hat) : A.capy(META.hat, 'sleepy')}</div>
      <p>${won ? 'You beat The Muddle and put every number back where it belongs. Amazing maths!' : `Capy made it to <b>${REALMS[r.realm].name}</b>. Every run makes you stronger. Spend your stars at Capy Camp!`}</p>
      <div class="statgrid"><div><b>${r.score.toLocaleString('en-GB')}</b><span>points</span></div><div><b>${r.right}/${r.asked}</b><span>right (${acc}%)</span></div><div><b>${r.streakBest}</b><span>best streak</span></div><div><b>+${stars}</b><span>${ic('star')} stars</span></div></div>
      ${strong.length ? `<p class="note"><b>Super at:</b> ${strong.map(x => MQ.TOPICS[x.t].name).join(', ')}</p>` : ''}
      ${weak.length ? `<p class="note"><b>Worth practising:</b> ${weak.map(x => MQ.TOPICS[x.t].name).join(', ')}</p>` : ''}
      ${r.score >= META.best && r.score > 0 ? `<p class="best">${ic('trophy')} New best score!</p>` : ''}
      <div class="btnrow"><button class="btn big" data-act="new">Play again</button><button class="btn alt" data-act="camp">Capy Camp</button><button class="btn alt" data-act="title">Title</button></div>
    </div></div>`;
  }

  // ---------- title, intro, camp, skill book, settings ----------
  function title() {
    battle = null; music(false); closeModal();
    const name = window.FamilyScores ? FamilyScores.name() : '';
    app.innerHTML = `<div class="screen title"><a class="back" href="../games/">← Family Games</a>
      <div class="logo"><h1>Capy Quest</h1><p>The Number Muddle</p></div>
      <div class="titleart">${A.capySpring(META.hat)}</div>
      <div class="namebox"><label for="name">Your name</label><input id="name" maxlength="16" placeholder="Type your name" value="${esc(name)}" autocomplete="off"></div>
      <div class="menu">
        ${RUN ? `<button class="btn big" data-act="continue">Continue <small>${REALMS[RUN.realm].name} · ${RUN.hp} ${ic('heart')}</small></button>` : ''}
        <button class="btn ${RUN ? 'alt' : 'big'}" data-act="new">${RUN ? 'New adventure' : 'Start adventure'}</button>
        <div class="row"><button class="btn alt" data-act="camp">${ic('tent')} Camp <small>${ic('star')}${META.stars}</small></button><button class="btn alt" data-act="book">${ic('book')} Skills</button></div>
        <div class="row"><button class="btn alt" data-act="settings">${ic('gear')} Settings</button><a class="btn alt" href="../leaderboard/">${ic('trophy')} Scores</a></div>
      </div>
      ${META.best ? `<p class="mut">Best score ${META.best.toLocaleString('en-GB')} · ${META.wins} win${META.wins === 1 ? '' : 's'} · ${META.runs} run${META.runs === 1 ? '' : 's'}</p>` : '<p class="mut">A maths adventure for Year 5</p>'}
    </div>`;
  }
  const needName = () => { const el = $('#name'), n = el ? el.value.trim() : (window.FamilyScores ? FamilyScores.name() : 'x'); if (!n) { toast('Type your name first, so your scores go on the family leaderboard!'); el && el.focus(); return false; } if (window.FamilyScores) FamilyScores.setName(n); return true; };
  const INTRO = [
    ['Welcome to Hot Spring Valley!', 'Capy the capybara loves three things: warm hot springs, yuzu fruit, and <b>numbers</b>. Every number in the valley has its own special place.'],
    ['Oh no, The Muddle!', 'A grumpy purple fog called <b>The Muddle</b> has jumbled up all the numbers. Its muddled minions are everywhere!'],
    ['Maths is Capy\'s power', 'In battle, pick a move and answer the question. <b>Easy</b> questions do a little damage, <b>Hard</b> ones do lots. Get them right in a row for a <b>streak</b> bonus!'],
    ['Pip will help', 'I\'m Pip! Tap me during a question and I\'ll rule out two wrong answers. If you get one wrong, I\'ll show you how to work it out. Ready?'],
  ];
  function introScreen(i = 0) {
    const [h, p] = INTRO[i];
    app.innerHTML = `<div class="screen intro"><div class="rbox"><div class="introart">${i === 1 ? A.monster('muddle') : i === 3 ? A.pip('big') : i === 2 ? A.capy(META.hat) : A.capySpring(META.hat)}</div>
      <h2>${h}</h2><p>${p}</p><div class="dots">${INTRO.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</div>
      <button class="btn big" data-act="intro" data-i="${i + 1}">${i === INTRO.length - 1 ? "Let's go!" : 'Next'}</button></div></div>`;
  }
  function campScreen() {
    const up = Object.entries(UPS).map(([k, u]) => {
      const lv = META.up[k] || 0, max = u.costs.length, cost = u.costs[lv];
      return `<div class="upg">${ic(u.icon)}<div><b>${u.name}</b><span>${u.desc}</span><div class="pips">${u.costs.map((_, i) => `<i class="${i < lv ? 'on' : ''}"></i>`).join('')}</div></div>
        ${lv < max ? `<button class="btn small" data-act="buyup" data-k="${k}" ${META.stars < cost ? 'disabled' : ''}>${ic('star')}${cost}</button>` : '<span class="maxed">Max</span>'}</div>`;
    }).join('');
    const hats = Object.entries(HATS).map(([k, [n, c]]) => {
      const own = META.hats.includes(k) || !c;
      return `<button class="hat ${META.hat === k ? 'on' : ''}" data-act="hat" data-k="${k}">${A.capy(k)}<b>${n}</b><small>${own ? (META.hat === k ? 'Wearing' : 'Wear') : `${ic('star')}${c}`}</small></button>`;
    }).join('');
    app.innerHTML = `<div class="screen camp"><div class="topbar"><button class="iconbtn" data-act="title">←</button><h2>Capy Camp</h2><span class="chip">${ic('star')}<b>${META.stars}</b></span></div>
      <p class="mut">Earn stars on every run, then spend them here. Upgrades last forever!</p>
      <h3>Upgrades</h3><div class="upgs">${up}</div><h3>Hats</h3><div class="hats">${hats}</div></div>`;
  }
  function bookScreen() {
    const rows = Object.entries(MQ.STRANDS).map(([s, info]) => {
      const ts = Object.values(MQ.TOPICS).filter(t => t.strand === s);
      return `<div class="strand" style="--sc:${info.color}"><h3>${info.name}</h3>${ts.map(t => {
        const st = STATS[t.id] || {r: 0, w: 0}, n = st.r + st.w, p = n ? Math.round(100 * st.r / n) : 0, star = st.r >= 5 && p >= 80;
        return `<button class="topic" data-act="practice" data-t="${t.id}"><span class="tn">${t.name}${star ? ` ${ic('star', 'tiny')}` : ''}</span><span class="tb"><i style="width:${p}%"></i></span><span class="tp">${n ? `${st.r}/${n}` : 'new'}</span></button>`;
      }).join('')}</div>`;
    }).join('');
    app.innerHTML = `<div class="screen book"><div class="topbar"><button class="iconbtn" data-act="title">←</button><h2>Skill Book</h2><span></span></div>
      <p class="mut">Every Year 5 maths topic in the game. The bar shows how many you've got right. Earn a ${ic('star', 'tiny')} with 5 right and 80% or more. Tap a topic to practise it (no enemies!). Capy asks more questions on the topics you find tricky.</p>${rows}</div>`;
  }
  const PRACTICE_TIERS = [1, 1, 2, 2, 3, 3];
  function practice(topic) {
    battle = {mode: 'practice', topic, n: 0, right: 0, hints: 1, busy: false};
    nextPractice();
  }
  function nextPractice() {
    const b = battle;
    if (b.n >= PRACTICE_TIERS.length) {
      SND.play(b.right >= 5 ? 'win' : 'coin');
      app.innerHTML = `<div class="screen place"><div class="rbox"><h2>${MQ.TOPICS[b.topic].name}</h2><div class="rcapy">${A.capy(META.hat)}</div><p>You got <b>${b.right} out of ${PRACTICE_TIERS.length}</b> right!</p>
        <div class="btnrow"><button class="btn big" data-act="practice" data-t="${b.topic}">Again</button><button class="btn alt" data-act="book">Skill Book</button></div></div></div>`;
      battle = null; return;
    }
    b.tier = PRACTICE_TIERS[b.n]; b.q = MQ.make(b.topic, b.tier); b.busy = false; b.answered = false;
    app.innerHTML = `<div class="screen place practice"><div class="topbar"><button class="iconbtn" data-act="book">←</button><h2>Practice ${b.n + 1}/${PRACTICE_TIERS.length}</h2><span class="chip">${b.right} ${ic('star')}</span></div><div class="panel inline" id="panel"></div></div>`;
    renderQuestion($('#panel'), false);
  }
  async function practiceAnswer(i) {
    const b = battle, q = b.q, ok = q.options[i].k === q.ans, btns = [...document.querySelectorAll('.ans')];
    b.busy = true; b.answered = true; btns.forEach(x => { x.disabled = true; if (q.options[x.dataset.i].k === q.ans) x.classList.add('good'); });
    noteAnswer(q.topic, ok); b.n++;
    if (ok) { b.right++; SND.play('correct'); $('#fb').innerHTML = `<div class="yay">Correct!</div>`; await wait(800); }
    else { btns[i].classList.add('bad'); SND.play('wrong'); $('#fb').innerHTML = `<div class="explain"><b>The answer is <span class="good">${q.options.find(x => x.k === q.ans).h}</span></b><p>${q.explain}</p><button class="btn" data-act="cont">Next</button></div>`; await new Promise(r => { b.cont = r; }); }
    if (battle === b) nextPractice();
  }
  function settingsScreen() {
    const tog = (k, label, sub) => `<label class="set"><span><b>${label}</b><small>${sub}</small></span><input type="checkbox" data-set="${k}" ${SET[k] ? 'checked' : ''}><i></i></label>`;
    app.innerHTML = `<div class="screen settings"><div class="topbar"><button class="iconbtn" data-act="${RUN && battleBack ? 'resume' : 'title'}">←</button><h2>Settings</h2><span></span></div>
      ${tog('sound', 'Sound effects', 'Beeps, bonks and splashes')}${tog('music', 'Music', 'A gentle tune while you play')}
      ${tog('gentle', 'Gentle mode', 'More hearts and softer enemy attacks. Starts on the next new run.')}
      ${tog('mix', 'Mix all topics', 'Off: each realm has its own topics. On: questions come from every topic.')}
      <h3>Topics to include</h3><div class="strandtogs">${Object.entries(MQ.STRANDS).map(([s, i]) => `<label class="set"><span><b>${i.name}</b></span><input type="checkbox" data-strand="${s}" ${SET.strands[s] ? 'checked' : ''}><i></i></label>`).join('')}</div>
      <h3>For grown-ups</h3><p class="mut">Questions follow the Year 5 maths programme of study (England): place value to 1,000,000, rounding, negative numbers, Roman numerals, written addition, subtraction, multiplication and division, factors, multiples, primes, square and cube numbers, fractions, decimals and percentages, measures, perimeter, area, volume, time, money, angles, shapes, coordinates, line graphs and timetables. Easy, Medium and Hard tiers grow from Year 4 recap to the top of Year 5. Progress is saved on this device only.</p>
      <button class="btn alt" data-act="reset">Reset all progress</button></div>`;
  }
  let battleBack = false;
  function menu() {
    modal(`<h2>Paused</h2><div class="menu">
      <button class="btn big" data-act="close">Keep playing</button>
      <button class="btn alt" data-act="msound">${ic(SET.sound ? 'sound' : 'mute')} Sound: ${SET.sound ? 'on' : 'off'}</button>
      ${RUN ? `<div class="mcharms">${RUN.charms.length ? RUN.charms.map(c => `<div class="mc">${ic(c)}<span><b>${CHARMS[c].name}</b> ${CHARMS[c].desc}</span></div>`).join('') : '<p class="mut">No charms yet. Find them in treasure chests, tough battles and shops.</p>'}</div>` : ''}
      <button class="btn alt" data-act="title">Save and go to title</button>
      ${RUN ? '<button class="linkbtn" data-act="giveup">Give up this run</button>' : ''}</div>`);
  }

  // ---------- input ----------
  const ACT = {
    new: () => { if (!needName()) return; if (RUN && !confirm('Start a new adventure? Your current run will be lost.')) return; if (RUN) { RUN = null; } newRun(); },
    continue: () => {
      if (!needName()) return;
      const p = RUN.pending;
      if (p != null && RUN.map[p]) return ({battle: () => startBattle('battle'), elite: () => startBattle('elite'), boss: () => startBattle('boss'), rest: restScreen, shop: shopScreen, mystery: eventScreen, treasure: treasureScreen})[RUN.map[p].t]();
      mapScreen();
    },
    intro: el => { const i = Number(el.dataset.i); if (i >= INTRO.length) { META.intro = true; saveMeta(); mapScreen(); } else introScreen(i); },
    go: el => enterNode(Number(el.dataset.n)),
    move: el => askQuestion(el.dataset.m),
    back: () => { if (battle && !battle.busy && !battle.answered) { showMoves(); } },
    ans: el => { if (!battle) return; if (battle.mode === 'event') { if (!battle.busy) eventAnswer(Number(el.dataset.i)); } else answer(Number(el.dataset.i)); },
    cont: () => { if (battle && battle.cont) { const c = battle.cont; battle.cont = null; c(); } },
    hint: useHint,
    item: el => useItem(Number(el.dataset.i)),
    charminfo: el => toast(`${ic(el.dataset.c)} <b>${CHARMS[el.dataset.c].name}</b>: ${CHARMS[el.dataset.c].desc}`, 3000),
    takecharm: el => { addCharm(el.dataset.c); SND.play('coin'); saveRun(); mapScreen(); toast(`${ic(el.dataset.c)} Got the <b>${CHARMS[el.dataset.c].name}</b>!`); },
    tomap: () => { saveRun(); mapScreen(); },
    soak: () => { RUN.hp = Math.min(RUN.maxHp, RUN.hp + Math.ceil(RUN.maxHp * 0.4)); SND.play('heal'); saveRun(); mapScreen(); toast('Ahhh. Capy feels much better.'); },
    trainpick: trainPick,
    train: el => { RUN.train[el.dataset.m]++; SND.play('shield'); saveRun(); mapScreen(); toast(`${MOVES[el.dataset.m].name} is stronger!`); },
    buyitem: el => { const s = RUN.map[RUN.at].stock, i = Number(el.dataset.i), it = s.items[i]; if (RUN.coins < ITEMS[it].price) return toast('Not enough coins!'); if (!addItem(it)) return toast('Your snack bag is full!'); RUN.coins -= ITEMS[it].price; s.items[i] = null; SND.play('coin'); saveRun(); shopScreen(); },
    buycharm: el => { const s = RUN.map[RUN.at].stock, i = Number(el.dataset.i), [c, p] = s.charms[i]; if (RUN.coins < p) return toast('Not enough coins!'); RUN.coins -= p; addCharm(c); s.charms[i] = [null]; SND.play('coin'); saveRun(); shopScreen(); },
    buyheal: () => { const s = RUN.map[RUN.at].stock; if (RUN.coins < 15) return toast('Not enough coins!'); if (RUN.hp >= RUN.maxHp) return toast('Capy is already full of hearts!'); RUN.coins -= 15; RUN.hp = Math.min(RUN.maxHp, RUN.hp + 12); s.heal = false; SND.play('heal'); saveRun(); shopScreen(); },
    ev: el => runEvent(el.dataset.v),
    camp: () => campScreen(),
    book: () => { battle = null; bookScreen(); },
    practice: el => practice(el.dataset.t),
    settings: () => { battleBack = false; settingsScreen(); },
    title: () => { closeModal(); title(); },
    resume: () => mapScreen(),
    menu: () => menu(),
    close: () => closeModal(),
    msound: () => { SET.sound = !SET.sound; saveSet(); SND.music(musicOn); menu(); },
    giveup: () => { if (!confirm('Give up this run? You still get stars for your points.')) return; closeModal(); battle = null; endRun(false); },
    buyup: el => { const k = el.dataset.k, lv = META.up[k] || 0, c = UPS[k].costs[lv]; if (META.stars < c) return; META.stars -= c; META.up[k] = lv + 1; saveMeta(); SND.play('win'); campScreen(); },
    hat: el => { const k = el.dataset.k, c = HATS[k][1]; if (!META.hats.includes(k) && c) { if (META.stars < c) return toast(`You need ${c} stars for that hat.`); META.stars -= c; META.hats.push(k); SND.play('coin'); } META.hat = k; saveMeta(); campScreen(); },
    reset: () => { if (!confirm('Reset ALL progress: stars, upgrades, hats, skill book and the current run?')) return; ['meta', 'stats', 'run'].forEach(k => { try { localStorage.removeItem('capy-' + k); } catch (e) {} }); location.reload(); },
  };
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]'); if (!el || el.disabled) return;
    SND.init();
    const f = ACT[el.dataset.act]; if (f) { e.preventDefault(); f(el); }
  });
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.set) { SET[t.dataset.set] = t.checked; saveSet(); if (t.dataset.set === 'sound' || t.dataset.set === 'music') SND.music(false); }
    if (t.dataset.strand) {
      SET.strands[t.dataset.strand] = t.checked;
      if (!Object.values(SET.strands).some(Boolean)) { SET.strands[t.dataset.strand] = true; t.checked = true; toast('Keep at least one topic switched on!'); }
      saveSet();
    }
  });
  document.addEventListener('input', e => { if (e.target.id === 'name' && window.FamilyScores) FamilyScores.setName(e.target.value); });
  document.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT') return;
    const n = Number(e.key);
    if ($('#modal') && (e.key === 'Enter' || e.key === 'Escape')) { closeModal(); return; }
    if (n >= 1 && n <= 4) {
      const a = document.querySelectorAll('.ans'); if (a.length && a[n - 1] && !a[n - 1].disabled) { a[n - 1].click(); return; }
      const m = document.querySelectorAll('.move'); if (m.length && m[n - 1]) m[n - 1].click();
    }
    if (e.key === 'Enter') { const c = document.querySelector('[data-act="cont"]'); if (c) c.click(); }
    if (e.key === 'h' || e.key === 'H') useHint();
  });

  // ---------- start ----------
  const mode = new URLSearchParams(location.search).get('mode');
  if (mode === 'book') bookScreen(); else title();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  window.CapyDebug = {get run() { return RUN; }, get battle() { return battle; }, newRun, mapScreen, startBattle, endRun, realmClear, restScreen, shopScreen, eventScreen, treasureScreen, campScreen, bookScreen, settingsScreen,
    ask(topic, tier) { battle.q = MQ.make(topic, tier); battle.move = ['nibble', 'splash', 'bonk'][tier - 1]; renderQuestion(); }};
})();
