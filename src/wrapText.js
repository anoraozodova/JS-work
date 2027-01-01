/** Разбивает текст на строки до width символов, не разрывая слова. */
export function wrapText(text, width) {
  if (!Number.isInteger(width) || width < 1) {
    throw new RangeError('width должен быть целым числом больше 0');
  }
  const lines = [];
  let line = '';
  for (const word of text.split(/\s+/).filter(Boolean)) {
    if (line && line.length + 1 + word.length > width) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  if (line) lines.push(line);
  return lines;
}
