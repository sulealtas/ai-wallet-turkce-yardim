// Search over Turkish text. Turkish adds endings to a word (cüzdan, cüzdanımı, cüzdandan) and softens its last
// consonant (hesap, hesabım), so an exact match finds little. Words are folded to plain letters, soft and hard
// consonants count as one, and two words match when they share most of their start (kaldırma, kaldırırım).

import { ARTICLES } from './articles.ts';
import type { Article } from './articles.ts';

const MIN_STEM = 4;
const MIN_SHARE = 0.7;
const STOP = new Set(['bir', 'icin', 'nasil', 'neden', 'nedir', 'veya', 'ama', 'ile', 'bana', 'benim', 'var', 'yok',
  'daha', 'gibi', 'kadar', 'olur', 'miyim', 'misin', 'musunuz', 'acaba', 'bunu', 'sey'].map(harden));

function harden(word: string): string {
  return word.replace(/b/g, 'p').replace(/d/g, 't').replace(/g/g, 'k');
}

// toLocaleLowerCase('tr') turns I into ı and İ into i. A visitor who types without Turkish letters writes i for ı.
export function wordsOf(text: string): string[] {
  const plain = text.toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/\p{M}/gu, '');
  // The ending after an apostrophe (Safari'de) is not part of the name.
  return (plain.replace(/(\p{L})['’]\p{L}+/gu, '$1').match(/[\p{L}\p{N}]+/gu) ?? [])
    .map(harden).filter((word) => word.length > 2 && !STOP.has(word));
}

export function sameWord(a: string, b: string): boolean {
  let shared = 0;
  while (shared < a.length && a[shared] === b[shared]) {
    shared += 1;
  }
  return a === b || (shared >= MIN_STEM && shared >= MIN_SHARE * Math.min(a.length, b.length));
}

const INDEX = ARTICLES.map((article) => ({
  article,
  fields: [
    { weight: 4, words: wordsOf(article.title) },
    { weight: 3, words: wordsOf(article.words) },
    { weight: 1, words: wordsOf(article.body.join(' ')) },
  ],
}));

export function searchArticles(query: string, limit = 3): Article[] {
  const asked = [...new Set(wordsOf(query))];
  // A word that many articles hold says little about which one the visitor needs.
  const rarity = asked.map((word) => {
    const holders = INDEX.filter(({ fields }) => fields.some((f) => f.words.some((w) => sameWord(w, word)))).length;
    return Math.log(1 + INDEX.length / Math.max(1, holders));
  });
  return INDEX.map(({ article, fields }) => ({
    article,
    score: asked.reduce((sum, word, i) => sum + rarity[i]! * Math.max(0,
      ...fields.filter((f) => f.words.some((w) => sameWord(w, word))).map((f) => f.weight)), 0),
  })).filter(({ score }) => score > 0).sort((a, b) => b.score - a.score).slice(0, limit).map(({ article }) => article);
}
