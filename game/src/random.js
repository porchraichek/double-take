// A tiny seeded random source, so a seed always deals the same game and the
// screenshot scenes are the same frame every time.

/** Mulberry32: a fast 32-bit generator, plenty for dealing scenes. */
export function createRandom(seed) {
  let state = seed >>> 0 || 1;
  return {
    next() {
      state = (state + 0x6d2b79f5) >>> 0;
      let t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
    int(n) {
      return Math.floor(this.next() * n);
    },
  };
}
