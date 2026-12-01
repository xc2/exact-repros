import type { Answer } from './app.contract.d.ts';

export const grants = '';

export const answer: Answer = (source, _args, _store, _storage, native) => {
  if (source === 'loadHello') return { text: JSON.stringify(native?.call({ op: 'hello' }) ?? null) } as never;
  throw new Error(`no source ${source}`);
};
