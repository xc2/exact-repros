import { measure } from "local/shelf";

export async function shelfHeight(n = 0) {
  const top = Math.round(n);
  return top > 0 ? top : measure();
}
