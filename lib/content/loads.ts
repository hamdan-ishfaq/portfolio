/**
 * HaulRank's demo board for the Dallas truck: what the app's own rules do with each load.
 * Computed by running `scoring/engine.py` and `backhaul/engine.py` from the public repository on
 * its seed data, with diesel at the fallback price of $3.80. The loads are synthetic, and the
 * winning pair was planted in the seed.
 *
 * t: needs another trailer, h: does not fit 14 legal hours, f: fits, p: the best pair.
 */
const CODES = 'fttfttfttfttfttfttftthtthtthtthtthtthtthtthtthtthtthtthtpp';

export type Reason = 't' | 'h' | 'f' | 'p';
export const LOADS = [...CODES].map((code, i) => ({ id: i + 1, reason: code as Reason }));
export const countOf = (...reasons: Reason[]) =>
  LOADS.filter((load) => reasons.includes(load.reason)).length;

/** Dollars an hour after fuel: the pair, and the best of the single loads that fit. */
export const PAIR_PER_HOUR = 187.71;
export const SINGLE_PER_HOUR = 128.82;
