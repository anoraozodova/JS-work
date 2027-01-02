/** Переводит цвет #rgb или #rrggbb в массив [r, g, b]. */
export function hexToRgb(hex) {
  const match = /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(hex);
  if (!match) throw new SyntaxError(`Неправильный цвет: ${hex}`);
  const full = match[1].length === 3 ? match[1].replace(/./g, '$&$&') : match[1];
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
}
