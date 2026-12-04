/* global foo, bar, System */
var legacy = 1;
let never = 2;
export const short = {legacy: legacy, never: never, method: function() {}};
export const a = {set value(v) {}};
export const b = [1].map((x) => { x; });
export const snake_case = 1;
export const c = {some_key: 1};
export class D extends Object {
    constructor() {
        this.x = 1;
        super();
    }
}
if (foo)
    bar();
switch (foo) {
    default:
        break;
    case 1:
        let y = 1;
        bar(y);
    case 2:
        break;
}
export const e = foo == bar;
export const nil = foo == null;
export const f = new foo.bar();
export const g = new Array(1, 2);
export const h = new Promise(async(resolve) => resolve());
export const i = () => arguments.callee;
class J {}
J = 1;
export const k = foo === -0;
if (foo = 1) {
    bar();
}
const l = 1;
l = 2;
if (true) {
    bar();
}
while (true) {
    break;
}
export const m = /\x1f/;
debugger;
export class O {
    q() {}
    q() {}
}
export const r = {s: 1, s: 2};
export const t = /(a)\2/;
try {
    bar();
} catch (err) {}
if (foo) {}
export const u = /[]/;
export const {} = foo;
eval('1');
try {
    bar();
} catch (err) {
    err = 1;
}
Object.prototype.extra = 1;
export const v = function() {}.bind(foo);
if (!!foo) {
    bar();
}
export function w() {}
w = 1;
window = 1;
setTimeout('bar()', 1);
import('./logic.js');
export const x = new RegExp('[');
export const z = foo.__iterator__;
label: for (;;) {
    break label;
}
{
    bar();
}
export const big = 9007199254740993;
export const mis = /^[👍]$/;
foo.hasOwnProperty('a');
try {
    bar();
} catch (err) {
    throw err;
}
export const multiStr = 'a\
b';
export const nf = new Function('a');
export const no = new Object();
export const ns = new Symbol('a');
export const nw = new String('a');
export const oc = Math();
export const pr = foo.__proto__;
var legacy = 3;
export const re = /  /;
export function ret() {
    return legacy = 1;
}
export function ret2() {
    return (legacy = 1);
}
legacy = legacy;
export const self = foo === foo;
export const seq = (foo(), bar());
export function shadow(NaN) {}
export const sp = [1, , 2];
export const tc = 'a ${b}';
throw 'error';
export const undef = missing;
export let ui = undefined;
export const uml = foo
(1 + 2).toString();
let count = 0;
while (count < 10) {
    bar();
}
for (const item of foo) {
    bar(item);
    break;
}
export function fin() {
    try {
        return 1;
    } finally {
        return 2;
    }
}
export const neg = !foo in bar;
foo;
foo && bar();
foo ? bar() : foo();
const unused = 1;
export const use = later;
const later = 1;
foo.call(undefined, 1);
export const comp = {['a']: 1};
export class Y {
    constructor() {}
}
export const ue = '\a';
export {l as l};
export function ur() {
    bar();
    return;
}
export const vo = void 0;
export function unreachable() {
    return 1;
    bar();
}
foo(), new D();
new J();
export const yoda = 1 === foo;
export const yo = 'a' === foo;
export const nan = foo === NaN;
export const vt = typeof foo === 'strin';
export const vt2 = typeof foo === bar;
export const sym = Symbol();
Promise.reject('x');
export const rx = new RegExp('abc');
export const lower = new foo();
let one, two;
let three = 1, four = 2;
export const dn = foo['bar'];
export const unneeded = foo ? true : false;
export const unneeded2 = foo ? foo : bar;
export function pc() {
    let stable = 1;
    return stable + one + two + three + four + never;
}
export const wrap = new Promise((ok, fail) => ok(fail));
export const bom = 1;
export const objs = {a: 1,
    b: 2, c: 3};
