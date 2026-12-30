/** Делит массив на две части: подходящие элементы и остальные. */
export function partition(items, predicate) {
  const matched = [];
  const rest = [];
  for (const item of items) (predicate(item) ? matched : rest).push(item);
  return [matched, rest];
}
