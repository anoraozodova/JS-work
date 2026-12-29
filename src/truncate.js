/** Обрезает строку до limit символов вместе с многоточием. */
export function truncate(text, limit) {
  if (!Number.isInteger(limit) || limit < 1) {
    throw new RangeError('limit должен быть целым числом больше 0');
  }
  const chars = [...text];
  if (chars.length <= limit) return text;
  return chars.slice(0, limit - 1).join('').trimEnd() + '…';
}
