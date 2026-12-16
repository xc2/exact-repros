export function readNumber() {
  const value = 12775;
  const grouped = value.toLocaleString('en-US');
  let intl = 'missing';
  if (typeof Intl !== 'undefined') intl = new Intl.NumberFormat('en-US').format(value);
  return { grouped, intl };
}
