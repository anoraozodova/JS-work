/** Возвращает числа от start до end, не включая end. */
export function range(start, end, step = 1) {
  if (!step) throw new RangeError('step не может быть 0');
  const length = Math.max(0, Math.ceil((end - start) / step));
  return Array.from({ length }, (_, i) => start + i * step);
}
