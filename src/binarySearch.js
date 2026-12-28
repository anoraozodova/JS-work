/** Возвращает индекс target в отсортированном массиве чисел или -1. */
export function binarySearch(sorted, target) {
  let left = 0;
  let right = sorted.length - 1;
  while (left <= right) {
    const middle = Math.floor((left + right) / 2);
    if (sorted[middle] === target) return middle;
    if (sorted[middle] < target) left = middle + 1;
    else right = middle - 1;
  }
  return -1;
}
