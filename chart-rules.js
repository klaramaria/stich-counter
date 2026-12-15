// Knitting chart reading rules: pure, no DOM. Loaded by index.html and by chart-rules.test.js.
// readRow(cfg, v): cfg = {rows, T, B, round, row1: "bottom"|"top", rsOdd}, v = the followed counter's value.
// Returns {k: chart row 1..rows, repeat: 1 for the first pass, rs, rtl: read right to left, y, h: band top and height as 0..1 of the photo}.
function readRow(cfg, v) {
  var n = cfg.rows, k = v % n + 1, rs = (k % 2 === 1) === cfg.rsOdd, h = (cfg.B - cfg.T) / n;
  return {
    k: k, repeat: Math.floor(v / n) + 1, rs: rs,
    rtl: cfg.round || rs, // in the round every row is read right to left
    y: cfg.T + (cfg.row1 === "bottom" ? n - k : k - 1) * h, h: h
  };
}

// fixCfg(cfg, moved): the one place that knows what a valid chart setting is. Fixes cfg in place.
// moved = "BR" when the bottom-right corner is being dragged, so that one yields at the minimum gap; otherwise top-left yields.
var CFG_MIN_GAP = .05;
function fixCfg(c, moved) {
  var cl = function (v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }, n = Math.floor(+c.rows);
  c.rows = isFinite(n) ? cl(n, 1, 99) : 10;
  [["L", .05], ["T", .05], ["R", .95], ["B", .95]].forEach(function (d) {
    c[d[0]] = typeof c[d[0]] === "number" && isFinite(c[d[0]]) ? cl(c[d[0]], 0, 1) : d[1];
  });
  [["L", "R"], ["T", "B"]].forEach(function (p) {
    var lo = p[0], hi = p[1];
    if (c[hi] - c[lo] < CFG_MIN_GAP - 1e-9) {
      if (moved === "BR") c[hi] = c[lo] + CFG_MIN_GAP; else c[lo] = c[hi] - CFG_MIN_GAP;
      if (c[hi] > 1) { c[hi] = 1; c[lo] = 1 - CFG_MIN_GAP; }
      if (c[lo] < 0) { c[lo] = 0; c[hi] = CFG_MIN_GAP; }
    }
  });
  c.round = c.round === true; c.rsOdd = c.rsOdd !== false; c.rsOnly = c.rsOnly !== false;
  c.row1 = c.row1 === "top" ? "top" : "bottom";
  c.follow = Math.max(0, Math.floor(+c.follow) || 0);
  return c;
}
if (typeof module !== "undefined") module.exports = { readRow: readRow, fixCfg: fixCfg };
