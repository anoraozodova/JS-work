/**
 * Возвращает индекс target в отсортированном массиве или -1.
 * getValue достаёт из элемента значение, по которому массив отсортирован.
 */
export function binarySearch(sorted, target, getValue = (item) => item) {
  let left = 0;
  let right = sorted.length - 1;
  while (left <= right) {
    const middle = Math.floor((left + right) / 2);
    const value = getValue(sorted[middle]);
    if (value === target) return middle;
    if (value < target) left = middle + 1;
    else right = middle - 1;
  }
  return -1;
}
