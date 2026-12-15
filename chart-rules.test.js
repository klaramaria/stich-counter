// Run: node chart-rules.test.js
var assert = require("assert"), readRow = require("./chart-rules.js").readRow;
var base = { rows: 10, T: 0, B: 1, round: false, row1: "bottom", rsOdd: true };
function near(a, b) { assert(Math.abs(a - b) < 1e-9, a + " != " + b); }

var r = readRow(base, 0); // first row: bottom of the photo, RS, right to left
assert.deepStrictEqual([r.k, r.repeat, r.rs, r.rtl], [1, 1, true, true]);
near(r.y, .9); near(r.h, .1);

r = readRow(base, 1); // second row: WS, left to right, one band up
assert.deepStrictEqual([r.k, r.rs, r.rtl], [2, false, false]); near(r.y, .8);

r = readRow(base, 10); // counter passed the last row: wraps to row 1, repeat 2
assert.deepStrictEqual([r.k, r.repeat], [1, 2]); near(r.y, .9);
r = readRow(base, 9); assert.deepStrictEqual([r.k, r.repeat, r.rs], [10, 1, false]); near(r.y, 0);

r = readRow(Object.assign({}, base, { round: true }), 1); // in the round WS does not exist
assert.deepStrictEqual([r.rs, r.rtl], [false, true]); // rs stays parity-only; rtl is what the UI uses

r = readRow(Object.assign({}, base, { rsOdd: false }), 0); // even rows are RS
assert.deepStrictEqual([r.rs, r.rtl], [false, false]);

r = readRow(Object.assign({}, base, { row1: "top" }), 0); // row 1 at the top
near(r.y, 0); near(readRow(Object.assign({}, base, { row1: "top" }), 3).y, .3);

r = readRow(Object.assign({}, base, { T: .1, B: .6, rows: 5 }), 0); // grid inside the photo
near(r.h, .1); near(r.y, .5);

// ---- fixCfg ----
var fixCfg = require("./chart-rules.js").fixCfg;
var ok = fixCfg(Object.assign({}, base, { L: .05, R: .95, B: .95, T: .05 }));
assert.deepStrictEqual([ok.rows, ok.L, ok.T, ok.R, ok.B], [10, .05, .05, .95, .95]); // valid settings untouched

var bad = fixCfg({ rows: "abc", L: "x", T: null, R: NaN, B: undefined, round: "yes", row1: "side", rsOdd: 0, follow: -3 });
assert.deepStrictEqual([bad.rows, bad.L, bad.T, bad.R, bad.B], [10, .05, .05, .95, .95]); // garbage -> defaults
assert.deepStrictEqual([bad.round, bad.row1, bad.rsOdd, bad.follow], [false, "bottom", true, 0]);

assert.strictEqual(fixCfg({ rows: 0 }).rows, 1); assert.strictEqual(fixCfg({ rows: 500 }).rows, 99); assert.strictEqual(fixCfg({ rows: 7.9 }).rows, 7);

var d = fixCfg({ L: .9, R: .95 }, undefined); // top-left dragged too far: it yields, right edge stays
near(d.R, .95); near(d.L, .9);
d = fixCfg({ L: .93, R: .95 }); near(d.R, .95); near(d.L, .9);
d = fixCfg({ L: .5, R: .5, T: .5, B: .5 }, "BR"); // bottom-right dragged back: it yields, left/top stay
near(d.L, .5); near(d.R, .55); near(d.T, .5); near(d.B, .55);
d = fixCfg({ L: .98, R: 1.5 }, "BR"); near(d.R, 1); near(d.L, .95); // no room to the right: pushes left
d = fixCfg({ L: -1, R: .01 }); near(d.L, 0); near(d.R, .05);

console.log("chart-rules: all passed");
