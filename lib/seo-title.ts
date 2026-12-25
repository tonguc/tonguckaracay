const BRAND_SUFFIX = ' | Tonguç Karaçay';
const MAX_TITLE_LENGTH = 60;

/** <title> için marka ekini yalnızca toplam 60 karaktere sığıyorsa ekler; uzun başlıkta konu kesilmesin. */
export function pageTitle(title: string): string {
  const withBrand = title + BRAND_SUFFIX;
  return withBrand.length <= MAX_TITLE_LENGTH ? withBrand : title;
}
