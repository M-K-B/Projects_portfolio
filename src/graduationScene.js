// The presentation and the procession share one viewpoint from the nave.
export const graduationDuration = 12;
export const graduationStill = 3.9;

const fraction = (t, start, end) => Math.min(1, Math.max(0, (t - start) / (end - start)));
const mix = (a, b, n) => a + (b - a) * n;

function line(r, x, y, endX, endY, colour) {
  const steps = Math.max(1, Math.abs(endX - x), Math.abs(endY - y));
  for (let i = 0; i <= steps; i++) r(mix(x, endX, i / steps), mix(y, endY, i / steps), 1, 1, colour);
}

function cathedral(r) {
  r(0, 0, 160, 100, '#8c8980');
  r(0, 0, 160, 18, '#463831');
  for (const x of [-70, -20, 29, 65, 95, 131, 180, 230]) {
    line(r, x, 0, Math.round(80 + (x - 80) * 0.39), 17, '#69574a');
  }
  for (const [x, start, width] of [[0, 7, 24], [25, 12, 18], [117, 15, 15], [135, 11, 25]]) {
    r(x, start, width, 52 - start, '#78766e');
    r(x, start, 2, 52 - start, '#a39f91');
  }
  for (const [outer, inner, bottom] of [[0, 27, 5], [22, 46, 10], [43, 61, 15]]) {
    for (const flip of [false, true]) {
      const x = (v) => flip ? 159 - v : v;
      line(r, x(outer), 0, x(inner), bottom, '#bbb2a0');
      line(r, x(inner), bottom, x(74), 17, '#827867');
      r(x(inner) - 1, bottom + 1, 3, 42 - bottom, '#b6b6ac');
      r(x(inner), bottom + 1, 1, 42 - bottom, '#dbd9c9');
      r(x(outer + 10), Math.floor(bottom / 2), 2, 1, '#ffe7b2');
    }
  }

  // Green sanctuary tapestry, pale fluted walls and the carved choir stalls.
  r(63, 14, 34, 33, '#c8c7b5');
  r(65, 15, 30, 31, '#52623b');
  r(67, 16, 26, 28, '#77834a');
  for (let y = 0; y < 24; y++) {
    const half = Math.round(9 * Math.sin((y + 1) * Math.PI / 25));
    r(80 - half, 18 + y, half * 2 + 1, 1, '#aeb36e');
    if (half > 2) r(81 - half, 18 + y, half * 2 - 2, 1, '#667b58');
  }
  r(78, 20, 5, 5, '#ddcb91');
  r(79, 21, 3, 3, '#ac8765');
  r(77, 26, 6, 11, '#bfc4b6');
  line(r, 78, 26, 73, 31, '#d8cfb2');
  line(r, 82, 26, 87, 31, '#d8cfb2');
  r(78, 37, 5, 3, '#ddd1b0');
  for (let i = 0; i < 8; i++) {
    r(48 + 2 * i, 22 + (i % 3), 1, 20 - (i % 3), '#b6b5a8');
    r(97 + 2 * i, 20 + (i % 3), 1, 22 - (i % 3), '#aaa99d');
  }
  for (let i = 0; i < 6; i++) {
    const x = i * 7, y = 30 + Math.floor(i / 2);
    r(x, y, 7, 24, '#5d4336');
    r(x + 2, y + 2, 3, 14, '#775744');
    r(x + 5, y, 1, 22, '#b19372');
    line(r, x, y - 1, x + 5, y - 5, '#c8b89c');
    r(x + 5, y - 6, 1, 3, '#e0d5b7');
  }
  // The brass-railed pulpit stands off to the side of the ceremony.
  r(132, 33, 16, 1, '#ddc184');
  for (const x of [132, 139, 147]) r(x, 34, 1, 6, '#ad945e');
  r(131, 40, 18, 2, '#685341');
  r(133, 42, 15, 7, '#584637');
  r(134, 42, 1, 6, '#bfa779');
  r(138, 49, 6, 4, '#655745');
  r(0, 52, 160, 6, '#b7a58d');
  r(0, 58, 160, 42, '#c4b6a1');
  for (const [y, width] of [[57, 60], [60, 64], [64, 68]]) {
    r(80 - width, y, width * 2, 2, '#938470');
    r(80 - width, y, width * 2, 1, '#decfb6');
  }
  for (const y of [70, 79, 92]) r(0, y, 160, 1, '#b0a390');
  for (const offset of [-25, 0, 25]) line(r, 80 + offset / 2, 66, 80 + offset, 99, '#b0a390');
}

