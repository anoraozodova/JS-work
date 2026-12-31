const DAY = 24 * 60 * 60 * 1000;

function parseDate(text) {
  const time = Date.parse(`${text}T00:00:00Z`);
  // Сравнение отсекает несуществующие даты вроде 2026-02-30.
  if (Number.isNaN(time) || new Date(time).toISOString().slice(0, 10) !== text) {
    throw new RangeError(`Неправильная дата: ${text}`);
  }
  return time;
}

/** Считает дни между датами вида ГГГГ-ММ-ДД. */
export function daysBetween(from, to) {
  return (parseDate(to) - parseDate(from)) / DAY;
}
