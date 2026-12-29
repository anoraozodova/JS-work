/** Вызывает fn не чаще одного раза за interval мс, лишние вызовы пропускает. */
export function throttle(fn, interval) {
  let lastCall = -Infinity;
  return function throttled(...args) {
    const now = Date.now();
    if (now - lastCall < interval) return;
    lastCall = now;
    fn.apply(this, args);
  };
}
