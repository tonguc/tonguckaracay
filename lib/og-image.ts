/**
 * Varsayılan paylaşım görseli (WhatsApp, LinkedIn, X önizlemesi).
 * Next.js'te bir sayfa kendi `openGraph` nesnesini tanımlarsa layout'takinin TAMAMI ezilir;
 * bu yüzden `openGraph` yazan her sayfa `images` alanını da vermeli.
 */
export const ogImage = {
  tr: {
    url: "/og/tonguc-karacay-2-tr.jpg",
    width: 1200,
    height: 630,
    alt: "Tonguç Karaçay: web sitesi, arama görünürlüğü ve yapay zeka sistemleri",
  },
  en: {
    url: "/og/tonguc-karacay-2-en.jpg",
    width: 1200,
    height: 630,
    alt: "Tonguç Karaçay: websites, search visibility and AI systems",
  },
};
