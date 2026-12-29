/**
 * Yazar bilgisinin tek kaynağı. Site geneli Person şeması (layout), yazı şeması ve
 * yazı sonundaki yazar kutusu buradan okur; unvan veya profil adresi değişirse yalnızca burası değişir.
 */
export const author = {
  id: 'https://tonguckaracay.com/#person',
  name: 'Tonguç Karaçay',
  url: 'https://tonguckaracay.com',
  image: 'https://tonguckaracay.com/tonguc-karacay.jpg',
  /** LinkedIn'deki unvanla aynı (K-29). */
  jobTitle: 'Digital Product & AI Experience Manager',
  bio: {
    tr: 'UX/UI ve yapay zeka deneyimleri tasarlıyorum.',
    en: 'I design UX/UI and AI experiences.',
  },
  /** Person şemasındaki açıklama; sayfanın diliyle aynı dilde yazılır. */
  description: {
    tr: '26+ yıllık dijital ürün geliştirme, kullanıcı deneyimi, ekip yönetimi ve yapay zeka destekli ürün deneyimi.',
    en: '26+ years of experience in digital product development, user experience, team leadership and AI-assisted products.',
  },
  sameAs: [
    'https://www.linkedin.com/in/tongu%C3%A7-kara%C3%A7ay-36311040/',
    'https://www.instagram.com/tonguckaracay',
    'https://www.behance.net/tonguc',
  ],
};

/** Yazı şemasındaki author: site geneli Person kaydına @id ile bağlanır. */
export const authorSchema = {
  '@type': 'Person',
  '@id': author.id,
  name: author.name,
  url: author.url,
  image: author.image,
  jobTitle: author.jobTitle,
  sameAs: author.sameAs,
};

/** Hizmet ve kurs şemasındaki provider / instructor: aynı Person kaydına @id ile bağlanır. */
export const authorRef = {
  '@type': 'Person',
  '@id': author.id,
  name: author.name,
  url: author.url,
};
