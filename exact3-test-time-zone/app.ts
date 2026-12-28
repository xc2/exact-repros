export const grants = 'clock';

export function probe(ms: number) {
  const d = new Date(ms);
  return { hours: d.getHours(), offset: d.getTimezoneOffset() };
}
