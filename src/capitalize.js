/** Делает первую букву строки заглавной, остальные не меняет. */
export function capitalize(text) {
  const [first = '', ...rest] = text;
  return first.toUpperCase() + rest.join('');
}
