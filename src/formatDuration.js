/** Переводит секунды в вид м:сс или ч:мм:сс. */
export function formatDuration(totalSeconds) {
  const total = Math.floor(totalSeconds);
  if (!Number.isFinite(total) || total < 0) {
    throw new RangeError('totalSeconds должен быть числом не меньше 0');
  }
  const pad = (n) => String(n).padStart(2, '0');
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = pad(total % 60);
  return hours ? `${hours}:${pad(minutes)}:${seconds}` : `${minutes}:${seconds}`;
}
