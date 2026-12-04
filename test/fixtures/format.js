const list = [
    1,
    2
];
const obj = { a: 1, b: {c: 2} };
const inner = {b: {c: 1} };
export const text = "double";
export const tpl = `plain`;
export const sum = 1 +
    2;
export function spaced () {
  return list;
}
export const anon = function() {
    return obj
};
export const arrow = async() => inner;
//bad comment
/*bad block */
export const quoted = {'a-b': 1, c: 2};



export class Foo {
    a() {
        return 1;
    }
    b() {
        return 2;
    }
}
export const oneLine = () => { return 1 };
export const arr = [ 1,2 ];
export const fn = (x)=>{ return x; };
export const block = () => {return 1;};
if (list)
{
    spaced ();
}
export const comp = obj[ 'a' ];
export const chain = list.
    length;
export function* gen() {
    yield *list;
}
export const key = {a : 1, b:2};
if(list) {
    spaced();
}else {
    anon();
}
export const tern = list
    ? 1 : 2;
export const inst = new Foo;
export const par = (function() {
    return 1;
}).call(null);
export const dbl = ((a) => a)(1);
export const extra = ((function() {}));
export const num = .5;
export const mixed = list && obj || inner;
export const multi  = 1;
export const trail = 1; 
export const prop = obj . a;
export const nl = {a: 1,
    b: 2};
if (list) {

    spaced();

}
export const spread = [... list];
export const semi = 1 ;
if (list){
    spaced( 1 );
}
export const infix = 1+2;
export const unary = ! list;
export const curly = `${ num }`;
export const tag = String.raw `x`;
export const iife = function() {
    return 1;
}();
export const noSemi = 1
export const imported = import(
    './format.js'
);
export function params(
    a,
    b
) {
    return a + b;
}
params(
    1,
    2
);
switch (list) {
case 1:
    break;
}
	export const tab = 1;
export const last = 1;

