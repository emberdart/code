// Stolen from https://raw.githubusercontent.com/lowbyteproductions/JavaScript-Is-Weird/refs/heads/master/index.js
const zero = '+[]';
const one = '+!![]';

const number = n => {
  if (n === 0) return zero;
  return Array.from({length: n}, () => one).join(' + ');
}

// C

const map = {};

const wrap = s => `(${s})`;
const ix = s => ix => `${s}[${ix}]`;
const ixN = s => ix => `${s}[${number(ix)}]`;
const call = f => `${f}()`;
const callWith = f => p => `${f}(${p})`
const arr = '[]'
const obj = '{}';
const preCastNum = '+';
const postCastStr = `+${arr}`;

const toNum = s => preCastNum + s
const toStr = s => s + postCastStr;

const nNaN = toNum(obj)
const not = s => `!${s}`

const sNaN = wrap(toStr(nNaN));
const objobj = wrap(toStr(obj));
const bFalse = not(arr)
const bTrue = not(bFalse)
const sFalse = wrap(toStr(bFalse));
const sTrue = wrap(toStr(not(bFalse)));
const inf = wrap(toStr(wrap(`${one}/${zero}`)))
const emptyS = wrap(toStr(arr));
const rxAny = '/-/';
const fnAnon = '()=>{}'

const fromString = s =>s.split('').map(x => {
  if (!(x in map)) {
    const charCode = x.charCodeAt(0);
    return callWith(ix(ix(emptyS)(fromString('constructor')))(fromString('fromCharCode')))(number(charCode));
  }
  return map[x];
}).join('+');

const ixNaN = ixN(sNaN);
const ixobj = ixN(objobj);
const ixFalse = ixN(sFalse);
const ixTrue = ixN(sTrue);
const ixInf = ixN(inf);

map.a = ixNaN(1);
map.b = ixobj(2);
map.o = ixobj(1);
map.e = ixobj(4);
map.c = ixobj(5);
map.t = ixobj(6);
map[' '] = ixobj(7);
map.f = ixFalse(0);
map.s = ixFalse(3);
map.r = ixTrue(1);
map.u = ixTrue(2);
map.i = ixInf(3);
map.n = ixInf(4);

// Indexing into Function String
map.S = `${wrap(`[]+${emptyS}[${fromString('constructor')}]`)}[${number(9)}]`;
map.g = `${wrap(`[]+${emptyS}[${fromString('constructor')}]`)}[${number(14)}]`;

// Indexing into Function RegExp
map.p = `${wrap(`[]+${wrap(rxAny)}[${fromString('constructor')}]`)}[${number(14)}]`;


map['\\'] = ix(wrap(toStr(wrap(`/\\\\/`))))(number(1));

// Base conversion functions
map.d = callWith(ix(wrap(number(13)))(fromString('toString')))(number(14));
map.h = callWith(ix(wrap(number(17)))(fromString('toString')))(number(18));
map.m = callWith(ix(wrap(number(22)))(fromString('toString')))(number(23));

const sConstructor = fromString('constructor');
const fnfn = ix(wrap(fnAnon))(sConstructor);

map.C = `(${fnfn}(${fromString('return escape')})()(${map['\\']}))[${number(2)}]`;

const compile = code => `${fnfn}(${fromString(code)})()`;

console.log(compile('console.log("Hello world!");'));