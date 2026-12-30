/** Соединяет массивы поэлементно до длины самого короткого. */
export function zip(...arrays) {
  if (arrays.length === 0) return [];
  const length = Math.min(...arrays.map((array) => array.length));
  return Array.from({ length }, (_, i) => arrays.map((array) => array[i]));
}
