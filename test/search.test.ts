import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sameWord, searchArticles, wordsOf } from '../src/search.ts';

const top = (query: string) => searchArticles(query)[0]?.id;

test('a word is found with its endings and its softened consonant', () => {
  const same = (a: string, b: string) => sameWord(wordsOf(a)[0]!, wordsOf(b)[0]!);
  assert.ok(same('cüzdan', 'cüzdanımı'));
  assert.ok(same('hesap', 'hesabım'));
  assert.ok(same('kaldırma', 'kaldırırım'));
  assert.ok(!same('site', 'sinir'));
});

test('capitals and missing Turkish letters change nothing', () => {
  assert.deepEqual(wordsOf('ÜCRETSİZ YANIT'), wordsOf('ucretsiz yanit'));
});

// Questions as a visitor would type them, with the article that answers each.
const QUESTIONS: [string, string][] = [
  ['iphone a nasil kurarim', 'iphone-kurulum'],
  ['Samsung telefonuma nasıl yüklerim', 'android-kurulum'],
  ['safaride çalışmıyor', 'safari-calismiyor'],
  ['bedava kaç soru sorabilirim', 'ucretsiz-yanitlar'],
  ['API anahtarımı site görür mü', 'site-ne-gorur'],
  ['sohbetimi kim görüyor', 'konusmayi-kim-gorur'],
  ['siteyi nasıl kaldırırım', 'baglantiyi-kes'],
  ['cüzdanım kilitli diyor', 'cuzdan-kilitli'],
  ['kullanım sınırım doldu', 'sinir-doldu'],
  ['deepseek ekleyebilir miyim', 'hangi-hesaplar'],
  ['parayı kim ödüyor', 'ucret'],
  ['düğme görünmüyor android', 'android-izin'],
  ['İPHONEDA KULLANABİLİR MİYİM', 'iphone-kurulum'],
  ['mesajlarımı başkaları okuyabilir mi', 'konusmayi-kim-gorur'],
  ['şifrem çalınır mı', 'site-ne-gorur'],
  ['firefoxa eklenti yüklemek istiyorum', 'bilgisayara-kurulum'],
  ['haftalık hakkım ne zaman yenilenir', 'ucretsiz-yanitlar'],
];
for (const [question, id] of QUESTIONS) {
  test(`"${question}" finds ${id}`, () => assert.equal(top(question), id));
}

test('a question with nothing in the articles finds none', () => {
  assert.deepEqual(searchArticles('pizza tarifi'), []);
});
