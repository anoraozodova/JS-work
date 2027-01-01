const ascending = (a, b) => a - b;

/** Сортирует копию массива слиянием; равные элементы сохраняют порядок. */
export function mergeSort(items, compare = ascending) {
  if (items.length < 2) return [...items];
  const middle = items.length >> 1;
  const left = mergeSort(items.slice(0, middle), compare);
  const right = mergeSort(items.slice(middle), compare);

  const result = [];
  let i = 0;
  let j = 0;
  while (i < left.length && j < right.length) {
    result.push(compare(left[i], right[j]) <= 0 ? left[i++] : right[j++]);
  }
  return result.concat(left.slice(i), right.slice(j));
}
