const PAIRS = { ')': '(', ']': '[', '}': '{' };
const OPENING = new Set(Object.values(PAIRS));

/** Проверяет, что все скобки в строке закрыты в правильном порядке. */
export function isBalanced(text) {
  const stack = [];
  for (const char of text) {
    if (OPENING.has(char)) stack.push(char);
    else if (Object.hasOwn(PAIRS, char) && stack.pop() !== PAIRS[char]) return false;
  }
  return stack.length === 0;
}
