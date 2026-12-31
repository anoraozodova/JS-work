/** Меняет местами строки и столбцы прямоугольной матрицы. */
export function transpose(matrix) {
  if (matrix.length === 0) return [];
  const width = matrix[0].length;
  if (matrix.some((row) => row.length !== width)) {
    throw new RangeError('Все строки матрицы должны быть одной длины');
  }
  return Array.from({ length: width }, (_, column) => matrix.map((row) => row[column]));
}
