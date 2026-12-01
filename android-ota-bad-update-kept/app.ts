import type { Answer } from './app.contract.d.ts';

export const grants = '';

export const answer: Answer = (source) => {
  if (source === 'loadHello') return { text: 'ok' } as never;
  throw new Error(`no source ${source}`);
};
