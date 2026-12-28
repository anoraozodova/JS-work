const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Повторяет асинхронную fn до attempts раз и отдаёт последнюю ошибку. */
export async function retry(fn, { attempts = 3, delay = 0 } = {}) {
  if (!Number.isInteger(attempts) || attempts < 1) {
    throw new RangeError('attempts должен быть целым числом больше 0');
  }
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn(attempt);
    } catch (error) {
      if (attempt >= attempts) throw error;
      await sleep(delay);
    }
  }
}
