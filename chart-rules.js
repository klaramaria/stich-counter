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
if (typeof module !== "undefined") module.exports = { readRow: readRow };
