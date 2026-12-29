/** Создаёт объект только с указанными собственными полями. */
export function pick(object, keys) {
  return Object.fromEntries(
    keys.filter((key) => Object.hasOwn(object, key)).map((key) => [key, object[key]]),
  );
}
