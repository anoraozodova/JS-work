const LETTERS = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh', з: 'z',
  и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r',
  с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh',
  щ: 'shch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya',
};

/** Переводит русские буквы в латиницу, остальные символы не меняет. */
export function transliterate(text) {
  return text.replace(/[а-яё]/gi, (char) => {
    const lower = char.toLowerCase();
    const latin = LETTERS[lower];
    return char === lower ? latin : latin.charAt(0).toUpperCase() + latin.slice(1);
  });
}
