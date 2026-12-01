import type { Answer } from './app.contract.d.ts';
import { typeAtImport, fetchStatus } from './capture.ts';

export const grants = 'net.fetch https://api.github.com';

const settle = (run: () => Promise<string>) =>
  Promise.race([Promise.resolve().then(run), new Promise<string>((r) => setTimeout(() => r('no answer after 5 s'), 5000))]).catch((e) => `error: ${e}`);

export const answer: Answer = async (source) => {
  if (source !== 'probe') throw new Error(`no source ${source}`);
  return {
    atImport: typeAtImport,
    inSource: typeof globalThis.fetch,
    bound: await settle(() => fetchStatus('https://api.github.com/zen')),
    direct: await settle(() => fetch('https://api.github.com/zen').then((r) => String(r.status))),
  } as never;
};