const coats = ['#455c60', '#837572', '#4b5265', '#677868', '#76614f'];
const hair = ['#463a32', '#c0afa0', '#382e2c', '#796450'];
function congregation(r) {
  for (const [seat, edge, size] of [[68, 61, 5], [81, 53, 7], [99, 41, 10]]) {
    for (const side of [0, 1]) {
      for (let x = edge - size - 1, i = 0; x >= -size; x -= size + 3, i++) {
        const left = side ? 160 - x - size : x;
        const top = seat - size - 5 - (i % 2);
        r(left - 1, top + size - 1, size + 2, 7, coats[(i + size + side) % coats.length]);
        r(left, top, size, size - 1, hair[(i + size + side) % hair.length]);
        r(left + 1, top - 1, size - 2, 1, hair[(i + size + side) % hair.length]);
        r(left + 2, top + size - 2, size - 4, 2, (i + side) % 2 ? '#b99076' : '#886b55');
        if (size > 5) r(left + 1, top + 1, 2, 1, '#a48e7a');
      }
      const left = side ? 160 - edge : 0;
      r(left, seat - 1, edge, 4, '#6e5242');
      r(left, seat - 1, edge, 1, '#ae8d6c');
      r(side ? left : edge - 2, seat - 2, 2, 6, '#88694f');
    }
  }
}

function presenter(r, extend) {
  r(98, 54, 13, 2, '#7e7264');
  r(99, 38, 10, 16, '#263954');
  r(97, 45, 14, 9, '#283f61');
  r(100, 38, 2, 15, '#cfaa50');
  r(106, 38, 2, 15, '#e1c373');
  r(101, 31, 6, 7, '#bb9071');
  r(100, 29, 8, 3, '#34323b');
  r(98, 30, 11, 1, '#b89a53');
  r(101, 33, 1, 1, '#47372d');
  const hand = Math.round(mix(99, 93, extend));
  r(hand + 1, 40, 102 - hand, 4, '#334c73');
  r(hand, 41, 3, 2, '#d7b492');
}

export function drawGraduation(r, graduate, t) {
  cathedral(r);
  congregation(r);
  const approach = fraction(t, 0.25, 2.9);
  const offer = fraction(t, 2.6, 3.5);
  const take = fraction(t, 4.1, 4.8);
  const aisle = fraction(t, 5.1, 11.3);
  presenter(r, offer * (1 - take));

  const cx = mix(40, 81, approach) - aisle * 3;
  const feet = mix(56, 96, aisle);
  const scale = mix(0.76, 1.18, aisle);
  const walking = (approach > 0 && approach < 1) || (aisle > 0 && aisle < 1);
  const step = walking ? Math.floor(t * 7) : 0;
  r(cx - 10 * scale, feet, Math.round(20 * scale), 2, '#9a8c78');
  graduate(cx, feet, scale, step, t, { walk: walking, reach: t >= 3 && take < 1, carry: take === 1 });

  // A single certificate moves from the presenter's hand to the graduate's chest.
  const paperX = Math.round(mix(mix(98, 92, offer), cx - 2 * scale, take));
  const paperY = Math.round(mix(39, feet - (19 + (walking ? step % 2 : 0)) * scale, take));
  const w = Math.round(10 * scale), h = Math.round(7 * scale);
  r(paperX, paperY, w + 1, h + 1, '#534a40');
  r(paperX, paperY, w, h, '#f3ebce');
  r(paperX + 1, paperY + 1, w - 3, 1, '#b5a988');
  r(paperX + w - 3, paperY + h - 3, 2, 2, '#73516a');
}
