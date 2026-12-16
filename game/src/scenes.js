// The three scenes and the differences hidden in each. A scene is a list of
// objects (kind, centre, scale, colours) painted by draw.js; a difference
// names one object and what changes in the right-hand picture: a colour, a
// count, a size, a move, the object gone, or one extra that only the right
// picture holds. The levels grow: 5 differences, then 7, then 9.

export const LEVELS = [
  {
    name: 'Sunny Garden',
    seconds: 90,
    sky: ['#7ecbf2', '#e6f7ff'],
    ground: '#7bc96f',
    groundY: 348,
    hill: '#9ad68a',
    objects: [
      { kind: 'sun', x: 80, y: 78, s: 1, c: '#ffd60a' },
      { kind: 'cloud', x: 302, y: 62, s: 1, c: '#ffffff' },
      { kind: 'cloud', x: 466, y: 112, s: 0.78, c: '#ffffff' },
      { kind: 'bird', x: 212, y: 124, s: 0.9, c: '#4cc9f0', c2: '#4361ee' },
      { kind: 'bird', x: 394, y: 176, s: 0.75, c: '#ff8fab', c2: '#e63946', flip: true },
      { kind: 'house', x: 152, y: 292, s: 1.05, c: '#ffe8c9', c2: '#e63946', door: '#7a4a2b', chimney: true, on: true },
      { kind: 'tree', x: 440, y: 262, s: 1.1, c: '#2d9d5f', c2: '#e63946', n: 7 },
      { kind: 'butterfly', x: 256, y: 216, s: 0.9, c: '#ff70a6', c2: '#ffd670' },
      { kind: 'cat', x: 320, y: 362, s: 0.95, c: '#f4a259' },
      { kind: 'bush', x: 516, y: 362, s: 0.9, c: '#40916c', c2: '#ff8fab', n: 5 },
      { kind: 'fence', x: 138, y: 414, s: 0.95, c: '#ffffff', n: 6 },
      { kind: 'flower', x: 298, y: 424, s: 0.95, c: '#ff8fab', c2: '#ffe66d' },
      { kind: 'flower', x: 358, y: 440, s: 0.85, c: '#c77dff', c2: '#ffe66d' },
      { kind: 'flower', x: 486, y: 430, s: 0.9, c: '#ffd166', c2: '#e63946' },
      { kind: 'sign', x: 62, y: 432, s: 0.8, c: '#2a9d8f', c2: 'HI!' },
    ],
    differences: [
      { i: 6, set: { n: 4 } }, // three apples gone from the tree
      { i: 5, set: { c2: '#4361ee' } }, // the roof turns blue
      { i: 8, missing: true }, // the cat has wandered off
      { i: 7, set: { c: '#4cc9f0' } }, // the butterfly's wings turn blue
      { i: 12, set: { c: '#ff595e' } }, // the purple flower turns red
    ],
  },
  {
    name: 'Harbor at Dusk',
    seconds: 100,
    sky: ['#5e548e', '#ff9e5e'],
    ground: '#1d6f8e',
    groundY: 306,
    hill: '#155e75',
    objects: [
      { kind: 'sun', x: 452, y: 196, s: 0.95, c: '#ff9e5e', c2: '#ff7b54' },
      { kind: 'cloud', x: 128, y: 72, s: 0.95, c: '#ffd6ba' },
      { kind: 'cloud', x: 330, y: 52, s: 0.72, c: '#ffe5d4' },
      { kind: 'bird', x: 242, y: 112, s: 0.85, c: '#ffffff', c2: '#ffd166' },
      { kind: 'bird', x: 518, y: 92, s: 0.7, c: '#ffffff', c2: '#ffd166', flip: true },
      { kind: 'lighthouse', x: 98, y: 252, s: 1, c: '#e63946', on: true },
      { kind: 'boat', x: 298, y: 336, s: 1, c: '#e63946', c2: '#ffffff', on: true },
      { kind: 'boat', x: 468, y: 392, s: 0.8, c: '#4361ee', c2: '#f1fa8c', flip: true },
      { kind: 'wave', x: 186, y: 424, s: 0.9, c: '#a9d6e5' },
      { kind: 'wave', x: 378, y: 448, s: 0.8, c: '#a9d6e5' },
      { kind: 'wave', x: 508, y: 306, s: 0.7, c: '#a9d6e5' },
      { kind: 'barrel', x: 172, y: 404, s: 0.95, c: '#9c6644' },
      { kind: 'barrel', x: 218, y: 414, s: 0.8, c: '#b08968' },
      { kind: 'cat', x: 414, y: 434, s: 0.8, c: '#343a40', flip: true },
      { kind: 'rock', x: 514, y: 450, s: 0.9, c: '#6c757d' },
    ],
    differences: [
      { i: 5, set: { on: false } }, // the lighthouse lamp is out
      { i: 6, set: { on: false } }, // the big boat's flag is gone
      { i: 7, set: { c: '#2a9d8f' } }, // the small boat turns teal
      { i: 12, missing: true }, // one barrel fewer on the dock
      { i: 4, missing: true }, // a gull has flown away
      { i: 0, set: { x: 408 } }, // the sun sits lower over the water
      { i: 14, set: { s: 1.3 } }, // the rock is bigger
    ],
  },
  {
    name: 'Moonlit Street',
    seconds: 110,
    sky: ['#141b3d', '#2b3a6e'],
    ground: '#232946',
    groundY: 392,
    hill: '#1b2140',
    objects: [
      { kind: 'moon', x: 472, y: 82, s: 1, c: '#f4f1de', c2: '#1a2450' },
      { kind: 'star', x: 70, y: 60, s: 0.9, c: '#ffe66d' },
      { kind: 'star', x: 168, y: 110, s: 0.7, c: '#ffffff' },
      { kind: 'star', x: 286, y: 52, s: 1, c: '#ffe66d' },
      { kind: 'star', x: 372, y: 128, s: 0.65, c: '#ffffff' },
      { kind: 'house', x: 112, y: 302, s: 0.92, c: '#5e548e', c2: '#e63946', door: '#3d348b', on: true },
      { kind: 'house', x: 282, y: 288, s: 1.08, c: '#7f6a93', c2: '#574b90', door: '#3d348b', chimney: true, on: true },
      { kind: 'house', x: 458, y: 304, s: 0.88, c: '#4a4e69', c2: '#22223b', door: '#22223b', on: false },
      { kind: 'cat', x: 282, y: 198, s: 0.68, c: '#9a8c98' },
      { kind: 'lamp', x: 198, y: 362, s: 0.95, on: true },
      { kind: 'lamp', x: 386, y: 362, s: 0.95, on: true },
      { kind: 'pine', x: 34, y: 336, s: 0.85, c: '#1b4332' },
      { kind: 'pine', x: 534, y: 328, s: 0.95, c: '#1b4332' },
      { kind: 'bush', x: 118, y: 424, s: 0.85, c: '#2d6a4f', c2: '#ffd166', n: 3 },
      { kind: 'fence', x: 282, y: 434, s: 0.85, c: '#6d6875', n: 8 },
      { kind: 'sign', x: 494, y: 432, s: 0.8, c: '#574b90', c2: 'ZZZ' },
    ],
    differences: [
      { i: 3, missing: true }, // a star is out
      { i: 6, set: { on: false } }, // the middle house goes dark
      { i: 10, set: { on: false } }, // a street lamp is out
      { i: 8, missing: true }, // the roof cat is gone
      { i: 5, set: { c2: '#2a9d8f' } }, // a roof turns teal
      { i: 12, set: { s: 0.68 } }, // the right pine shrinks
      { i: 14, set: { n: 6 } }, // two fence planks fewer
      { i: 15, set: { c2: 'HI!' } }, // the sign wakes up
      { i: 13, set: { n: 0 } }, // the bush loses its berries
    ],
  },
];

/**
 * The two pictures of a level: the objects as listed, and the same list with
 * each difference applied. `spots` is where the differences sit, for clicks
 * and markers; an extra object only the right picture holds is a spot too.
 */
export function buildPictures(level) {
  const left = level.objects.map((o) => ({ ...o }));
  const right = level.objects.map((o) => ({ ...o }));
  const spots = [];
  for (const diff of level.differences) {
    if (diff.extra) {
      right.push({ ...diff.extra });
      spots.push({ x: diff.extra.x, y: diff.extra.y });
      continue;
    }
    const base = level.objects[diff.i];
    spots.push({ x: base.x, y: base.y });
    if (diff.missing) {
      right[diff.i] = null;
    } else if (diff.set) {
      Object.assign(right[diff.i], diff.set);
      // A moved object is marked where it sits in the right picture too.
      if (diff.set.x !== undefined || diff.set.y !== undefined) {
        spots[spots.length - 1] = { x: diff.set.x ?? base.x, y: diff.set.y ?? base.y, fromX: base.x, fromY: base.y };
      }
    }
  }
  return { left, right: right.filter(Boolean), spots };
}
