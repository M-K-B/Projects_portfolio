import { drawGraduation, graduationDuration } from './graduationScene.js';

// Artwork and timed routines adapted from Michael at work pixel (3).html.
const durations = { river: 12.6, collect: 15, grad: graduationDuration, study: 11 };
export const sceneDuration = (key) => durations[key] ?? 8;

export function createPixelScene(C) {
  const W = 160,
    H = 100;
  const r = (x, y, w, h, c) => {
    C.fillStyle = c;
    C.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const px = (x, y, c) => r(x, y, 1, 1, c);
  function circ(cx, cy, rad, c) {
    for (let y = -rad; y <= rad; y++) {
      const w = Math.floor(Math.sqrt(rad * rad - y * y + rad * 0.6));
      r(cx - w, cy + y, w * 2 + 1, 1, c);
    }
  }
  function dither(x, y, w, h, c, par = 0) {
    C.fillStyle = c;
    for (let j = 0; j < h; j++) for (let i = (j + par) % 2; i < w; i += 2) C.fillRect(x + i, y + j, 1, 1);
  }
  let sd = 11;
  const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;

  // tiny 3x5 pixel font, five rows per glyph
  const F = {
    F: '### #.. ##. #.. #..',
    S: '.## #.. .#. ..# ##.',
    A: '.#. #.# ### #.# #.#',
    C: '.## #.. #.. #.. .##',
    D: '##. #.# #.# #.# ##.',
    E: '### #.. ##. #.. ###',
    G: '.## #.. #.# #.# .##',
    H: '#.# #.# ### #.# #.#',
    I: '### .#. .#. .#. ###',
    K: '#.# #.# ##. #.# #.#',
    L: '#.. #.. #.. #.. ###',
    N: '##. #.# #.# #.# #.#',
    O: '.#. #.# #.# #.# .#.',
    P: '##. #.# ##. #.. #..',
    R: '##. #.# ##. #.# #.#',
    T: '### .#. .#. .#. .#.',
    U: '#.# #.# #.# #.# ###',
    V: '#.# #.# #.# #.# .#.',
    W: '#.# #.# #.# ### #.#',
    Y: '#.# #.# .#. .#. .#.',
    '/': '..# ..# .#. #.. #..',
    '?': '##. ..# .#. ... .#.',
    0: '### #.# #.# #.# ###',
    1: '.#. ##. .#. .#. ###',
    2: '##. ..# .#. #.. ###',
    3: '##. ..# .#. ..# ##.',
    4: '#.# #.# ### ..# ..#',
    5: '### #.. ##. ..# ##.',
    6: '.## #.. ### #.# ###',
    7: '### ..# .#. .#. .#.',
    8: '### #.# ### #.# ###',
    9: '### #.# ### ..# ##.',
  };
  for (const k in F) F[k] = F[k].replace(/ /g, '');
  function txt(s, x, y, c, sc = 1) {
    C.fillStyle = c;
    for (const ch of s) {
      const g = F[ch];
      if (g)
        for (let i = 0; i < 15; i++)
          if (g[i] === '#') C.fillRect(x + (i % 3) * sc, y + Math.floor(i / 3) * sc, sc, sc);
      x += 4 * sc;
    }
  }
  const tw = (s) => s.length * 4 - 1;

  // ---------- sprite ----------
  const HEAD = [
    '....kkkkkkkkkk....',
    '...kHHHHHHHHHHk...',
    '..kHHHHHHHHHHHHk..',
    '.kHHHHHHHHHHHHHHk.',
    '.kHHSSSSSSSSSSHHk.',
    '.kSSbbbSSSSbbbSSk.',
    'kkSSSSSSSSSSSSSSkk',
    'kSkSSESSSSSSESSkSk',
    'kSkSSESSSSSSESSkSk',
    '.kSSSSSSNNSSSSSSk.',
    '.kSSSSSNNNNSSSSSk.',
    '.kSSSSBBBBBBSSSSk.',
    '.kSSSSLLLLLLSSSSk.',
    '..kSSSllllllSSSk..',
    '..kSSSSSSSSSSSSk..',
    '...kkSSBBBBSSkk...',
    '.....kkkkkkkk.....',
  ];
  const BEANIE = [
    '....kkkkkkkkkk....',
    '...kDDDDWWDDDDk...',
    '..kDDDDWDDWDDDDk..',
    '.kDDDDDDDDDDDDDDk.',
    'kddddddddddddddddk',
    'kddddddddddddddddk',
  ];
  const PAL = {
    k: '#1a1010',
    H: '#161110',
    S: '#6b4331',
    s: '#5a3626',
    b: '#161110',
    E: '#0c0605',
    N: '#4f2f22',
    B: '#161110',
    L: '#6e3f35',
    l: '#a8665d',
    D: '#1c1d20',
    d: '#2a2b30',
    W: '#e6e6e6',
  };
  const SK = '#6b4331';
  const OUT = {
    grad: { top: '#141418', sh: '#0b0b0e', col: '#f2f2f2' },
    river: { top: '#1d1e22', sh: '#121316', col: '#1d1e22' },
    desk: { top: '#f5c733', sh: '#c19022', col: '#f6de75' },
    study: { top: '#7b535e', sh: '#583c49', col: '#faf1e0' },
    collect: { top: '#2a4d96', sh: '#1f3a73', col: '#2a4d96' },
    code: { top: '#1b1b1f', sh: '#111114', col: '#f2f2f2' },
  };
  const outlined = (paint) => (x, y, w, h, c) => {
    paint(x - 1, y - 1, w + 2, h + 2, '#1a1010');
    paint(x, y, w, h, c);
  };
  const seg = outlined(r);
  const screenPens = { r, seg };

  function drawHead(ox, oy, beanie, blink, r) {
    for (let j = 0; j < HEAD.length; j++) {
      const row = beanie && j < BEANIE.length ? BEANIE[j] : HEAD[j];
      for (let i = 0; i < 18; i++) {
        let ch = row[i];
        if (ch === '.') continue;
        if (blink && ch === 'E') ch = j === 8 ? 'k' : 'S';
        r(ox + i, oy + j, 1, 1, PAL[ch]);
      }
    }
    if (!beanie) r(ox + 5, oy + 2, 3, 1, '#2a2120');
  }

  function drawMe(ox, oy, k, f, t, pose = {}, { r, seg } = screenPens) {
    const O = OUT[k],
      top = O.top;
    // legs
    const cr = pose.cr ?? 0;
    const lL = pose.walk && f % 4 === 1 ? -2 : 0;
    const lR = pose.walk && f % 4 === 3 ? -2 : 0;
    seg(ox + 6, oy + 31 + lL + cr, 4, 7 - cr, '#24272e');
    seg(ox + 14, oy + 31 + lR + cr, 4, 7 - cr, '#24272e');
    r(ox + 4, oy + 37 + lL, 7, 3, '#101010');
    r(ox + 13, oy + 37 + lR, 7, 3, '#101010');
    r(ox + 5, oy + 37 + lL, 3, 1, '#2d2d2d');
    r(ox + 14, oy + 37 + lR, 3, 1, '#2d2d2d');
    oy += cr - (pose.walk ? f % 2 : 0);
    // hood behind neck
    if (k === 'code') seg(ox + 5, oy + 15, 14, 3, top);
    // torso
    r(ox + 3, oy + 17, 18, 14, '#1a1010');
    r(ox + 4, oy + 18, 16, 12, top);
    r(ox + 5, oy + 17, 14, 1, top);
    r(ox + 16, oy + 18, 4, 12, O.sh);
    r(ox + 5, oy + 29, 14, 2, '#24272e');
    if (k === 'river') {
      r(ox + 12, oy + 19, 1, 10, '#5a5e64');
      r(ox + 8, oy + 14, 8, 4, O.col);
      r(ox + 7, oy + 17, 10, 1, '#d4ef3a');
    } else r(ox + 9, oy + 16, 6, 2, O.col);
    if (k === 'desk') {
      r(ox + 14, oy + 21, 4, 3, '#fff');
      r(ox + 15, oy + 22, 2, 1, '#9aa6b2');
    }
    if (k === 'code') {
      r(ox + 10, oy + 17, 4, 1, '#f2f2f2');
      r(ox + 11, oy + 18, 2, 1, '#f2f2f2');
      r(ox + 9, oy + 18, 1, 5, '#e6e6e6');
      r(ox + 14, oy + 18, 1, 5, '#e6e6e6');
    }
    if (k === 'grad') {
      seg(ox + 3, oy + 18, 18, 18, top);
      r(ox + 4, oy + 17, 16, 1, top);
      r(ox + 17, oy + 18, 4, 18, O.sh);
      r(ox + 7, oy + 25, 1, 11, '#26262e');
      r(ox + 15, oy + 25, 1, 11, O.sh);
      r(ox + 11, oy + 17, 2, 5, '#f2f2f2');
      r(ox + 11, oy + 19, 2, 3, '#7a1f2b');
      for (const [x, y, w, h] of [
        [6, 17, 4, 2],
        [14, 17, 4, 2],
        [8, 19, 2, 3],
        [14, 19, 2, 3],
      ])
        r(ox + x, oy + y, w, h, '#3aa0d8');
    }
    if (pose.box) {
      seg(ox + 1, oy + 21, 22, 8, '#c49a6c');
      r(ox + 11, oy + 21, 2, 8, '#dcbd8e');
      r(ox + 1, oy + 21, 22, 1, '#d4ac7e');
    }
    // head
    const blink = t % 3.7 < 0.15;
    drawHead(ox + 3, oy - 1, k === 'river', blink, r);
    if (k === 'grad') {
      r(ox + 5, oy - 2, 14, 5, top);
      r(ox + 5, oy + 2, 14, 1, '#2a2a30');
      r(ox, oy - 4, 24, 3, '#1a1010');
      r(ox + 1, oy - 4, 22, 2, top);
      r(ox + 1, oy - 4, 22, 1, '#2e2e36');
      r(ox + 12, oy - 4, 10, 1, '#ffcf1f');
      const sw = f % 6 < 3 ? 0 : 1;
      r(ox + 22 + sw, oy - 3, 1, 6, '#ffcf1f');
      r(ox + 21 + sw, oy + 3, 3, 2, '#ffcf1f');
    }
    // arms
    if (k === 'river') {
      seg(ox + 0, oy + 18, 3, 10, top);
      seg(ox + 0, oy + 28, 3, 3, SK);
      if (pose.gate) {
        seg(ox + 21, oy + 18, 7, 3, top);
        seg(ox + 28, oy + 17, 3, 3, SK);
      } else {
        const wv = f % 4 < 2 ? 0 : 1;
        seg(ox + 21, oy + 14, 3, 5, top);
        seg(ox + 23, oy + 9, 3, 6, top);
        seg(ox + 24 + wv, oy + 4, 3, 4, SK);
      }
    } else if (k === 'desk') {
      seg(ox + 0, oy + 18, 3, 10, top);
      seg(ox + 0, oy + 28, 3, 3, SK);
      seg(ox + 21, oy + 9, 3, 10, top);
      seg(ox + 20, oy + 6, 3, 3, SK);
      seg(ox + 19, oy + 2, 2, 7, '#111');
    } else if (k === 'grad') {
      seg(ox - 1, oy + 18, 4, 10, top);
      seg(ox, oy + 28, 3, 3, SK);
      seg(ox + 20, oy + 18, 4, pose.reach ? 6 : 10, top);
      if (pose.reach) {
        seg(ox + 23, oy + 21, 6, 3, top);
        seg(ox + 29, oy + 21, 3, 3, SK);
      } else {
        seg(ox + (pose.carry ? 17 : 21), oy + 27, pose.carry ? 6 : 3, 3, SK);
      }
    } else if (k === 'code' || pose.pose || k === 'study') {
      const b1 = f % 2,
        b2 = (f + 1) % 2;
      seg(ox + 0, oy + 18, 3, 6, top);
      seg(ox + 2, oy + 23, 4, 3, top);
      seg(ox + 5, oy + 24 + b1, 3, 2, SK);
      seg(ox + 21, oy + 18, 3, 6, top);
      seg(ox + 18, oy + 23, 4, 3, top);
      seg(ox + 16, oy + 24 + b2, 3, 2, SK);
    } else {
      seg(ox + 0, oy + 18, 3, 10, top);
      seg(ox + 0, oy + 26, 3, 3, SK);
      seg(ox + 21, oy + 18, 3, 10, top);
      seg(ox + 21, oy + 26, 3, 3, SK);
    }
  }

  // ---------- level layouts, fixed once ----------
  const bld = [];
  for (let x = -2; x < 160; ) {
    const w = 8 + Math.floor(rnd() * 10),
      h = 12 + Math.floor(rnd() * 26),
      win = [];
    for (let y = 62 - h + 3; y < 60; y += 3)
      for (let wx = x + 2; wx < x + w - 1; wx += 2) if (rnd() < 0.32) win.push([wx, y, rnd()]);
    bld.push({ x, w, h, win });
    x += w + 1;
  }
  const stars = Array.from({ length: 40 }, () => [Math.floor(rnd() * 160), Math.floor(rnd() * 40), rnd()]);
  const rackBoxes = [];
  for (const rx of [6, 56, 108])
    for (const y of [20, 38, 56, 71])
      for (let b = 0; b < 3; b++)
        if (rnd() < 0.8) {
          const h = 6 + Math.floor(rnd() * 7);
          rackBoxes.push([rx + 3 + b * 15, y - h, 12, h, rnd() < 0.5 ? '#c49a6c' : '#b88d60']);
        }
  const code = [];
  let total = 0;
  for (let i = 0; i < 9; i++) {
    let x = 104 + Math.floor(rnd() * 3) * 3,
      n = 1 + Math.floor(rnd() * 3);
    while (n--) {
      const w = 4 + Math.floor(rnd() * 12);
      if (x + w > 146) break;
      code.push({
        x,
        y: 30 + i * 3,
        w,
        start: total,
        c: ['#82aaff', '#ffcb6b', '#f78c6c', '#c3e88d', '#89ddff', '#e6edf3'][Math.floor(rnd() * 6)],
      });
      total += w;
      x += w + 2;
    }
  }
  let prog = total * 0.3,
    tkN = 42;

  function plant(x, y, pot) {
    seg(x - 4, y, 8, 8, pot);
    r(x - 3, y, 6, 1, '#5b4636');
    for (const [dx, dy, c] of [
      [-6, -6, '#3f8a4a'],
      [0, -10, '#4fa35a'],
      [4, -5, '#3f8a4a'],
      [-2, -4, '#2f6e3a'],
    ])
      circ(x + dx, y + dy, 4, c);
  }

  function river(t, f, rv) {
    ['#071226', '#0b1a33', '#10223f', '#152b4d', '#1a3358'].forEach((c, i) => {
      r(0, i * 13, W, 13, c);
      if (i) dither(0, i * 13, W, 2, ['#071226', '#0b1a33', '#10223f', '#152b4d'][i - 1], 0);
    });
    for (const [x, y, p] of stars)
      if (Math.sin(t * 2 + p * 20) > -0.3) px(x, y, p > 0.7 ? '#ffffff' : '#8fa6cc');
    circ(24, 26, 10, '#13294a');
    circ(24, 26, 6, '#fff1cf');
    px(22, 24, '#efe0b8');
    r(25, 28, 2, 1, '#efe0b8');
    for (const b of bld) {
      r(b.x, 62 - b.h, b.w, b.h, '#0d1729');
      r(b.x, 62 - b.h, 1, b.h, '#132139');
      for (const [x, y, p] of b.win)
        if (Math.sin(t * 0.3 + p * 40) > -0.85) px(x, y, p > 0.5 ? '#ffd98a' : '#e8b86a');
    }
    r(0, 60, W, 16, '#143a5e');
    r(0, 60, W, 1, '#1c4a74');
    for (let i = 0; i < W; i += 1) {
      const y = 62 + ((i + f) % 16 < 3 ? 0 : (i * 7) % 5 === 0 ? 6 : 20);
      if (y < 76 && (i + f * 2) % 9 < 3) px(i, y, '#3b6fa3');
    }
    r(0, 66, 106, 1, '#8c949c');
    r(0, 70, 106, 1, '#8c949c');
    for (let x = 4; x < 106; x += 12) r(x, 66, 1, 9, '#8c949c');
    dither(26, 20, 11, 10, '#ffd59a', f % 2);
    r(30, 24, 3, 51, '#2b2f35');
    r(29, 23, 5, 3, '#ffd59a');
    // pier deck
    r(0, 75, 106, 25, '#3d434b');
    r(0, 75, 106, 1, '#e7d53b');
    for (let y = 79; y < 100; y += 5) r(0, y, 106, 1, '#353a41');
    r(104, 75, 2, 25, '#2a2e34');
    // the catamaran, side on, stern against the pier
    const bb = f % 10 < 5 ? 0 : 1,
      B = bb - 9;
    r(104, 76, 56, 24, '#143a5e');
    for (let x = 106; x < 160; x += 5) if ((x + f) % 15 < 5) r(x, 82 + ((x >> 2) % 3) * 2, 3, 1, '#3b6fa3');
    // cabin with a raked back wall, tinted windows, blue roof, wheelhouse
    for (let y = 76; y < 91; y++) {
      const x0 = 124 + Math.round((90 - y) * 0.3);
      r(x0, y + B, 160 - x0, 1, '#18233a');
    }
    for (let y = 79; y < 88; y++) {
      const x0 = 127 + Math.round((90 - y) * 0.3);
      r(x0, y + B, 160 - x0, 1, '#0c1322');
    }
    for (let x = 131; x < 160; x += 8) {
      r(x, 79 + B, 1, 9, '#18233a');
      px(x + 3, 81 + B, '#2b3a58');
      px(x + 4, 82 + B, '#2b3a58');
      px(x + 5, 83 + B, '#2b3a58');
    }
    r(127, 74 + B, 33, 2, '#2a4d96');
    r(128, 73 + B, 32, 1, '#3b63b0');
    r(139, 68 + B, 18, 5, '#18233a');
    r(141, 69 + B, 14, 2, '#2f3d5a');
    r(138, 72 + B, 20, 1, '#2a4d96');
    r(157, 63 + B, 1, 9, '#c8ccd2');
    px(157, 63 + B, f % 6 < 3 ? '#ff4d4d' : '#7a1f1f');
    r(125, 80 + B, 4, 11, '#05080f');
    r(129, 80 + B, 1, 11, '#4a5160');
    // open stern deck with rails and hazard edge
    r(110, 85 + B, 14, 1, '#c8ccd2');
    for (const x of [110, 116, 122]) r(x, 85 + B, 1, 6, '#c8ccd2');
    for (let x = 110; x < 126; x += 4) {
      r(x, 90 + B, 2, 1, '#f2d12b');
      r(x + 2, 90 + B, 2, 1, '#2a5db0');
    }
    // hull: white band with the destination, red line, navy underside
    r(110, 91 + B, 50, 1, '#8c949c');
    for (let y = 92; y < 99; y++) {
      const x0 = 110 + Math.max(0, y - 95);
      r(x0, y + B, 160 - x0, 1, y === 98 ? '#c0392b' : '#f2f4f6');
    }
    r(113, 99 + B, 47, 1, '#1f2c48');
    r(110, 92 + B, 50, 1, '#ffffff');
    txt('GREENWICH', 122, 93 + B, '#1f2c48');
    drawCrew(113, 90 + B, rv.crew, f);
    // boarding bridge: checker plate and the far hoop
    for (let x = 98; x <= 114; x++) {
      const y = bridgeY(x);
      r(x, y, 1, 3, '#7d858e');
      px(x, y, '#c8ccd2');
      if (x % 2) px(x, y + 1, '#a3aab2');
    }
    hoop(101, 114, '#6a7179', -1);
    // coiled rope on the pier
    for (const [cx, cy] of [
      [8, 92],
      [12, 92],
    ]) {
      circ(cx, cy, 3, '#d8d2c0');
      circ(cx, cy, 1, '#3d434b');
    }
  }

  function desk() {
    r(0, 0, W, 75, '#2a5aa8');
    for (let y = 6; y < 75; y += 12) r(0, y, W, 1, '#2f62b4');
    r(0, 50, W, 4, '#f6c90e');
    r(0, 54, W, 1, '#c9a40a');
    r(0, 75, W, 25, '#b9b0a0');
    for (let x = 0; x < W; x += 10) r(x, 75, 1, 25, '#aaa190');
    r(0, 75, W, 1, '#8f8676');
    seg(108, 22, 38, 22, '#0d1726');
    txt('NOW', 121, 25, '#9fb6d3');
    txt(String(tkN).padStart(3, '0'), 116, 32, '#ffcf1f', 2);
    plant(22, 64, '#e9e4da');
  }
  function deskFront() {
    seg(50, 70, 12, 8, '#2b2e33');
    r(55, 77, 2, 2, '#2b2e33');
    r(38, 78, 84, 3, '#c9a26b');
    r(38, 78, 84, 1, '#e0bd88');
    r(40, 81, 80, 19, '#2d3440');
    seg(47, 86, 66, 9, '#ffffff');
    txt('HOW CAN WE HELP?', 49, 88, '#1d2b40');
    r(106, 75, 6, 3, '#d9b44a');
    r(107, 74, 4, 1, '#d9b44a');
    px(108, 74, '#fff1b0');
  }

  function collect() {
    r(0, 0, W, 72, '#3a424c');
    for (let y = 8; y < 72; y += 10) r(0, y, W, 1, '#353c45');
    r(0, 72, W, 28, '#8e959c');
    r(0, 72, W, 1, '#6f767d');
    for (let y = 72; y < 100; y++) {
      const d = (y - 72) * 0.7;
      r(66 - d, y, 2, 1, '#f2d12b');
      r(93 + d, y, 2, 1, '#f2d12b');
    }
    for (const rx of [6, 56, 108]) {
      r(rx, 10, 2, 62, '#2a5db0');
      r(rx + 46, 10, 2, 62, '#2a5db0');
      for (const y of [20, 38, 56, 71]) r(rx, y, 48, 2, '#e8742a');
    }
    for (const [x, y, w, h, c] of rackBoxes) {
      r(x, y, w, h, c);
      r(x + 5, y, 2, h, '#dcbd8e');
    }
  }
  const bridgeY = (x) => Math.round(96 - ((x - 98) * 14) / 16);
  function hoop(x0, x1, c, dy) {
    let py = null;
    for (let x = x0; x <= x1; x++) {
      const q = (x - x0) / (x1 - x0),
        y = Math.round(bridgeY(x) + dy - Math.sin(Math.PI * q) * 9);
      if (py === null) r(x, y, 1, bridgeY(x) + dy - y, c);
      else r(x, Math.min(y, py), 1, Math.abs(y - py) + 1, c);
      py = y;
    }
    r(x1, py, 1, bridgeY(x1) + dy - py, c);
  }
  // the boarding routine: three passengers, one every 4.2 seconds
  const PAX = [
    { s: '#e0ac86', h: '#5a3a22', c: '#c0392b', l: '#2c3e50' },
    { s: '#8d5a3b', h: '#151515', c: '#2e86ab', l: '#3a3a3a' },
    { s: '#c68a62', h: '#9a9a9a', c: '#3f8a4a', l: '#2b2b2b', bag: 1 },
  ];
  function paxPos(tp) {
    if (tp < 0 || tp >= 5.9) return null;
    const L = (a, b, q) => Math.round(a + (b - a) * q);
    if (tp < 1.6) return { x: L(-12, 34, tp / 1.6), y: 96, walk: 1 };
    if (tp < 2.4) return { x: 34, y: 96, tap: 1 };
    if (tp < 3.4) return { x: L(34, 80, tp - 2.4), y: 96, walk: 1 };
    if (tp < 3.9) return { x: 80, y: 96 };
    if (tp < 4.4) return { x: L(80, 98, (tp - 3.9) / 0.5), y: 96, walk: 1 };
    if (tp < 5.4) {
      const x = L(98, 111, tp - 4.4);
      return { x, y: bridgeY(x + 3), walk: 1 };
    }
    return { x: L(111, 121, (tp - 5.4) / 0.5), y: 82, walk: 1, inside: 1 };
  }
  function rivState(tc) {
    const ps = PAX.map((p, i) => {
      let tp = tc - i * 4.2;
      if (tp < 0) tp += 12.6;
      const pos = paxPos(tp);
      return pos ? { tp, ...pos } : null;
    });
    const any = (a, b) => ps.some((q) => q && q.tp >= a && q.tp < b);
    return { ps, gate: any(3.3, 4.6), tap: any(1.8, 2.4), crew: any(4.8, 5.9) };
  }
  function drawPax(q, p, f) {
    const x = q.x,
      y = q.y,
      w = q.walk ? f % 4 : 0;
    r(x + 2, y - 9 + (w === 1 ? -1 : 0), 2, 9, p.l);
    r(x + 6, y - 9 + (w === 3 ? -1 : 0), 2, 9, p.l);
    r(x + 1, y - 1 + (w === 1 ? -1 : 0), 4, 1, '#111');
    r(x + 5, y - 1 + (w === 3 ? -1 : 0), 4, 1, '#111');
    r(x + 1, y - 20, 8, 11, p.c);
    r(x + 6, y - 20, 2, 11, 'rgba(0,0,0,.2)');
    r(x + 2, y - 26, 6, 6, p.s);
    r(x + 2, y - 27, 6, 2, p.h);
    r(x + 2, y - 25, 1, 3, p.h);
    px(x + 6, y - 24, '#111');
    if (p.bag) r(x - 1, y - 14, 3, 5, '#6b4a2e');
    if (q.tap) {
      r(x + 8, y - 18, 5, 2, p.c);
      r(x + 13, y - 18, 2, 2, p.s);
    } else r(x + 3, y - 18 + (q.walk && f % 2 ? 1 : 0), 2, 7, 'rgba(0,0,0,.25)');
  }
  function drawCrew(x, y, wave, f) {
    r(x + 2, y - 8, 2, 8, '#22252b');
    r(x + 5, y - 8, 2, 8, '#22252b');
    r(x + 1, y - 18, 7, 10, '#121316');
    r(x + 1, y - 18, 7, 3, '#c0392b');
    r(x + 1, y - 15, 1, 5, '#c0392b');
    r(x + 7, y - 15, 1, 5, '#c0392b');
    r(x + 2, y - 24, 5, 6, '#a8714c');
    r(x + 2, y - 25, 5, 2, '#2a1e16');
    px(x + 3, y - 22, '#111');
    px(x + 5, y - 22, '#111');
    if (wave) {
      const u = f % 4 < 2 ? 0 : 1;
      r(x + 8, y - 24 + u, 2, 7, '#121316');
      r(x + 8, y - 26 + u, 2, 2, '#a8714c');
    } else {
      r(x - 1, y - 17, 2, 7, '#121316');
      r(x + 8, y - 17, 2, 7, '#121316');
    }
  }
  function riverFront(rv, f) {
    // card reader
    r(48, 84, 2, 12, '#8c949c');
    r(46, 93, 6, 3, '#8c949c');
    seg(45, 72, 8, 12, '#1e5bc6');
    r(45, 70, 8, 3, '#3a3f45');
    r(45, 74, 8, 2, '#e9eef3');
    r(45, 76, 8, 1, '#e07a2f');
    r(46, 78, 4, 2, '#9fb0a0');
    r(49, 81, 3, 2, '#d9c27a');
    r(51, 70, 2, 1, rv.tap && f % 2 ? '#5dff8a' : '#3b6bff');
    if (rv.tap) r(46, 78, 4, 2, '#5dff8a');
    // gate with its boarding point sign
    if (rv.gate) {
      r(96, 80, 2, 16, '#8c949c');
    } else {
      r(88, 80, 10, 16, '#8c949c');
      r(89, 81, 8, 14, '#3d434b');
      dither(89, 81, 8, 14, '#6a7078', 0);
      seg(91, 84, 5, 5, '#ffffff');
      r(92, 85, 3, 3, '#3aa0d8');
    }
    r(97, 78, 2, 18, '#6a7078');
    for (let i = 0; i < PAX.length; i++) {
      const q = rv.ps[i];
      if (q && !(q.inside && q.x >= 119)) drawPax(q, PAX[i], f);
    }
    hoop(98, 111, '#d5dade', 1);
  }
  // the collections routine, one loop every 15 seconds
  const POS = { C: 60, B: 105, D: 20 },
    PARTC = ['#9aa0a6', '#f4f4f4', '#c9b27a', '#555b62'];
  function colState(tc) {
    const L = (a, b, p) => Math.round(a + (b - a) * p);
    if (tc < 1) return { ox: POS.C, cr: 3, floor: 1, parts: 0 };
    if (tc < 1.8) return { ox: POS.C, cr: Math.round(3 * (1 - (tc - 1) / 0.8)), box: 1, parts: 0 };
    if (tc < 4) return { ox: L(POS.C, POS.B, (tc - 1.8) / 2.2), walk: 1, box: 1, parts: 0 };
    if (tc < 4.6) return { ox: POS.B, bench: 1, parts: 0 };
    if (tc < 7.6)
      return {
        ox: POS.B,
        bench: 1,
        pose: 'work',
        parts: Math.min(4, Math.floor((tc - 4.6) / 0.75)),
        q: ((tc - 4.6) % 0.75) / 0.75,
      };
    if (tc < 9.8) return { ox: L(POS.B, POS.D, (tc - 7.6) / 2.2), walk: 1, bench: 1, parts: 4 };
    if (tc < 13.4) return { ox: POS.D, pose: 'type', bench: 1, parts: 4, typing: 1 };
    return { ox: L(POS.D, POS.C, (tc - 13.4) / 1.6), walk: 1, bench: 1, parts: 4, floor: 1 };
  }
  function collectFront(st, f) {
    // two-screen desk
    r(2, 79, 2, 21, '#3a3f45');
    r(58, 79, 2, 21, '#3a3f45');
    r(0, 76, 62, 3, '#a8adb3');
    r(0, 76, 62, 1, '#c4c9ce');
    // The workstation is between the viewer and Michael: rear shells, vents and mounts.
    for (const x of [6, 36]) {
      seg(x, 65, 21, 9, '#8796a0');
      r(x, 65, 21, 1, '#cbd3d5');
      r(x, 72, 21, 2, '#5a6771');
      for (let i = 0; i < 6; i++) r(x + 3 + i * 2, 67, 1, 1, '#46535e');
      r(x + 8, 68, 5, 3, '#6b7880');
      r(x + 9, 71, 3, 6, '#46525b');
      r(x + 6, 76, 9, 1, '#34404a');
    }
    r(27, 74, 10, 2, '#2b2e33');
    if (st.typing && f % 2) px(29 + (f % 7), 74, '#5a6068');
    // parts bench
    r(86, 79, 2, 21, '#5c4630');
    r(144, 79, 2, 21, '#5c4630');
    r(84, 76, 64, 3, '#8a6a46');
    r(84, 76, 64, 1, '#a9845a');
    seg(134, 70, 12, 6, '#2a5db0');
    r(134, 70, 12, 1, '#4a7fd0');
    for (let i = 0; i < st.parts; i++) r(136 + i * 2.5, 68 - (i % 2), 2, 2, PARTC[i]);
    if (st.bench) {
      seg(85, 68, 14, 8, '#c49a6c');
      r(82, 66, 4, 2, '#b88d60');
      r(98, 66, 4, 2, '#b88d60');
      r(86, 68, 12, 1, '#8a6a46');
      r(91, 68, 2, 8, '#dcbd8e');
    }
    if (st.q >= 0 && st.q !== undefined && st.parts < 4) {
      const x = 92 + (140 - 92) * st.q,
        y = 66 - Math.sin(Math.PI * st.q) * 24;
      r(x, y, 2, 2, PARTC[st.parts]);
    }
    // Flatbed parked under the parts bench.
    r(121, 91, 26, 2, '#57748a');
    r(121, 82, 2, 10, '#7f939e');
    for (const x of [125, 144]) circ(x, 95, 2, '#242b34');
    // next box waiting on the floor
    if (st.floor) {
      seg(62, 82, 20, 8, '#c49a6c');
      r(71, 82, 2, 8, '#dcbd8e');
      r(62, 82, 20, 1, '#d4ac7e');
    }
  }

  function codeLv(f) {
    r(0, 0, W, 74, '#13222a');
    r(0, 74, W, 26, '#1a262b');
    r(0, 74, W, 1, '#25363c');
    dither(88, 14, 70, 44, '#173a3f', 0);
    seg(98, 20, 52, 36, '#0a0f12');
    r(100, 22, 48, 32, '#0b1419');
    r(100, 22, 48, 3, '#132028');
    px(102, 23, '#ff6b6b');
    px(105, 23, '#ffcf1f');
    px(108, 23, '#38e0c4');
    for (let i = 0; i < 9; i++) r(101, 30 + i * 3, 1, 2, '#3b4c57');
    for (const b of code) {
      const w = Math.max(0, Math.min(b.w, prog - b.start));
      if (w) r(b.x, b.y, w, 2, b.c);
    }
    if (f % 4 < 2) {
      const last = code.find((b) => prog - b.start < b.w && prog >= b.start);
      if (last) r(last.x + Math.max(0, prog - last.start) + 1, last.y - 1, 1, 4, '#e6edf3');
    }
    plant(22, 66, '#2a3a40');
  }
  const CHIPS = ['NODE', 'PYTHON', 'REACT', 'DOCKER', 'CI/CD', 'CLOUD'];
  const CHIPPOS = [
    [14, 24],
    [37, 24],
    [68, 24],
    [20, 36],
    [51, 36],
    [78, 36],
  ];
  function chips(t) {
    CHIPS.forEach((w, i) => {
      const [x, y0] = CHIPPOS[i],
        y = y0 + Math.round(Math.sin(t * 2.2 + i * 1.3));
      seg(x, y, tw(w) + 4, 7, '#0e2a30');
      r(x - 1, y - 1, tw(w) + 6, 1, '#38e0c4');
      r(x - 1, y + 7, tw(w) + 6, 1, '#38e0c4');
      r(x - 1, y, 1, 7, '#38e0c4');
      r(x + tw(w) + 4, y, 1, 7, '#38e0c4');
      txt(w, x + 2, y + 1, '#ffffff');
    });
  }
  function codeFront(t, height = 11) {
    r(48, 75, 64, 3, '#eae7e1');
    r(48, 78, 64, 1, '#b9b6b0');
    r(51, 79, 2, 21, '#2a2f33');
    r(107, 79, 2, 21, '#2a2f33');
    if (height) seg(71, 75 - height, 18, height, '#b8bdc3');
    r(71, 75 - height, 18, 1, '#d5d9dd');
    r(69, 75, 22, 1, '#9ea4ab');
    seg(98, 70, 4, 5, '#ffffff');
    r(103, 71, 1, 3, '#ffffff');
    for (let i = 0; i < 3; i++) {
      const q = (t * 0.5 + i / 3) % 1;
      if (q < 0.8)
        px(
          99 + Math.round(Math.sin(q * 7 + i) * 1.5),
          69 - Math.round(q * 10),
          q < 0.4 ? '#cfd8dc' : '#7f8d93',
        );
    }
  }

  function commute(t) {
    r(0, 0, W, H, '#253751');
    for (const [x, y] of stars) px(x, y % 42, '#a7c9cb');
    circ(126, 22, 9, '#ffde9b');
    r(0, 44, W, 30, '#b87969');
    for (let i = 0; i < 25; i++) {
      const y = 36 + (i * 7) % 19;
      const building = i * 8 - 27 * Math.min(1, t / 4);
      r(building, y, 9, 74 - y, '#39485a');
      for (let j = y + 3; j < 64; j += 5) r(building + 2, j, 3, 2, '#ebac74');
    }
    r(0, 68, W, 32, '#192a36');
    r(0, 73, W, 2, '#b6c8c4');
    for (let i = 0; i < 160; i += 6) r(i, 75, 4, 2, '#71594e');
    const x = 4 + 101 * (1 - Math.cos(Math.PI * Math.min(1, t / 4))) / 2;
    for (let i = 0; i < 3; i++) {
      const left = x + i * 16;
      r(left, 58, 15, 12, '#eee1ca');
      r(left, 66, 15, 3, '#e47554');
      for (let j = 0; j < 3; j++) r(left + 2 + j * 4, 60, 3, 4, '#25495c');
      for (const wheel of [3, 11]) circ(Math.round(left + wheel), 71, 2, '#080f1a');
    }
    r(x + 47, 62, 2, 8, '#e47554');
    r(x + 49, 66, 2, 3, '#ffdf87');
    r(2, 81, 37, 13, '#fae4b9');
    r(128, 81, 30, 13, '#fae4b9');
    txt('COVENTRY', 5, 85, '#192a36');
    txt('LONDON', 131, 85, '#192a36');
    r(43, 87, 82, 1, '#7aa5a2');
    circ(Math.round(43 + (x - 4) * .8), 87, 2, '#ffdf87');
  }

  function study(t, f) {
    if (t >= 6) return commute(t - 6);
    r(0, 0, W, H, '#435555');
    r(0, 73, W, 27, '#9f785b');
    for (let y = 76; y < H; y += 6) r(0, y, W, 1, '#8d674f');
    seg(13, 14, 37, 37, '#cfac7f');
    r(16, 17, 31, 31, '#243650');
    circ(38, 25, 4, '#f8df9a');
    for (const [x, y, p] of stars)
      if (x < 30 && y < 30 && Math.sin(t + p * 10) > 0) px(16 + x, 17 + y, '#c9dce8');
    r(31, 17, 2, 31, '#cfac7f');
    r(16, 36, 31, 2, '#cfac7f');
    seg(110, 23, 35, 3, '#b99269');
    for (let i = 0; i < 6; i++)
      r(114 + i * 4, 10 + (i % 3), 3, 13 - (i % 3), ['#dfad70', '#95b9a9', '#d08271'][i % 3]);
    drawMe(68, 43, 'study', f, t);
    r(44, 69, 73, 4, '#d5a975');
    r(45, 73, 3, 27, '#604b42');
    r(112, 73, 3, 27, '#604b42');
    seg(78, 57, 20, 12, '#36464f');
    r(80, 59, 16, 8, '#162c34');
    r(81, 61, 5, 1, '#8fd3b6');
    r(83, 64, 3 + (f % 7), 1, '#f6ce7a');
    r(76, 69, 25, 1, '#ccd1c2');
    for (let i = 0; i < 3; i++) seg(45 + i, 65 - i * 3, 15, 2, ['#b44f47', '#d3af5c', '#789e92'][i]);
    r(42, 55, 26, 2, '#192331');
    r(46, 57, 18, 2, '#303b4a');
    r(52, 59, 8, 2, '#192331');
    r(65, 57, 1, 5, '#edc86b');
    px(66, 62, '#edc86b');
  }

  function graduate(cx, feet, scale, f, time, pose) {
    // Snap both edges to the pixel grid as the graduate approaches the camera.
    const left = (x) => Math.round(cx + (x - 12) * scale);
    const top = (y) => Math.round(feet + (y - 40) * scale);
    const paint = (x, y, w, h, colour) => r(left(x), top(y), left(x + w) - left(x), top(y + h) - top(y), colour);
    drawMe(0, 0, 'grad', f, time, pose, { r: paint, seg: outlined(paint) });
  }

  // A frame is a pure function of level and playback time, including still mode.
  return (level, time) => {
    const f = Math.floor(time * 12);
    if (level === 'signoff') {
      C.clearRect(0, 0, W, H);
      drawMe(68, 51, 'code', f, time);
      codeFront(time, Math.round(11 * Math.min(1, Math.max(0, 3 - time))));
      return;
    }
    tkN = 42 + (Math.floor(time / 2.6) % 958);
    prog = (total * 0.3 + f * 3) % (total + 30);
    if (level === 'study') study(time, f);
    else if (level === 'grad') drawGraduation(r, graduate, time % graduationDuration);
    else {
      const localTime = time % sceneDuration(level);
      const boarding = level === 'river' ? rivState(localTime) : null;
      const pose =
        level === 'collect' ? colState(localTime) : { ox: boarding ? 62 : 68, gate: boarding?.gate };
      if (boarding) river(time, f, boarding);
      if (level === 'desk') desk();
      if (level === 'collect') collect();
      if (level === 'code') codeLv(f);
      r(pose.ox - 2, 89, 28, 2, 'rgba(0,0,0,.35)');
      drawMe(pose.ox, 51, level, f, time, pose);
      if (boarding) riverFront(boarding, f);
      if (level === 'desk') deskFront();
      if (level === 'collect') collectFront(pose, f);
      if (level === 'code') {
        codeFront(time);
        chips(time);
      }
    }
  };
}
