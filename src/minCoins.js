/** Находит наименьшее число монет для суммы; если собрать нельзя, возвращает -1. */
export function minCoins(coins, amount) {
  const counts = new Array(amount + 1).fill(Infinity);
  counts[0] = 0;
  for (let sum = 1; sum <= amount; sum++) {
    for (const coin of coins) {
      if (coin <= sum) counts[sum] = Math.min(counts[sum], counts[sum - coin] + 1);
    }
  }
  return counts[amount] === Infinity ? -1 : counts[amount];
}
