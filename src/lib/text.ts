// Türkçe metin normalizasyonu ve basit eşleştirme yardımcıları.
// Amaç: "React’te streaming arayüzünü" gibi ekli, büyük/küçük harf ve Türkçe karakter
// farkı olan girdileri sözlükteki "react", "streaming arayüz" ile eşleştirebilmek.

const FOLD: Record<string, string> = { ı: 'i', ğ: 'g', ü: 'u', ş: 's', ö: 'o', ç: 'c', â: 'a', î: 'i', û: 'u' };

/** Küçük harfe çevirir (Türkçe kurallarıyla), Türkçe karakterleri katlar, kesme işaretlerini siler. */
export function normalize(input: string): string {
  return input
    .toLocaleLowerCase('tr')
    .replace(/[ığüşöçâîû]/g, (c) => FOLD[c] ?? c)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/['’‘`´]/g, '')
    .replace(/[^a-z0-9.#+/\-\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenize(normalized: string): string[] {
  return normalized
    .split(' ')
    .map((t) => t.replace(/[.\-/]+$/g, ''))
    .filter(Boolean);
}

// İyelik, çoğul ve hal eklerinin kaba bir listesi (uzundan kısaya). Yalnızca sözlük
// tarafındaki ifadelerin kökünü bulmak için kullanılır: "kriteri" → "kriter".
const SUFFIXES = [
  'larindan', 'lerinden', 'larini', 'lerini', 'larina', 'lerine', 'larin', 'lerin', 'lari', 'leri',
  'sindan', 'sinden', 'sini', 'sina', 'sine', 'lar', 'ler', 'nin', 'nun', 'dan', 'den', 'tan', 'ten',
  'yla', 'yle', 'si', 'su', 'in', 'un', 'yi', 'yu', 'i', 'u',
];

export function stem(word: string): string {
  for (const s of SUFFIXES) {
    if (word.endsWith(s) && word.length - s.length >= 4) return word.slice(0, -s.length);
  }
  return word;
}

// Kısa kısaltmalar (RAG, API, MCP, SQL…) yalnızca bu eklerle eşleşir: "RAG’i" evet, "rağmen" hayır.
const SHORT_SUFFIXES = new Set([
  '', 'i', 'u', 'a', 'e', 'in', 'un', 'de', 'da', 'te', 'ta', 'den', 'dan', 'ten', 'tan', 'le', 'la', 'yle', 'yla',
  'yi', 'yu', 'ye', 'ya', 'nin', 'nun', 'ler', 'lar', 'leri', 'lari', 'lerin', 'larin', 'lerde', 'larda', 'si', 'su',
  'ci', 'cu', 'li', 'lu', 'siz', 'suz', 'dir', 'dur', 'tir', 'tur',
]);

/** Sorgudaki bir kelime, sözlükteki bir kelimeyle eşleşiyor mu? (ekleri tolere eder) */
export function wordMatches(queryWord: string, dictWord: string, exact = false): boolean {
  if (exact) return queryWord === dictWord;
  if (dictWord.length <= 3) return queryWord.startsWith(dictWord) && SHORT_SUFFIXES.has(queryWord.slice(dictWord.length));
  if (queryWord.startsWith(dictWord)) return true;
  const st = stem(dictWord);
  return st !== dictWord && st.length >= 4 && queryWord.startsWith(st);
}

/** Çok kelimeli bir ifadenin sorgu kelimeleri içinde ardışık geçip geçmediğine bakar. */
export function phraseMatches(queryTokens: string[], phraseTokens: string[], exact = false): boolean {
  const n = phraseTokens.length;
  if (n === 0) return false;
  for (let i = 0; i + n <= queryTokens.length; i++) {
    let ok = true;
    for (let j = 0; j < n; j++) {
      if (!wordMatches(queryTokens[i + j], phraseTokens[j], exact)) {
        ok = false;
        break;
      }
    }
    if (ok) return true;
  }
  return false;
}

/** Arama için anlamı zayıf kelimeler (katlanmış halde). */
export const STOPWORDS = new Set([
  've', 'veya', 'ile', 'icin', 'bir', 'bu', 'su', 'o', 'da', 'de', 'mi', 'mu', 'ne', 'nasil', 'neden', 'niye',
  'hangi', 'kim', 'kime', 'nerede', 'nereden', 'gibi', 'en', 'cok', 'daha', 'ama', 'ben', 'bana', 'beni', 'benim',
  'biz', 'bize', 'sen', 'sana', 'var', 'yok', 'olarak', 'olan', 'yapmak', 'yaparim', 'yapabilirim', 'istiyorum',
  'lazim', 'gerek', 'gerekiyor', 'konu', 'konusunda', 'hakkinda', 'ai', 'yapay', 'zeka', 'ile', 'the', 'a', 'an',
  'to', 'of', 'in', 'how', 'what', 'is', 'and', 'or', 'for', 'with', 'my', 'i', 'can',
]);

export function contentTokens(text: string): string[] {
  return tokenize(normalize(text)).filter((t) => t.length >= 3 && !STOPWORDS.has(t));
}
