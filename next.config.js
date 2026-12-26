const createNextIntlPlugin = require('next-intl/plugin');

const withNextIntl = createNextIntlPlugin('./i18n.ts');

// Birleştirilen yazıların eski slug'ları → [öneksiz/TR adresin hedefi, /en altındaki adresin hedefi].
// Eski slug'ın bütün adres biçimleri tek adımda hedefe gider; slug-mappings'te kaydı kalmadığı için
// yanlış dildeki biçimleri middleware artık yakalamaz.
const mergedPosts = {
  'seo-ile-organik-trafigi-artirmanin-yontemleri': ['/seo-nedir-nasil-yapilir', '/en/what-is-seo-how-does-it-work'],
  'seo-ile-organik-trafigi-artirmanin-yontemleri-old': ['/seo-nedir-nasil-yapilir', '/en/what-is-seo-how-does-it-work'],
  'seoda-organik-trafigi-arttirmanin-yontemleri': ['/seo-nedir-nasil-yapilir', '/en/what-is-seo-how-does-it-work'],
  'how-to-increase-organic-traffic-with-seo': ['/en/what-is-seo-how-does-it-work', '/en/what-is-seo-how-does-it-work'],
  'kaliteli-ve-ozgun-icerigin-seo-icin-onemi': ['/icerik-pazarlamasi-ve-seo-optimizasyonu', '/en/importance-of-quality-original-content-for-seo'],
  'kaliteli-ve-ozgun-icerigin-seo-icin-onemi-old': ['/icerik-pazarlamasi-ve-seo-optimizasyonu', '/en/importance-of-quality-original-content-for-seo'],
  'most-effective-digital-marketing-methods': ['/en/digital-marketing-strategies-and-tools', '/en/digital-marketing-strategies-and-tools'],
  // Yayında kalan ama öbür dildeki eşi birleştirilen yazılar: yalnızca yanlış dildeki adresleri yönlenir.
  'importance-of-quality-original-content-for-seo': ['/en/importance-of-quality-original-content-for-seo', null],
  'en-etkili-dijital-pazarlama-yontemleri': [null, '/en/digital-marketing-strategies-and-tools'],
};

const mergedPostRedirects = Object.entries(mergedPosts).flatMap(([slug, [root, en]]) => [
  ...(root ? ['', '/blog', '/tr', '/tr/blog'].map((prefix) => ({ source: `${prefix}/${slug}`, destination: root, permanent: true })) : []),
  ...(en ? ['/en', '/en/blog'].map((prefix) => ({ source: `${prefix}/${slug}`, destination: en, permanent: true })) : []),
]);

