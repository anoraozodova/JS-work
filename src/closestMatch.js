import { levenshtein } from './levenshtein.js';

/** Находит самое похожее слово, если правок не больше maxDistance. */
export function closestMatch(word, candidates, maxDistance = 2) {
  let best;
  let bestDistance = maxDistance + 1;
  for (const candidate of candidates) {
    const distance = levenshtein(word.toLowerCase(), candidate.toLowerCase());
    if (distance < bestDistance) {
      best = candidate;
      bestDistance = distance;
    }
  }
  return best;
}
