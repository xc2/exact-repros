import { measure } from 'local/meter';

export async function compare() {
  const first = await measure({ ready: true });
  try {
    const second = await measure({ ready: false });
    return `${first.value}, ${second.value ?? 'unavailable'}`;
  } catch (error) {
    return `${first.value}, ${String(error)}`;
  }
}
