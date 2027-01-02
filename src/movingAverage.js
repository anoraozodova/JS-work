/** Считает среднее для каждого окна из size соседних чисел. */
export function movingAverage(numbers, size) {
  if (!Number.isInteger(size) || size < 1) {
    throw new RangeError('size должен быть целым числом больше 0');
  }
  const result = [];
  let sum = 0;
  numbers.forEach((number, i) => {
    sum += number;
    if (i >= size) sum -= numbers[i - size];
    if (i >= size - 1) result.push(sum / size);
  });
  return result;
}
