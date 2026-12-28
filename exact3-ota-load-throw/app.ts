export const grants = 'clock'

// For the update: uncomment, with a time a few minutes ahead of its build.
// if (Date.now() > Date.parse('2027-01-01T00:00:00Z')) throw new Error('repro: app.ts throws at load')

export function loadHello(): { text: string } {
  return { text: 'ok' }
}
