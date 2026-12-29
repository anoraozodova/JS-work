import { transliterate } from './transliterate.js';

/** Делает из заголовка часть адреса: «Новый товар!» → «novyy-tovar». */
export function slugify(text) {
  return transliterate(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
