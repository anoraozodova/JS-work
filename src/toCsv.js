/** Собирает CSV из массива строк, при необходимости берёт поля в кавычки. */
export function toCsv(rows, delimiter = ',') {
  const escape = (value) => {
    const text = String(value ?? '');
    const needsQuotes = text.includes(delimiter) || /["\r\n]/.test(text);
    return needsQuotes ? `"${text.replaceAll('"', '""')}"` : text;
  };
  return rows.map((row) => row.map(escape).join(delimiter)).join('\n');
}
