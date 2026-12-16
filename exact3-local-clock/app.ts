export const grants = 'clock';
export function readTime() {
  const date = new Date();
  return `Hour: ${date.getHours()}\nUTC hour: ${date.getUTCHours()}\nOffset east: ${-date.getTimezoneOffset()}`;
}
