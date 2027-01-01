/** Считает острова на карте из 0 и 1; клетки соединяются по сторонам. */
export function countIslands(grid) {
  const visited = grid.map((row) => row.map(() => false));
  let count = 0;

  function explore(startRow, startColumn) {
    const stack = [[startRow, startColumn]];
    while (stack.length) {
      const [row, column] = stack.pop();
      if (!grid[row]?.[column] || visited[row][column]) continue;
      visited[row][column] = true;
      stack.push([row + 1, column], [row - 1, column], [row, column + 1], [row, column - 1]);
    }
  }

  grid.forEach((row, r) => row.forEach((cell, c) => {
    if (cell && !visited[r][c]) {
      count++;
      explore(r, c);
    }
  }));
  return count;
}
