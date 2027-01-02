const OPERATIONS = new Map([
  ['+', (a, b) => a + b],
  ['-', (a, b) => a - b],
  ['*', (a, b) => a * b],
  ['/', (a, b) => a / b],
]);

/** Вычисляет выражение в обратной польской записи: '2 3 + 4 *' → 20. */
export function evaluateRpn(expression) {
  const stack = [];
  for (const token of expression.trim().split(/\s+/)) {
    const operation = OPERATIONS.get(token);
    if (operation) {
      if (stack.length < 2) throw new SyntaxError(`Не хватает чисел для ${token}`);
      const b = stack.pop();
      stack.push(operation(stack.pop(), b));
    } else {
      const number = Number(token);
      if (token === '' || Number.isNaN(number)) throw new SyntaxError(`Не число: "${token}"`);
      stack.push(number);
    }
  }
  if (stack.length !== 1) throw new SyntaxError('Остались лишние числа');
  return stack[0];
}
