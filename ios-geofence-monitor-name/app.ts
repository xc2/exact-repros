import type { Answer } from './app.contract.d.ts';

export const grants = `device.geolocation purpose.location
device.geolocation-background purpose.background`;

export const answer: Answer = () => {
  throw new Error('no sources');
};
