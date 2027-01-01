const ALPHABETS = ['abcdefghijklmnopqrstuvwxyz', 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя'];

/** Сдвигает буквы по алфавиту; отрицательный сдвиг расшифровывает. Учебный шифр, не защита. */
export function caesar(text, shift) {
  return [...text].map((char) => {
    const lower = char.toLowerCase();
    const alphabet = ALPHABETS.find((letters) => letters.includes(lower));
    if (!alphabet) return char;
    const { length } = alphabet;
    const index = (((alphabet.indexOf(lower) + shift) % length) + length) % length;
    return char === lower ? alphabet[index] : alphabet[index].toUpperCase();
  }).join('');
}
