const UNITS = ['Б', 'КБ', 'МБ', 'ГБ', 'ТБ'];

/** Показывает размер файла в удобных единицах: 1536 → «1,5 КБ». */
export function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) {
    throw new RangeError('bytes должен быть числом не меньше 0');
  }
  let value = bytes;
  let unit = 0;
  // 1023.95 округлилось бы до «1024 КБ», поэтому такие значения переходят дальше.
  while (value >= (unit ? 1023.95 : 1024) && unit < UNITS.length - 1) {
    value /= 1024;
    unit++;
  }
  return `${String(Math.round(value * 10) / 10).replace('.', ',')} ${UNITS[unit]}`;
}
