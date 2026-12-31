import { toRoman } from './toRoman.js';

const VALUES = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };

/** Переводит римскую запись в число. */
export function fromRoman(text) {
  const digits = [...text].map((letter) => VALUES[letter] ?? NaN);
  const number = digits.reduce(
    (total, value, i) => (value < digits[i + 1] ? total - value : total + value),
    0,
  );
  // Обратный перевод отсекает неправильные записи вроде IIII или IC.
  if (!(number >= 1 && number <= 3999) || toRoman(number) !== text) {
    throw new SyntaxError(`Неправильная римская запись: ${text}`);
  }
  return number;
}
