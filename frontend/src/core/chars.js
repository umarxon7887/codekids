/**
 * @file Yozish o'yinlari uchun belgilarni moslash.
 * Turli klaviaturalar (ayniqsa telefonda ruscha) defis o'rniga tire (– —), minus (−) yoki
 * bo'linmas defis (‑) beradi, apostrof va qo'shtirnoqning ham turlari ko'p. Hammasi matndagi
 * oddiy belgiga keltiriladi, shunda bola to'g'ri tugmani bossa ham "xato" bo'lib qolmaydi.
 */
const MAP = {
  '‐': '-', '‑': '-', '‒': '-', '–': '-', '—': '-', '―': '-', '−': '-', '﹣': '-', '－': '-',
  '’': "'", '‘': "'", 'ʻ': "'", 'ʼ': "'", '`': "'", '´': "'",
  '“': '"', '”': '"', '„': '"', '«': '"', '»': '"',
  ' ': ' ',
};

/** Bitta belgini oddiy ko'rinishga keltiradi. */
export const normChar = (c) => MAP[c] || c;

/** Ikki belgi bir xilmi (tire/defis, apostrof turlari farqi hisobga olinmaydi). */
export const sameChar = (a, b) => a === b || normChar(a) === normChar(b);
