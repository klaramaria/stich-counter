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

console.log("chart-rules: all passed");