/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              // connect.facebook.net / www.facebook.com: Meta Pixel on the AuditPro ad funnel
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://connect.facebook.net",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com",
              "img-src 'self' data: https://images.unsplash.com https://www.google-analytics.com https://i.etsystatic.com https://raw.githubusercontent.com https://www.facebook.com",
              "connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://www.facebook.com https://connect.facebook.net",
              "frame-ancestors 'self'",
            ].join('; '),
          },
        ],
      },
    ];
  },

  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'tonguckaracay.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },

  trailingSlash: false,

  // 301 Redirects - Eski URL'lerden yeni URL'lere
  async redirects() {
    return [
      // Birleştirilen yazılar (R-38). Genel /blog/* ve /tr/* kurallarından önce gelmeli.
      ...mergedPostRedirects,

      // The old unprefixed English on-page SEO URL is Google's historical
      // selected canonical. Preserve EN content by redirecting to its EN URL,
      // rather than the generic wrong-locale middleware redirect to TR.
      { source: '/on-page-seo-complete-guide', destination: '/en/on-page-seo-complete-guide', permanent: true },

      // Legacy Turkish legal URL found as 404 in the 2026-10-15 GSC 5xx samples.
      { source: '/kullanim-kosullari', destination: '/terms-of-service', permanent: true },

      // Blog yazıları redirect'leri
      { source: '/seo-nedir-seo-calismalari-nasil-yapilir', destination: '/seo-nedir-nasil-yapilir', permanent: true },
      { source: '/kaliteli-backlink-nedir-nasil-alinir-old', destination: '/kaliteli-backlink-nedir-nasil-alinir', permanent: true },
      { source: '/ui-ux-designer-nedir-nasil-calisirlar-old', destination: '/ui-ux-designer-nedir-nasil-calisirlar', permanent: true },
      { source: '/google-analytics-ile-site-optimizasyonu-old', destination: '/google-analytics-ile-site-optimizasyonu', permanent: true },
      { source: '/dijital-pazarlama-stratejileri-ve-araclari-old', destination: '/dijital-pazarlama-stratejileri-ve-araclari', permanent: true },
      { source: '/inbound-marketing-nedir-nasil-yapilir-old', destination: '/inbound-marketing-nedir-nasil-yapilir', permanent: true },
      { source: '/kullanmaniz-gereken-seo-araclari-nelerdir-nasil-kullanilir', destination: '/kullanmaniz-gereken-seo-araclari', permanent: true },
      { source: '/serp-nedir-old', destination: '/serp-nedir-google-icin-neden-onemlidir', permanent: true },
      { source: '/heading-tags-nedir', destination: '/heading-tags-nedir-h1-etiketi-nasil-kullanilir', permanent: true },
      { source: '/profesyonel-seo-uzmani-nedir-nasil-olunur-old', destination: '/profesyonel-seo-uzmani-nedir-nasil-olunur', permanent: true },
      { source: '/dropshipping-ile-dijital-pazarlama-old', destination: '/dropshipping-ile-dijital-pazarlama', permanent: true },
      { source: '/icerik-pazarlamasinda-kalite-ozgunluk-ve-seo-optimizasyonu', destination: '/icerik-pazarlamasi-ve-seo-optimizasyonu', permanent: true },
      { source: '/icerik-pazarlamasi-ve-seo-optimizasyonu-old', destination: '/icerik-pazarlamasi-ve-seo-optimizasyonu', permanent: true },
      { source: '/sosyal-medya-yonetimi-ve-online-pazarlama-old', destination: '/sosyal-medya-yonetimi-ve-online-pazarlama', permanent: true },
      { source: '/en-etkili-dijital-pazarlama-yontemleri-old', destination: '/en-etkili-dijital-pazarlama-yontemleri', permanent: true },
      { source: '/site-ici-seo-nasil-yapilir-old', destination: '/site-ici-seo-nasil-yapilir', permanent: true },

      // Kategori sayfaları
      { source: '/seo', destination: '/blog?kategori=seo', permanent: true },
      { source: '/ui-ux-designer', destination: '/blog?kategori=ui-ux', permanent: true },
      { source: '/dijital-pazarlama', destination: '/blog?kategori=dijital-pazarlama', permanent: true },
      { source: '/e-ticaret', destination: '/blog?kategori=e-ticaret', permanent: true },

      // Yazar sayfası
      { source: '/author/tkaracay', destination: '/hakkimda', permanent: true },
      { source: '/vaka-calismalari', destination: '/projeler', permanent: true },

      // Blog URL yapısı değişikliği: /blog/[slug] → /[slug]
      { source: '/blog/:slug+', destination: '/:slug+', permanent: true },
      { source: '/en/blog/:slug+', destination: '/en/:slug+', permanent: true },

      // TR is the default locale (localePrefix: 'as-needed'). next-intl
      // would 307-redirect /tr/* → /* itself, but a 307 leaves Google
      // holding two URL variants in its index. Force a hard 301 here
      // so the prefix-less canonical is the single indexable form.
      { source: '/tr', destination: '/', permanent: true },
      { source: '/tr/:path*', destination: '/:path*', permanent: true },
    ];
  },
};

module.exports = withNextIntl(nextConfig);
