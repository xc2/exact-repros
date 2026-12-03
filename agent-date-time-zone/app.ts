import type { Answer } from './app.contract.d.ts';

export const grants = '';

export const answer: Answer = (source, args) => {
  if (source !== 'probe') throw new Error(`no source ${source}`);
  const [ms] = args as [number];
  const d = new Date(ms);
  return {
    hours: d.getHours(),
    date: d.getDate(),
    offset: d.getTimezoneOffset(),
    zone: new Intl.DateTimeFormat().resolvedOptions().timeZone,
  } as never;
};
