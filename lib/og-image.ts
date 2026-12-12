/**
 * Varsayılan paylaşım görseli (WhatsApp, LinkedIn, X önizlemesi).
 * Next.js'te bir sayfa kendi `openGraph` nesnesini tanımlarsa layout'takinin TAMAMI ezilir;
 * bu yüzden `openGraph` yazan her sayfa `images` alanını da vermeli.
 */
export const ogImage = {
  tr: {
    url: "/og/tonguc-karacay-tr.jpg",
    width: 1200,
    height: 630,
    alt: "Tonguç Karaçay: dijital ürün, UX ve yapay zeka",
  },
  en: {
    url: "/og/tonguc-karacay-en.jpg",
    width: 1200,
    height: 630,
    alt: "Tonguç Karaçay: digital product, UX and AI",
  },
};
