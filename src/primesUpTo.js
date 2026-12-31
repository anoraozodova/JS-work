/** Находит простые числа до limit включительно решетом Эратосфена. */
export function primesUpTo(limit) {
  const primes = [];
  const composite = new Uint8Array(Math.max(0, Math.floor(limit) + 1));
  for (let n = 2; n <= limit; n++) {
    if (composite[n]) continue;
    primes.push(n);
    for (let multiple = n * n; multiple <= limit; multiple += n) composite[multiple] = 1;
  }
  return primes;
}
