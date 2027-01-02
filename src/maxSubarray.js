/** Находит наибольшую сумму подряд идущих чисел алгоритмом Кадане. */
export function maxSubarray(numbers) {
  if (numbers.length === 0) return 0;
  let best = -Infinity;
  let current = 0;
  for (const number of numbers) {
    current = Math.max(number, current + number);
    best = Math.max(best, current);
  }
  return best;
}
