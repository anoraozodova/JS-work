/** Складывает числа; getValue достаёт число из элемента. */
export function sum(items, getValue = (item) => item) {
  return items.reduce((total, item) => total + getValue(item), 0);
}
