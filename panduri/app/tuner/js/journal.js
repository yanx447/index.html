// Tuning journal: when each string was tuned and how far it had moved since the last time.
// Kept on the device only (localStorage). Pure logic, tested in Node.

const KEY = 'sami-simi:journal';
const MAX = 120;                 // entries kept
const GAP = 20 * 60 * 1000;      // plucks closer together than this belong to one tuning
const CENTS = 300;               // anything further away is not this string

const num = (v) => (typeof v === 'number' && Number.isFinite(v) && Math.abs(v) <= CENTS ? Math.round(v * 10) / 10 : null);
const three = (a) => [0, 1, 2].map((i) => num(Array.isArray(a) ? a[i] : null));
const med = (a) => { const s = [...a].sort((x, y) => x - y); return s[s.length >> 1]; };

export function sanitizeEntries(list) {
  if (!Array.isArray(list)) return [];
  return list.filter((e) => e && Number.isFinite(e.t) && Number.isFinite(e.u) && typeof e.k === 'string')
    .map((e) => ({ t: e.t, u: e.u, k: e.k.slice(0, 80), s: three(e.s), e: three(e.e) })).slice(-MAX);
}

/**
 * How far string i had moved each time it was found again: first reading of an entry minus where
 * the string was left the last time it was tuned, in the same tuning. The very first entry has
 * nothing to compare with, so it gives no number.
 */
export function drifts(entries, i) {
  const left = new Map(), out = [];
  for (const e of entries) {
    if (e.s[i] != null && left.has(e.k)) out.push({ t: e.t, c: Math.round((e.s[i] - left.get(e.k)) * 10) / 10 });
    if (e.e[i] != null) left.set(e.k, e.e[i]);
  }
  return out;
}

/** The string that moves most, once there is enough to compare: { i, avg } or null. */
export function mostRestless(entries, need = 3) {
  let best = null;
  for (let i = 0; i < 3; i++) {
    const d = drifts(entries, i); if (d.length < need) continue;
    const size = d.reduce((n, x) => n + Math.abs(x.c), 0) / d.length;
    if (!best || size > best.size) best = { i, size, avg: d.reduce((n, x) => n + x.c, 0) / d.length };
  }
  return best && best.size >= 2 ? best : null;
}

export class Journal {
  constructor(store) {
    this.store = store || { get: () => localStorage.getItem(KEY), set: (v) => localStorage.setItem(KEY, v) };
    this.entries = [];
    try { this.entries = sanitizeEntries(JSON.parse(this.store.get() || '[]')); } catch (e) { /* unreadable: start empty */ }
  }
  save() { try { this.store.set(JSON.stringify(this.entries)); } catch (e) { /* private mode etc. */ } }
  entry(key, now) {
    let e = this.entries[this.entries.length - 1];
    if (!e || e.k !== key || now - e.u > GAP) {
      e = { t: now, u: now, k: key, s: [null, null, null], e: [null, null, null] };
      this.entries.push(e);
      if (this.entries.length > MAX) this.entries.shift();
    }
    e.u = now;
    return e;
  }
  /** the string's first settled reading, before it was touched */
  found(i, cents, key, now = Date.now()) {
    if (num(cents) == null) return;
    const e = this.entry(key, now);
    if (e.s[i] == null && e.e[i] == null) e.s[i] = num(cents);
    this.save();
  }
  /** the string was confirmed in tune */
  tuned(i, cents, key, now = Date.now()) {
    if (num(cents) == null) return;
    this.entry(key, now).e[i] = num(cents);
    this.save();
  }
  clear() { this.entries = []; this.save(); }
}

/** Collects one steady reading of a freshly plucked string: skips the sharp attack, then takes the median. */
export class FirstReading {
  constructor({ skip = 400, span = 500 } = {}) { this.skip = skip; this.span = span; this.reset(); }
  reset() { this.i = -1; this.t0 = 0; this.c = []; this.sent = false; }
  push(i, cents, now) {
    if (i !== this.i) { this.reset(); this.i = i; this.t0 = now; }
    if (this.sent || now - this.t0 < this.skip) return null;
    this.c.push(cents);
    if (now - this.t0 < this.skip + this.span || this.c.length < 6) return null;
    this.sent = true;
    return med(this.c);
  }
}
