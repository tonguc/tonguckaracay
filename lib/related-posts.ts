/**
 * "İlgili yazılar" seçimi. Dosya sistemine dokunmaz; test doğrudan bunu çalıştırır.
 *
 * Eski kural (aynı kategori ya da tek ortak etiket → en yeni yazılar) her sayfada
 * aynı birkaç yazıyı gösteriyordu. Yeni kural:
 *  1. Yakınlık: başlık, etiket, açıklama ve ara başlıklardaki ortak kelimeler (TF-IDF).
 *  2. Üst sınır: bir yazı en fazla `limit * 1,5` sayfada önerilir.
 *  3. Alt sınır: her yazı en az `limit / 2` sayfada önerilir (yeterli yazı varsa).
 * Sonuç yalnızca içeriğe bağlıdır; aynı içerik her build'de aynı listeyi verir.
 */
export interface RelatablePost {
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  content: string;
}

const STOP_WORDS = new Set(
  ('ve ile icin bir bu nedir nasil ne en da de mi hangi daha olan gibi yapilir kisa cevap sonuc kaynaklar ' +
    'the a an and or for to of in on is are what how why do does your you it with from vs guide rehberi ' +
    'quick answer conclusion sources').split(' ')
);

/** Türkçe ekler yüzünden kelimenin ilk 6 harfi alınır: "araçları" ve "araçlar" aynı sayılır. */
function tokenize(text: string): string[] {
  return text
    .toLocaleLowerCase('tr')
    .replace(/ı/g, 'i')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/[^a-z0-9]+/)
    .filter(word => word.length > 1 && !STOP_WORDS.has(word))
    .map(word => word.slice(0, 6));
}

function termWeights(post: RelatablePost): Map<string, number> {
  const headings = (post.content.match(/^#{2,3} .+$/gm) ?? []).join(' ');
  const weights = new Map<string, number>();
  const add = (text: string, weight: number) => {
    for (const term of Array.from(new Set(tokenize(text)))) {
      weights.set(term, (weights.get(term) ?? 0) + weight);
    }
  };
  add(post.title, 3);
  add(post.tags.join(' '), 2);
  add(post.description, 1);
  add(headings, 1);
  return weights;
}

export function buildRelatedMap(posts: RelatablePost[], limit: number): Map<string, string[]> {
  const n = posts.length;
  const size = Math.min(limit, n - 1);
  if (size <= 0) return new Map(posts.map(post => [post.slug, []]));

  const terms = posts.map(termWeights);
  const documentCount = new Map<string, number>();
  terms.forEach(t => t.forEach((_, term) => documentCount.set(term, (documentCount.get(term) ?? 0) + 1)));

  const vectors = terms.map(t => {
    const vector = new Map<string, number>();
    t.forEach((weight, term) => vector.set(term, weight * Math.log(n / documentCount.get(term)!)));
    const norm = Math.sqrt(Array.from(vector.values()).reduce((sum, v) => sum + v * v, 0)) || 1;
    vector.forEach((v, term) => vector.set(term, v / norm));
    return vector;
  });

  const score = posts.map((a, i) =>
    posts.map((b, j) => {
      if (i === j) return -1;
      let sum = a.category === b.category ? 0.05 : 0;
      vectors[i].forEach((v, term) => { sum += v * (vectors[j].get(term) ?? 0); });
      return sum;
    })
  );

  const best = (from: number, candidates: number[]) =>
    candidates.sort((x, y) => score[from][y] - score[from][x] || posts[x].slug.localeCompare(posts[y].slug))[0];
  const all = posts.map((_, i) => i);
  const maxInbound = Math.ceil(size * 1.5);
  const minInbound = Math.floor(size / 2);
  const inbound = new Array<number>(n).fill(0);
  const chosen: number[][] = posts.map(() => []);

  // Sırayla birer seçim: ilk yazılar iyi adayların hepsini tüketmesin.
  for (let round = 0; round < size; round++) {
    for (const i of all) {
      const open = all.filter(j => j !== i && !chosen[i].includes(j));
      const underCap = open.filter(j => inbound[j] < maxInbound);
      const pick = best(i, underCap.length ? underCap : open);
      chosen[i].push(pick);
      inbound[pick]++;
    }
  }

  // Az önerilen yazıları, en az yakınlık kaybıyla en uygun sayfaya yerleştir.
  for (const j of all) {
    while (inbound[j] < minInbound) {
      let swap: { from: number; index: number; loss: number } | undefined;
      for (const i of all) {
        if (i === j || chosen[i].includes(j)) continue;
        chosen[i].forEach((current, index) => {
          if (inbound[current] <= minInbound) return;
          const loss = score[i][current] - score[i][j];
          if (!swap || loss < swap.loss) swap = { from: i, index, loss };
        });
      }
      if (!swap) break;
      inbound[chosen[swap.from][swap.index]]--;
      chosen[swap.from][swap.index] = j;
      inbound[j]++;
    }
  }

  return new Map(
    posts.map((post, i) => [
      post.slug,
      chosen[i]
        .sort((x, y) => score[i][y] - score[i][x] || posts[x].slug.localeCompare(posts[y].slug))
        .map(j => posts[j].slug),
    ])
  );
}
