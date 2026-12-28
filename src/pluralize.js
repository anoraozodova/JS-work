/**
 * Выбирает форму русского слова для числа.
 * forms: [один, два, пять], например ['товар', 'товара', 'товаров'].
 */
export function pluralize(count, forms) {
  const n = Math.abs(count) % 100;
  const last = n % 10;
  if (n > 10 && n < 20) return forms[2];
  if (last === 1) return forms[0];
  if (last > 1 && last < 5) return forms[1];
  return forms[2];
}
