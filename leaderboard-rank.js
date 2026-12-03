/*
 * Leaderboard ordering (leaderboard.html, leaderboard.js). Pure functions, no DOM: the partner score P, the cell a
 * model shows in a mode, and the order of one table (models ranked, the two human references placed in between).
 * Loaded in the page as window.BOARD_RANK; the page checks require() it in node.
 *
 * P · Partner score (12-02, user): P = 100 · 2^S · C, with S and C as fractions (the board's medians, not the % shown).
 * H-H: S = 1, C = 50%, so P = 100; H: C = 0, so P = 0. Equal to 100 · 2^(S − 1) · (C / 50%); no upper bound.
 * In the average of the four modes, P comes from the average cell's S and C (never the mean of the per-mode P).
 */
(function (root) {
  const IDX = { S: 0, B: 1, W: 2, C: 4, D: 5, R: 6 };
  // Good direction per metric: +1 = higher is better (sorted descending), −1 = lower is better (ascending).
  const DIR = { P: 1, S: 1, C: 1, B: -1, W: -1 };
  const SORTABLE = Object.keys(DIR);

  const partner = (S, C) => (S == null || C == null ? null : 100 * Math.pow(2, S) * C);

  // The mean of each cell over the modes a model ran in, as the board builds modes.avg (runs summed). Used only when
  // a board has no avg cell for a model.
  const meanCell = (cells) => {
    const xs = cells.filter(Boolean);
    if (!xs.length) return null;
    return xs[0].map((_, i) => (i === 3 ? xs.reduce((a, c) => a + c[i], 0) // runs: summed

      : xs.some((c) => c[i] == null) ? null : xs.reduce((a, c) => a + c[i], 0) / xs.length));
  };
  // The cell block { all, tasks } a model shows in a mode; null when it did not run in that mode.
  const cellsOf = (m, mode, modes) => {
    if (!m || !m.modes) return null;
    if (m.modes[mode] || mode !== "avg") return m.modes[mode] || null;
    const ran = (modes || Object.keys(m.modes)).filter((k) => k !== "avg" && m.modes[k]).map((k) => m.modes[k]);
    if (!ran.length) return null;
    const tasks = {};
    Object.keys(ran[0].tasks || {}).forEach((t) => { tasks[t] = meanCell(ran.map((c) => c.tasks && c.tasks[t])); });
    return { all: meanCell(ran.map((c) => c.all)), tasks };
  };
  // One metric of one cell [S, B, W, runs, C, D, R]; P from that cell's S and C.
  const valueOfCell = (cell, key) => {
    if (!cell) return null;
    if (key === "P") return partner(cell[IDX.S], cell[IDX.C]);
    return key in IDX ? cell[IDX[key]] : null;
  };

  // Reference rows: P, S and C by definition (H: P = 0, S = 0, C = 0%; H-H: P = 100, S = 1, C = 50%, the share P assumes),
  // B and W as the page has shown them (H: B = 100%, W = 0; H-H: B = the measured median, W = 0). Same values per task.
  const refValues = (which, hhB, task) => (which === "h"
    ? { P: 0, S: 0, B: 1, W: 0, C: 0 }
    : { P: 100, S: 1, B: hhB ? hhB[task || "all"] : null, W: 0, C: 0.5 });

  // Better-first comparison of two rows ({ v: { P, S, B, W, C } }): the metric in its good direction, then S (higher
  // first); a missing value goes last.
  const better = (key) => ({ v: a }, { v: b }) => {
    const x = a[key], y = b[key];
    if (x == null || y == null) {
      if (x == null && y == null) return 0;
      return x == null ? 1 : -1;
    }
    if (x !== y) return DIR[key] * (y - x);
    if (key === "S") return 0;
    const sx = a.S == null ? -Infinity : a.S, sy = b.S == null ? -Infinity : b.S;
    return sy - sx;
  };

  /*
   * The rows of one table, in order. opts: { models, mode, key, track, hhB, modes, task }.
   * Returns [{ kind: "model", m, rank, cells } | { kind: "ref", ref: "h" | "hh", vals } | { kind: "off", m }].
   * Models with a cell are sorted by `key`; each gets the next rank number. A reference row goes right after the last
   * row that is at least as good (model first on a full tie) and takes no rank; when the reference has no value for
   * `key`, both references go to the very bottom. Models without a cell in this mode ("off") follow the ranked ones.
   */
  const order = (opts) => {
    const key = SORTABLE.includes(opts.key) ? opts.key : "P";
    const rows = opts.models.filter((m) => !opts.track || opts.track === "all" || m.track === opts.track);
    const vals = (cell) => ({ P: valueOfCell(cell, "P"), S: valueOfCell(cell, "S"), B: valueOfCell(cell, "B"), W: valueOfCell(cell, "W"), C: valueOfCell(cell, "C") });
    const has = [], off = [];
    rows.forEach((m) => {
      const cells = !m.pending && cellsOf(m, opts.mode, opts.modes);
      if (cells) has.push({ kind: "model", m, cells, v: vals(cells.all) }); else off.push({ kind: "off", m });
    });
    const cmp = better(key);
    has.sort(cmp); // Array.prototype.sort is stable: equal rows keep the board's order
    has.forEach((r, i) => { r.rank = i + 1; });
    // 12-02 (user): only the two-human reference is listed; a "Human alone" row read as if the agents beat the
    // human-alone baseline under P, while the paper's finding is that they do not (S < 0 for every agent).
    const refs = ["hh"].map((ref) => ({ kind: "ref", ref, v: refValues(ref, opts.hhB, opts.task) }));
    const placed = [], tail = [];
    refs.forEach((r) => (r.v[key] == null ? tail : placed).push(r));
    const out = [];
    let pending = placed.slice().sort(cmp);
    has.forEach((r) => {
      while (pending.length && cmp(pending[0], r) < 0) out.push(pending.shift()); // strictly better than this model
      out.push(r);
    });
    return out.concat(pending, off, tail);
  };

  const api = { IDX, DIR, SORTABLE, partner, cellsOf, valueOfCell, refValues, better, order };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.BOARD_RANK = api;
})(typeof window !== "undefined" ? window : globalThis);
