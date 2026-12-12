import type { Metadata } from "next";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/i18n.config';
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactLinkAnalytics from "@/components/ContactLinkAnalytics";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import HideOnFunnel from "@/components/HideOnFunnel";
import { ogImage } from "@/lib/og-image";
import { poppins } from "@/lib/fonts";

const GA_ID = "G-0YHTLZPKKZ";

type Props = {
  children: React.ReactNode;
  params: { locale: string };
};

// Yalnızca tr/en geçerli. Aksi halde /favicon.ico, /yok.png gibi middleware'in atladığı
// adresler locale sanılıp 404 yerine 500 dönüyordu.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const messages = await getMessages();
  const t = (messages as any).metadata;
  
  const baseUrl = 'https://tonguckaracay.com';
  const url = locale === 'tr' ? baseUrl : `${baseUrl}/en`;
  
  return {
    title: t.title,
    description: t.description,
    keywords: t.keywords.split(', '),
    authors: [{ name: "Tonguç Karaçay" }],
    creator: "Tonguç Karaçay",
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: url,
      languages: {
        'tr': baseUrl,
        'en': `${baseUrl}/en`,
        'x-default': baseUrl,
      },
    },
    openGraph: {
      type: "website",
      locale: locale === 'tr' ? "tr_TR" : "en_US",
      siteName: "Tonguç Karaçay",
      images: [locale === 'tr' ? ogImage.tr : ogImage.en],
    },
    // title/description/url burada verilmez: verilirse kendi openGraph'ı olmayan her sayfa
    // paylaşımda ana sayfa gibi görünür. Next.js boş alanları sayfanın title'ından doldurur.
    twitter: {
      card: "summary_large_image",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleLayout({ children, params: { locale } }: Props) {
  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  setRequestLocale(locale);
  
  const messages = await getMessages();

  return (
    <html lang={locale} className={poppins.variable} suppressHydrationWarning>
      <head>
        {/* Person Schema — E-E-A-T + AIO authorship signals */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Tonguç Karaçay",
              "url": "https://tonguckaracay.com",
              "image": "https://tonguckaracay.com/tonguc-karacay.jpg",
              "jobTitle": "Digital Product, UX & AI Leadership",
              "description": "26+ yıllık dijital ürün geliştirme, kullanıcı deneyimi, ekip yönetimi ve yapay zeka destekli ürün deneyimi.",
              "knowsAbout": [
                "SEO", "Generative Engine Optimization", "UX Design",
                "Conversion Rate Optimization", "AI Automation", "Google Ads",
                "Social Media Management", "E-commerce", "Web Analytics"
              ],
              "sameAs": [
                "https://www.linkedin.com/in/tongu%C3%A7-kara%C3%A7ay-36311040/",
                "https://www.instagram.com/tonguckaracay",
                "https://www.behance.net/tonguc"
              ]
            })
          }}
        />

        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Tonguç Karaçay",
              "url": "https://tonguckaracay.com",
              "logo": "https://tonguckaracay.com/logo.png",
              "sameAs": [
                "https://www.linkedin.com/in/tongu%C3%A7-kara%C3%A7ay-36311040/",
                "https://www.instagram.com/tonguckaracay",
                "https://www.behance.net/tonguc"
              ],
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "customer service",
                "availableLanguage": ["Turkish", "English"]
              }
            })
          }}
        />

        {/* WebSite schema: no SearchAction until an actual site-search endpoint exists. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "Tonguç Karaçay",
              "url": "https://tonguckaracay.com"
            })
          }}
        />

        {/* Reklam çerezleri kapalı (Google Ads kullanılmıyor); Analytics ölçümü açık kalır.
            Ayrı script: aşağıdaki GA kodu Search Console doğrulaması için değişmeden durmalı.
            Google Ads'e geçilirse bu blok kaldırılır. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];(function(){dataLayer.push(arguments)})('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});`,
          }}
        />

        {/* Google Analytics - must be in head for Search Console verification.
            fetchPriority low: yazı tipi ve ana görsel önce insin. */}
        <script
          async
          {...({ fetchpriority: "low" } as object)}
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <NextIntlClientProvider messages={messages}>
          <HideOnFunnel>
            <a
              href="#icerik"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-surface-paper focus:px-5 focus:py-3 focus:font-semibold focus:text-primary-950"
            >
              {locale === 'tr' ? 'İçeriğe geç' : 'Skip to content'}
            </a>
            <Header />
          </HideOnFunnel>
          <main id="icerik" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
          <HideOnFunnel><Footer /></HideOnFunnel>
          <HideOnFunnel><aside aria-label="WhatsApp"><WhatsAppFloat locale={locale} /></aside></HideOnFunnel>
          <ContactLinkAnalytics locale={locale as Locale} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
