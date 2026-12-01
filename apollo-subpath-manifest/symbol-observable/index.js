// symbol-observable 4.0.0 with globalThis as its root. The original falls back to
// Function('return this')(), which an Exact data module may not run.
const symbol = typeof Symbol === 'function'
  ? (Symbol.observable || (Symbol.observable = Symbol('observable')))
  : '@@observable';
export default symbol;
