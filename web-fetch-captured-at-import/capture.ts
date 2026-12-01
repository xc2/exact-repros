// What a library does when it binds fetch as its module loads.
export const typeAtImport = typeof globalThis.fetch;
const boundFetch = globalThis.fetch;
export const fetchStatus = (url: string) => boundFetch(url).then((r) => String(r.status));
