import { gcd } from './gcd.js';

/** Находит наименьшее общее кратное двух целых чисел. */
export function lcm(a, b) {
  if (a === 0 || b === 0) return 0;
  return Math.abs(a / gcd(a, b) * b);
}
