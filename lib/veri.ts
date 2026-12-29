import { authorRef } from './author';

/**
 * Yazılarda bağlantısı verilen açık veri dosyalarının (`public/veri/*.csv`) şema kaydı.
 * Yeni dosya eklerken buraya da bir satır yaz: ad, içinde ne olduğu, verinin toplandığı gün.
 * Açıklama dosyada gerçekten ne varsa onu söyler; kaydı olmayan dosya şemaya girmez.
 */
const files: Record<string, { name: string; description: string; created: string; lang: 'tr' | 'en' }> = {
  'chatgpt-kaynak-testi': { name: 'ChatGPT kaynak testi: 10 Türkçe soru, üçer deneme', description: "10 Türkçe sorunun üçer denemesinde ChatGPT'nin yaptığı aramalar, kaynak sayısı ve kaynak adresleri.", created: '2026-12-27', lang: 'tr' },
  'dijital-pazarlama-14-kelime-google-onerileri': { name: '14 iş ve ürün adı için Google önerileri', description: '14 iş ve ürün adının Türkiye için Türkçe Google otomatik tamamlama önerileri ve her önerinin müşteri işareti taşıyıp taşımadığı.', created: '2026-12-29', lang: 'tr' },
  'dropshipping-supplier-return-terms': { name: 'Return terms of seven dropshipping suppliers', description: 'Change-of-mind return terms of seven dropshipping suppliers, with the clause, conditions and page address read for each.', created: '2026-12-29', lang: 'en' },
  'ev-charger-autocomplete-suggestions': { name: 'Google Autocomplete suggestions for five EV charger phrases', description: 'Google Autocomplete suggestions for five phrases about home EV chargers, with position, fetch time, language and country setting.', created: '2026-12-29', lang: 'en' },
  'florist-google-suggestions': { name: 'Google predictions for florist questions', description: '100 Google Autocomplete predictions for question openings about flowers and florists, with position, language and country.', created: '2026-12-29', lang: 'en' },
  'highlighter-test-26-sentences': { name: 'Highlighter test: 26 sentences with their marks', description: 'All 26 body sentences of an earlier version of the article, in reading order, each marked green, yellow or red.', created: '2026-12-29', lang: 'en' },
  'inbound-depo-rafi-google-onerileri': { name: 'Depo ve palet rafı için Google önerileri', description: '16 depo ve palet rafı ifadesinin Türkiye için Türkçe Google otomatik tamamlama önerileri; öneri çıkmayan ifadeler de yazılı.', created: '2026-12-29', lang: 'tr' },
  'inbound-marketing-guide-check': { name: 'Comparison of six inbound marketing guides', description: 'Stages listed by six English inbound marketing guides and whether each explains email permission rules.', created: '2026-12-29', lang: 'en' },
  'job-ad-employers': { name: 'Employers checked for the job ad counts', description: 'The 90 employers whose public job boards were scanned, with the number of listings and matching ads for each.', created: '2026-12-29', lang: 'en' },
  'nevresim-google-onerileri': { name: '10 ev tekstili kelimesi için Google önerileri', description: '10 ev tekstili kelimesinin 100 Türkçe Google otomatik tamamlama önerisi ve önerilerin ölçü, fiyat, kumaş, marka gibi gruplara dağılımı.', created: '2026-12-29', lang: 'tr' },
  'seo-job-ads': { name: 'SEO job ads', description: 'SEO job ads found on public job boards, with employer, location, minimum years stated and mentions of AI search or a degree.', created: '2026-12-29', lang: 'en' },
  'sosyal-medya-zeytinyagi-google-onerileri': { name: 'Zeytinyağı soruları için Google önerileri', description: 'Zeytinyağı kelimesinin altı soru kalıbında çıkan 60 Google otomatik tamamlama önerisi ve grupları.', created: '2026-12-29', lang: 'tr' },
  'turkiye-seo-ilanlari': { name: "Türkiye'de SEO geçen iş ilanları", description: "Türkiye'deki iş ilanlarında unvan, işveren, istenen deneyim ve eğitim ile SEO yanında istenenler.", created: '2026-12-29', lang: 'tr' },
  'ux-ui-job-ads': { name: '105 UX, UI and product designer job ads', description: '105 designer job ads from 45 companies, with location, minimum years stated and whether a portfolio, code or a degree is mentioned.', created: '2026-12-29', lang: 'en' },
};

/** Yazıda bağlantısı geçen veri dosyaları (schema.org Dataset); yazı şemasındaki `hasPart` alanına yazılır. */
export function articleDatasets(content: string, pageUrl: string) {
  const names = Array.from(new Set(Array.from(content.matchAll(/\]\(\/veri\/([\w-]+)\.csv\)/g), (m) => m[1])));
  return names.flatMap((id) => {
    const f = files[id];
    if (!f) return [];
    const url = `https://tonguckaracay.com/veri/${id}.csv`;
    return [{
      '@type': 'Dataset',
      '@id': `${url}#dataset`,
      name: f.name,
      description: f.description,
      url: pageUrl,
      dateCreated: f.created,
      inLanguage: f.lang,
      isAccessibleForFree: true,
      creator: authorRef,
      distribution: { '@type': 'DataDownload', contentUrl: url, encodingFormat: 'text/csv' },
    }];
  });
}
