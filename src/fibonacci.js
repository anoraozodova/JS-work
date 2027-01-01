/** Бесконечно выдаёт числа Фибоначчи: 0, 1, 1, 2, 3… */
export function* fibonacci() {
  let [current, next] = [0n, 1n];
  for (;;) {
    yield current;
    [current, next] = [next, current + next];
  }
}
