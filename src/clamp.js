/** Ограничивает число границами min и max. */
export function clamp(value, min, max) {
  if (min > max) throw new RangeError('min не может быть больше max');
  return Math.min(Math.max(value, min), max);
}
